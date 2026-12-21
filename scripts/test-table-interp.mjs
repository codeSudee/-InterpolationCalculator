// Self-test for src/lib/table-interpolation.ts. Run: node scripts/test-table-interp.mjs
import assert from "node:assert/strict";
import { parseTable, parseTargets, lookup, toTsv, resultsHtml } from "../src/lib/table-interpolation.ts";

const ok = (text) => {
	const r = parseTable(text);
	assert.ok(r.ok, r.error);
	return r;
};
const xy = (r) => r.rows.map((row) => [row.x, row.y]);

// Separators: tab, comma, semicolon, spaces, mixed padding, Windows line endings, Excel's trailing tab.
assert.deepEqual(xy(ok("1\t10\n2\t20")), [[1, 10], [2, 20]]);
assert.deepEqual(xy(ok("1,10\n2, 20")), [[1, 10], [2, 20]]);
assert.deepEqual(xy(ok("1;10\r\n2 ; 20\r\n")), [[1, 10], [2, 20]]);
assert.deepEqual(xy(ok("1    10\n  2 20  ")), [[1, 10], [2, 20]]);
assert.deepEqual(xy(ok("1\t10\t\n2\t20\t")), [[1, 10], [2, 20]]);
// Number formats: negatives, PDF minus sign, leading dot, exponent, non-breaking space.
assert.deepEqual(xy(ok("\u22121.5\t-2e3\n.5\u00a0+4E-1")), [[-1.5, -2000], [0.5, 0.4]]);

// Header row and blank lines.
const h = ok("EMF (mV)\tTemperature (°C)\n\n0\t0\n\n4.096\t100\n");
assert.equal(h.header, true);
assert.deepEqual(xy(h), [[0, 0], [4.096, 100]]);
assert.equal(ok("0 0\n1 1").header, false);

// Bad lines report the original line number, counting blank lines.
let r = parseTable("x y\n1 2\n\nabc 3\n4 5");
assert.equal(r.ok, false);
assert.match(r.error, /^Line 4 /);
r = parseTable("1 2\n3 4 5"); // three columns
assert.match(r.error, /^Line 2 /);
r = parseTable("1 2\n3"); // one column
assert.match(r.error, /^Line 2 /);
r = parseTable("1 2\nx y"); // a header that is not the first line
assert.match(r.error, /^Line 2 /);
r = parseTable("1 2\n12abc 4"); // Number(), not parseFloat
assert.match(r.error, /^Line 2 /);
r = parseTable("1 2\n0x10 4");
assert.match(r.error, /^Line 2 /);
r = parseTable("1 2\n1e999 4");
assert.match(r.error, /^Line 2 /);

// Too few rows.
assert.equal(parseTable("").ok, false);
assert.equal(parseTable("x y\n1 2").ok, false);

// Sorting.
assert.deepEqual(xy(ok("3 30\n1 10\n2 20")), [[1, 10], [2, 20], [3, 30]]);

// Duplicates: identical rows merge, conflicting ones fail with both line numbers.
assert.deepEqual(xy(ok("1 10\n2 20\n1 10")), [[1, 10], [2, 20]]);
r = parseTable("1 10\n2 20\n1 11");
assert.equal(r.ok, false);
assert.match(r.error, /Lines 1 and 3 both have x = 1/);
assert.equal(parseTable("1 10\n1 10").ok, false); // dedupes down to one row

// Targets.
assert.deepEqual(parseTargets("1\n2, 3;4  5\n\n").values, [1, 2, 3, 4, 5]);
assert.deepEqual(parseTargets("").values, []);
assert.equal(parseTargets("1, two").ok, false);

// Lookup on the NIST Type K example (x = mV, y = °C).
const k = ok("0\t0\n4.096\t100\n8.138\t200\n12.209\t300\n16.397\t400\n20.644\t500").rows;
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
let l = lookup(k, 10.5);
assert.equal(l.kind, "interpolated");
close(l.y, 200 + (100 * 2.362) / 4.071);
assert.deepEqual([l.a.x, l.b.x], [8.138, 12.209]);
l = lookup(k, 2.5);
close(l.y, 61.03515625);
l = lookup(k, 16.397);
assert.equal(l.kind, "exact");
assert.equal(l.y, 400);
assert.equal(lookup(k, 0).kind, "exact"); // first row is a match, not an extrapolation
assert.equal(lookup(k, 20.644).kind, "exact"); // so is the last
assert.equal(lookup(k, 20.644).y, 500);
l = lookup(k, 22);
assert.equal(l.kind, "extrapolated");
assert.deepEqual([l.a.x, l.b.x], [16.397, 20.644]);
close(l.y, 400 + (100 * 5.603) / 4.247);
l = lookup(k, -1);
assert.equal(l.kind, "extrapolated");
assert.deepEqual([l.a.x, l.b.x], [0, 4.096]);
close(l.y, -100 / 4.096);

// Two-row table and decreasing y.
const two = ok("10 5\n20 1").rows;
close(lookup(two, 15).y, 3);
close(lookup(two, 25).y, -1);

// Output formats.
const tsv = toTsv([lookup(k, 10.5), lookup(k, 16.397)]).split("\n");
assert.equal(tsv[0], "x\ty\tresult\tx1\ty1\tx2\ty2");
assert.equal(tsv[1], "10.5\t258.020142471\tInterpolated\t8.138\t200\t12.209\t300");
assert.equal(tsv[2], "16.397\t400\tExact match\t16.397\t400\t\t");
assert.match(resultsHtml([lookup(k, 22)]), /Extrapolated/);

// Size: 100,000 rows and 10,000 targets stay fast.
const big = Array.from({ length: 100000 }, (_, i) => `${i}\t${i * 2}`).join("\n");
const t0 = performance.now();
const bigRows = ok(big).rows;
for (let i = 0; i < 10000; i++) lookup(bigRows, i * 9.99 + 0.5);
const ms = performance.now() - t0;
assert.ok(ms < 2000, `too slow: ${ms} ms`);

console.log(`test-table-interp: all assertions passed (100k-row parse + 10k lookups in ${ms.toFixed(0)} ms).`);
