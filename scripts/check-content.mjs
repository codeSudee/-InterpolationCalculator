// Post-build content quality gate. Runs after `astro build` (see package.json) and fails the
// build, and therefore the deploy, when the output contains the kind of pages that got the site
// flagged as "low-value content" by AdSense:
//   - indexable pages with too little unique text (calculator UI and site chrome don't count)
//   - long paragraphs copied across indexable pages
//   - duplicate <title> or meta description between indexable pages
//   - indexable pages missing from the sitemap, or noindexed pages listed in it
//   - guide pages and blog posts without a byline/date, or either missing from public/llms.txt
//
// Usage: node scripts/check-content.mjs [distDir]

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dist = process.argv[2] ?? "dist";
const SITE = "https://interpcalc.com";

// Minimum words of real body text on an indexable page. Legal/utility pages get a lower floor.
const MIN_WORDS = 500;
const MIN_WORDS_UTILITY = 150;
// /blog/ is a list of links to posts, so it gets the utility floor; each post must meet MIN_WORDS.
const UTILITY_PATHS = new Set(["/about/", "/privacy/", "/terms/", "/contact/", "/blog/"]);
const MIN_WORDS_HOME = 2000;
// A paragraph this long appearing on two indexable pages counts as copied content.
const DUP_PARAGRAPH_WORDS = 30;

function walk(dir) {
	return readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? walk(path) : path.endsWith(".html") ? [path] : [];
	});
}

function toUrlPath(file) {
	const rel = relative(dist, file).split(sep).join("/");
	if (rel === "index.html") return "/";
	if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
	return `/${rel}`;
}

const decode = (s) =>
	s
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&[a-z]+;/g, " ");

const stripTags = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

// Latin-script words, plus CJK characters counted at two characters per word.
function countWords(text) {
	const cjk = (text.match(/[぀-ヿ㐀-鿿가-힯]/g) ?? []).length;
	const latin = text.replace(/[぀-ヿ㐀-鿿가-힯]/g, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
	return latin + Math.round(cjk / 2);
}

function mainContent(html) {
	const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
	return main
		.replace(/<(script|style|svg|nav|form)\b[\s\S]*?<\/\1>/g, " ")
		// The calculator widget is the same on every page; only the writing around it counts.
		.replace(/<section[^>]*id="calculator"[\s\S]*?<\/section>/, " ");
}

const pages = walk(dist)
	.map((file) => {
		const html = readFileSync(file, "utf8");
		const path = toUrlPath(file);
		return {
			path,
			html,
			noindex: /<meta[^>]+name="robots"[^>]+noindex/.test(html),
			title: stripTags(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
			description: decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1] ?? ""),
			body: mainContent(html),
		};
	})
	.filter((p) => !/^\/(404|500)(\.html|\/)?$/.test(p.path));

const indexable = pages.filter((p) => !p.noindex);
const errors = [];

// 1. Thin pages
for (const p of indexable) {
	const words = countWords(stripTags(p.body));
	const floor = p.path === "/" ? MIN_WORDS_HOME : UTILITY_PATHS.has(p.path) ? MIN_WORDS_UTILITY : MIN_WORDS;
	p.words = words;
	if (words < floor) errors.push(`${p.path}: only ${words} words of body text (minimum ${floor}). Add real content or noindex it.`);
}

// 2. Duplicate titles and descriptions
for (const field of ["title", "description"]) {
	const seen = new Map();
	for (const p of indexable) {
		if (!p[field]) {
			errors.push(`${p.path}: missing ${field}`);
			continue;
		}
		if (seen.has(p[field])) errors.push(`${p.path}: same ${field} as ${seen.get(p[field])}`);
		else seen.set(p[field], p.path);
	}
}

// 3. Long paragraphs copied across pages
const paragraphOwner = new Map();
for (const p of indexable) {
	for (const m of p.body.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
		const text = stripTags(m[2]);
		if (countWords(text) < DUP_PARAGRAPH_WORDS) continue;
		const owner = paragraphOwner.get(text);
		if (owner && owner !== p.path) errors.push(`${p.path}: paragraph copied from ${owner}: "${text.slice(0, 80)}…"`);
		else paragraphOwner.set(text, p.path);
	}
}

// 4. Sitemap agrees with robots meta
const sitemapUrls = new Set(
	readdirSync(dist)
		.filter((f) => /^sitemap-\d+\.xml$/.test(f))
		.flatMap((f) => [...readFileSync(join(dist, f), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])),
);
for (const p of pages) {
	if (p.path.endsWith(".html")) continue;
	const inSitemap = sitemapUrls.has(`${SITE}${p.path}`);
	if (p.noindex && inSitemap) errors.push(`${p.path}: noindexed but listed in the sitemap`);
	if (!p.noindex && !inSitemap) errors.push(`${p.path}: indexable but missing from the sitemap`);
}

// 5. Guide pages carry a byline and date, and are listed in llms.txt
const llms = readFileSync(join(dist, "llms.txt"), "utf8");
const { landingPages } = await import("../src/data/landing-pages.ts");
const guideSlugs = landingPages.map((g) => g.slug);
for (const slug of guideSlugs) {
	const p = pages.find((x) => x.path === `/${slug}/`);
	if (!p) {
		errors.push(`/${slug}/: in landing-pages.ts but not built`);
		continue;
	}
	if (!/rel="author"/.test(p.html) || !/<time datetime=/.test(p.html)) errors.push(`/${slug}/: missing author byline or updated date`);
	if (!llms.includes(`${SITE}/${slug}/`)) errors.push(`/${slug}/: not listed in public/llms.txt`);
}

for (const p of pages.filter((x) => /^\/blog\/.+/.test(x.path))) {
	if (!/rel="author"/.test(p.html) || !/<time datetime=/.test(p.html)) errors.push(`${p.path}: missing author byline or date`);
	if (!llms.includes(`${SITE}${p.path}`)) errors.push(`${p.path}: not listed in public/llms.txt`);
}
if (!llms.includes(`${SITE}/blog/`)) errors.push("/blog/: not listed in public/llms.txt");

const thinnest = [...indexable].sort((a, b) => a.words - b.words).slice(0, 5);
console.log(`check-content: ${indexable.length} indexable pages, ${pages.length - indexable.length} noindexed.`);
console.log(`  Homepage: ${indexable.find((p) => p.path === "/")?.words} words. Thinnest: ${thinnest.map((p) => `${p.path} (${p.words})`).join(", ")}`);

if (errors.length) {
	console.error(`\ncheck-content: ${errors.length} problem(s) found:\n${errors.map((e) => `  ✗ ${e}`).join("\n")}\n`);
	process.exit(1);
}
console.log("check-content: passed.");
