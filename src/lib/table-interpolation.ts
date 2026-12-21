// Parsing and piecewise-linear lookup for the table interpolation calculator.
// Shared by the page (server-rendered example), its client script and scripts/test-table-interp.mjs.

export type Row = { x: number; y: number; line: number };
export type Kind = "exact" | "interpolated" | "extrapolated";
export type Lookup = { x: number; y: number; kind: Kind; a: Row; b: Row };
export type TableResult = { ok: true; rows: Row[]; header: boolean } | { ok: false; error: string };
export type TargetsResult = { ok: true; values: number[] } | { ok: false; error: string };

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

// PDFs paste U+2212 minus signs and non-breaking spaces.
const normalize = (text: string) => text.replace(/\u2212/g, "-").replace(/[\u00a0\u2007\u202f]/g, " ");

function toNumber(s: string): number {
	if (!NUMBER.test(s)) return NaN;
	const n = Number(s);
	return Number.isFinite(n) ? n : NaN;
}

/** Reads two numeric columns. Only the first non-blank line may be a (skipped) header. Rows come back sorted by x. */
export function parseTable(text: string): TableResult {
	const rows: Row[] = [];
	let header = false;
	let seenLine = false;
	const lines = normalize(text).split(/\r\n|\r|\n/);
	for (let i = 0; i < lines.length; i++) {
		const raw = lines[i].trim();
		if (raw === "") continue;
		const fields = raw.split(/\s*[\t,;]\s*|\s+/);
		const nums = fields.map(toNumber);
		const numeric = nums.every((n) => !Number.isNaN(n));
		if (!seenLine && !numeric) {
			seenLine = true;
			header = true;
			continue;
		}
		seenLine = true;
		if (!numeric || nums.length !== 2) {
			return { ok: false, error: `Line ${i + 1} needs exactly two numbers (x, then y): "${raw.length > 40 ? raw.slice(0, 40) + "…" : raw}"` };
		}
		rows.push({ x: nums[0], y: nums[1], line: i + 1 });
	}

	rows.sort((p, q) => p.x - q.x || p.line - q.line);
	const unique: Row[] = [];
	for (const row of rows) {
		const prev = unique[unique.length - 1];
		if (prev && prev.x === row.x) {
			if (prev.y !== row.y) {
				return { ok: false, error: `Lines ${prev.line} and ${row.line} both have x = ${row.x} but different y values (${prev.y} and ${row.y}). Keep one of them.` };
			}
			continue; // an identical repeated row adds nothing
		}
		unique.push(row);
	}
	if (unique.length < 2) return { ok: false, error: "The table needs at least two rows with different x values." };
	return { ok: true, rows: unique, header };
}

/** Target x values, one per line or separated by commas, semicolons or spaces. */
export function parseTargets(text: string): TargetsResult {
	const parts = normalize(text).split(/[\s,;]+/).filter((s) => s !== "");
	const values: number[] = [];
	for (const s of parts) {
		const n = toNumber(s);
		if (Number.isNaN(n)) return { ok: false, error: `"${s.length > 20 ? s.slice(0, 20) + "…" : s}" in the x values box is not a number.` };
		values.push(n);
	}
	return { ok: true, values };
}

/** Piecewise-linear y at x. `rows` must be sorted by x with no duplicates (as parseTable returns them). */
export function lookup(rows: Row[], x: number): Lookup {
	let i = 0;
	let j = rows.length - 1;
	// Binary search for rows[i].x <= x < rows[i + 1].x, clamped to the first and last segments.
	while (j - i > 1) {
		const m = (i + j) >> 1;
		if (rows[m].x <= x) i = m;
		else j = m;
	}
	const a = rows[i];
	const b = rows[i + 1];
	if (x === a.x) return { x, y: a.y, kind: "exact", a, b: a };
	if (x === b.x) return { x, y: b.y, kind: "exact", a: b, b };
	const kind: Kind = x < rows[0].x || x > rows[rows.length - 1].x ? "extrapolated" : "interpolated";
	return { x, y: a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x), kind, a, b };
}

/** Trims floating-point noise such as 0.30000000000000004, like the main calculator. */
export const formatNumber = (n: number) => String(Number(n.toPrecision(12)));

const KIND_LABEL: Record<Kind, string> = { exact: "Exact match", interpolated: "Interpolated", extrapolated: "Extrapolated" };
const BADGE: Record<Kind, string> = {
	exact: "border border-hairline bg-canvas-elevated text-ink",
	interpolated: "bg-link-soft text-link-deep",
	extrapolated: "bg-warning-soft text-warning-deep",
};

const pair = (r: Row) => `(${formatNumber(r.x)}, ${formatNumber(r.y)})`;

function rowsUsed(l: Lookup): string {
	if (l.kind === "exact") return `row ${pair(l.a)}`;
	return `${l.kind === "extrapolated" ? "end rows" : "from"} ${pair(l.a)} and ${pair(l.b)}`;
}

/** Tab-separated, so it pastes into Excel or Google Sheets as columns. */
export function toTsv(results: Lookup[]): string {
	const lines = results.map((l) =>
		[l.x, l.y, KIND_LABEL[l.kind], l.a.x, l.a.y, l.kind === "exact" ? "" : l.b.x, l.kind === "exact" ? "" : l.b.y]
			.map((v) => (typeof v === "number" ? formatNumber(v) : v))
			.join("\t"),
	);
	return ["x\ty\tresult\tx1\ty1\tx2\ty2", ...lines].join("\n");
}

/** Results table markup. Only numbers and fixed labels go in, so the string is safe for innerHTML. */
export function resultsHtml(results: Lookup[]): string {
	const body = results
		.map(
			(l) => `<tr>
<td class="py-2.5 pr-3 align-top font-mono text-[13px] text-ink [font-variant-numeric:tabular-nums]">${formatNumber(l.x)}</td>
<td class="py-2.5 align-top"><span class="flex flex-wrap items-center gap-x-2 gap-y-1"><span class="font-mono text-[15px] font-semibold text-ink [font-variant-numeric:tabular-nums]">${formatNumber(l.y)}</span><span class="whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE[l.kind]}">${KIND_LABEL[l.kind]}</span></span><span class="mt-1 block font-mono text-xs text-mute">${rowsUsed(l)}</span></td>
</tr>`,
		)
		.join("");
	return `<table class="w-full border-collapse text-left text-sm"><thead><tr class="border-b border-hairline text-xs text-mute"><th scope="col" class="pb-2 pr-3 font-medium">x</th><th scope="col" class="pb-2 font-medium">y and the rows used</th></tr></thead><tbody class="divide-y divide-hairline">${body}</tbody></table>`;
}

/** One-line summary for the live status region. */
export function summary(table: { rows: Row[]; header: boolean }, results: Lookup[]): string {
	const counts = (k: Kind) => results.filter((r) => r.kind === k).length;
	const parts = [`${counts("interpolated")} interpolated`, `${counts("extrapolated")} extrapolated`, `${counts("exact")} exact`];
	return `${table.rows.length} rows read${table.header ? ", header skipped" : ""}. ${results.length} ${results.length === 1 ? "value" : "values"}: ${parts.join(", ")}.`;
}
