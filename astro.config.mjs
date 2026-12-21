// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { landingPages } from './src/data/landing-pages.ts';

// Real last-change dates, known only for the landing pages (see src/data/landing-pages.ts) and blog posts.
const lastmodByUrl = new Map(landingPages.map((p) => [`https://interpcalc.com/${p.slug}/`, p.updated]));
lastmodByUrl.set('https://interpcalc.com/table-interpolation-calculator/', '2026-12-21'); // keep in step with `updated` in that page
const blogDir = new URL('./src/content/blog/', import.meta.url);
for (const file of readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
	const text = readFileSync(new URL(file, blogDir), 'utf8');
	const date = text.match(/^updated: *["']?(\d{4}-\d{2}-\d{2})/m)?.[1] ?? text.match(/^published: *["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
	if (date) lastmodByUrl.set(`https://interpcalc.com/blog/${file.replace(/\.md$/, '')}/`, date);
}

// https://astro.build/config
export default defineConfig({
	site: 'https://interpcalc.com',
	i18n: {
		locales: ['en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'],
		defaultLocale: 'en',
		routing: {
			prefixDefaultLocale: false,
		},
	},
	// Code blocks in posts are formulas, so they use the site's own plain style.
	markdown: { syntaxHighlight: false },
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: {
					en: 'en',
					es: 'es',
					ja: 'ja',
					fr: 'fr',
					de: 'de',
					pt: 'pt',
					ko: 'ko',
					it: 'it',
				},
			},
			// Translated legal pages are noindexed (see LegalPage.astro), so keep them out of the sitemap.
				filter: (page) =>
					!page.includes('/404') &&
					!page.includes('/500') &&
					!/\/(es|ja|fr|de|pt|ko|it)\/(about|contact|privacy|terms)\/$/.test(page),
			serialize(item) {
				const lastmod = lastmodByUrl.get(item.url);
				if (lastmod) {
					item.lastmod = lastmod;
					// English-only pages have no translated counterparts to point hreflang at.
					item.links = undefined;
				}
				return item;
			},
		}),
	],
});
