// Focused landing pages, one per distinct search intent. Each entry feeds the single
// dynamic route in src/pages/[slug].astro. English only: these are not machine-translated
// into the other locales, so they are not listed in the hreflang sets.

export type PresetMode = "linear" | "log" | "bilinear";

export interface LandingPage {
	slug: string;
	/** Short link label for the footer and cross-links. */
	nav: string;
	/** One-line blurb for the homepage link list. */
	blurb: string;
	title: string;
	description: string;
	h1: string;
	intro: string;
	/** Values loaded into the calculator on page load. Never persisted. */
	preset: { mode: PresetMode; values: Record<string, string> };
	presetNote: string;
	/**
	 * Min-height classes for the result panel, so the preset result does not push the page down
	 * when it renders. Measured at 360-768px wide (steps wrap onto more lines on narrow screens).
	 */
	reserve: string;
	/**
	 * Body paragraphs may use [link text](/path/) and `inline code`. FAQ answers stay plain text
	 * because they are also emitted as JSON-LD.
	 */
	sections: Array<{
		heading: string;
		body: string[];
		steps?: string[];
		table?: { headers: string[]; rows: string[][] };
		/** Formulas shown in a copyable block after the body. */
		code?: string[];
	}>;
	faqs: Array<{ q: string; a: string }>;
	related: string[];
	/** ISO date the page content was last changed (real date, used for sitemap lastmod). */
	updated: string;
	/** Where the reference values and methods on the page come from. Shown under the article. */
	sources?: Array<{ label: string; url?: string }>;
}

const NIST_WATER = {
	label: "NIST Chemistry WebBook, SRD 69: Thermophysical Properties of Fluid Systems (water)",
	url: "https://webbook.nist.gov/chemistry/fluid/",
};

const IAPWS_IF97 = {
	label: "IAPWS R7-97(2012): Industrial Formulation 1997 for the Thermodynamic Properties of Water and Steam",
	url: "https://www.iapws.org/relguide/IF97-Rev.html",
};

export const landingPages: LandingPage[] = [
	{
		slug: "linear-interpolation-calculator",
		nav: "Linear interpolation calculator",
		blurb: "Two known points, one target x. The everyday table lookup.",
		title: "Linear Interpolation Calculator – Find y Between Two Points",
		description:
			"Free linear interpolation calculator: enter two known points and a target x to get y, with the formula and every step shown, plus a worked example.",
		h1: "Linear Interpolation Calculator",
		intro:
			"Use this calculator when you know two points and need the value at an x that sits between them, such as reading a property table at a temperature that isn't listed. The calculator below is preloaded with a real table lookup. Change any number to try your own data.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "20", "lin-y1": "998.21", "lin-x2": "30", "lin-y2": "995.65", "lin-x": "25" },
		},
		presetNote: "Preloaded: density of water at 25 °C, from table values at 20 °C and 30 °C.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "The linear interpolation formula",
				body: [
					"Given two known points (x₁, y₁) and (x₂, y₂), the value of y at a target x is the first y plus the slope times the distance from x₁. The [interpolation formula guide](/interpolation-formula/) shows where this comes from.",
				],
				code: ["y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)"],
			},
			{
				heading: "Worked example: density of water at 25 °C",
				body: [
					"Reference tables list the density of water as about 998.21 kg/m³ at 20 °C and 995.65 kg/m³ at 30 °C. To estimate the density at 25 °C, first find the slope: (995.65 − 998.21) / (30 − 20) = −0.256 kg/m³ per °C. The target is 5 °C past the first point, so the density is 998.21 + 5 × (−0.256) = 996.93 kg/m³.",
					"The tabulated value at 25 °C is about 997.05 kg/m³, so the straight-line estimate is off by roughly 0.12 kg/m³, or 0.012%. That is typical when a curve bends gently across a short gap: over ten degrees it is almost straight, so the error is tiny relative to the value.",
				],
			},
			{
				heading: "Entering your own numbers",
				body: [
					"Put the lower table row in x₁ and y₁, the upper row in x₂ and y₂, and the x you want in the target field. The order of the two points does not matter as long as each y stays with its own x. When the target lies between x₁ and x₂ the result is badged Interpolated. If it lies outside, the badge reads Extrapolated, which means the answer is a projection beyond your data and deserves less trust. The [extrapolation calculator](/extrapolation-calculator/) page explains when to rely on it.",
				],
			},
			{
				heading: "Choosing the two rows",
				body: [
					"Pick the rows that sit immediately on either side of your target. The closer together they are, the closer the data is to a straight line between them, and the smaller the error. If the values in your table change by large factors from row to row (for example, spacing of 1, 10, 100), a straight line is a poor fit and the [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) is the better tool.",
					"If your value depends on two inputs, so the target falls between both the rows and the columns of a table, use the [bilinear (double) interpolation calculator](/bilinear-interpolation-calculator/). To do any of this in a spreadsheet, see [interpolation in Excel](/interpolation-in-excel/).",
				],
			},
			{
				heading: "Interpolating between two times",
				body: [
					"Clock times need converting first. The number fields don't accept a colon, and dropping it makes 09:40 and 10:25 look 1025 − 940 = 85 apart when the real gap is 45 minutes. Turn each time into minutes from a fixed starting point. Say a logger recorded 14.2 °C at 09:40 and 17.8 °C at 10:25, and you want the temperature at 10:00. Counting minutes from 09:40 gives x₁ = 0, x₂ = 45 and a target of 20, with y₁ = 14.2 and y₂ = 17.8. The result is 14.2 + 20 × 3.6 / 45 = 15.8 °C.",
					"If the readings straddle midnight, keep counting past it. With readings at 23:50 and 00:20, enter 0 and 30. Clock minutes of 1430 and 20 would run the line backwards through the whole day.",
				],
			},
			{
				heading: "When a table should not be interpolated",
				body: [
					"Some tables jump from one value to the next with nothing in between. Postage, tax brackets, shipping bands and clothing sizes work this way. If an illustrative price list charges $1.20 for letters up to 100 g and $2.10 for letters from 101 g to 250 g, a 180 g letter costs $2.10. Interpolating between 100 g and 250 g gives $1.68, a price that appears nowhere on the list.",
					"Ask whether a value between the two rows can exist. If the table lists a smooth quantity measured at chosen points, such as water density at 20 °C and 30 °C, interpolate. If it lists prices or rules for bands, look up the band that contains your value.",
				],
			},
		],
		faqs: [
			{
				q: "Do x₁ and x₂ have to be in ascending order?",
				a: "No. The formula gives the same answer in either order, as long as each y value stays paired with its own x value. Swapping both points leaves the result unchanged.",
			},
			{
				q: "Can I use negative numbers or decimals?",
				a: "Yes. Any real numbers work, including negatives and decimals. The only restriction is that x₁ and x₂ cannot be equal, because the slope would divide by zero.",
			},
			{
				q: "My table has many rows. Which two should I enter?",
				a: "Enter the two rows that bracket your target value. Using the nearest pair gives a better estimate than using rows that are further apart, because the data has less room to curve away from the straight line.",
			},
			{
				q: "What happens if my target equals one of the x values?",
				a: "You get that row's y value exactly, because the target sits zero distance from it, and the result is still badged Interpolated. This is a handy check that you typed the points correctly: set the target to x₁ and the result should match y₁.",
			},
			{
				q: "Can I interpolate percentages or money amounts?",
				a: "Yes, as long as the quantity changes smoothly between the rows. Enter a percentage as a plain number, such as 12.5 for 12.5%. For a balance that grows at a fixed interest rate, interpolate the natural log of the amount and raise e to the result, because the balance grows by the same factor each period and a straight line between distant rows overestimates it.",
			},
		],
		related: ["how-to-interpolate", "interpolation-formula", "bilinear-interpolation-calculator", "logarithmic-interpolation-calculator", "extrapolation-calculator"],
		updated: "2026-12-21",
		sources: [NIST_WATER],
	},
	{
		slug: "logarithmic-interpolation-calculator",
		nav: "Logarithmic interpolation calculator",
		blurb: "For data that is straight on a log x-axis, such as frequency or concentration.",
		title: "Logarithmic (Log-Linear) Interpolation Calculator & Formula",
		description:
			"Free logarithmic (log-linear) interpolation calculator for data linear in ln(x), with the formula, a worked example and when to pick log over linear.",
		h1: "Logarithmic Interpolation Calculator",
		intro:
			"When x spans several orders of magnitude and y changes by a steady amount for each multiplication of x, a straight line on ordinary axes gives the wrong answer. This calculator interpolates against ln(x) instead. It is preloaded with a frequency-response example.",
		preset: {
			mode: "log",
			values: { "log-x1": "10", "log-y1": "2", "log-x2": "1000", "log-y2": "5", "log-x": "100" },
		},
		presetNote: "Preloaded: a sensor reading of 2.0 at 10 Hz and 5.0 at 1000 Hz, estimated at 100 Hz.",
		reserve: "min-h-[31rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Worked example: a reading between two frequencies",
				body: [
					"A sensor output reads 2.0 at 10 Hz and 5.0 at 1000 Hz, and the response plots as a straight line when frequency is on a logarithmic axis. To estimate the reading at 100 Hz, take natural logs: ln 10 = 2.3026, ln 100 = 4.6052, ln 1000 = 6.9078. The target is (4.6052 − 2.3026) / (6.9078 − 2.3026) = 0.5 of the way across in log space, so y = 2.0 + 0.5 × (5.0 − 2.0) = 3.5.",
					"Plain [linear interpolation](/linear-interpolation-calculator/) would treat 100 Hz as only (100 − 10) / (1000 − 10) = 9.1% of the way across and return about 2.27. The two answers differ by more than 50%, so the choice of method matters far more than rounding here.",
				],
			},
			{
				heading: "Natural log or base 10?",
				body: [
					"The calculator uses natural logarithms, but the base has no effect on the result. In the ratio (ln x − ln x₁) / (ln x₂ − ln x₁) the conversion factor between bases appears in the numerator and denominator and cancels. A hand calculation with log₁₀ gives the same answer.",
				],
			},
			{
				heading: "Restrictions and log–log data",
				body: [
					"All three x values (x₁, x₂ and the target) must be greater than zero, because the logarithm is undefined otherwise. The y values can be any real numbers, including negatives.",
					"If both axes are logarithmic (a log–log plot), enter ln(y₁) and ln(y₂) in the y fields instead of y₁ and y₂. The result is then ln(y), and raising e to that power gives the y value you want.",
				],
			},
			{
				heading: "Worked example: log–log data",
				body: [
					"Data that follows a power law, such as y = x², is straight on a log–log plot. Suppose a table gives y = 100 at x = 10 and y = 1,000,000 at x = 1000, and you want y at x = 100. Enter ln(100) = 4.6052 and ln(1,000,000) = 13.8155 as y₁ and y₂. The target is halfway across in log space, so the result is 4.6052 + 0.5 × (13.8155 − 4.6052) = 9.2103, and e^9.2103 = 10,000, which is exactly 100².",
					"Interpolating the raw y values against ln(x) would give 500,050 instead, and a plain straight line would give about 91,000. Only the log–log version recovers the power law.",
				],
			},
			{
				heading: "Where logarithmic interpolation is used",
				body: [
					"Use it whenever the data is plotted on a logarithmic axis in its source. Common cases are frequency response curves in acoustics and electronics, where gain in decibels is plotted against frequency; soil and aggregate grading curves, where the percentage passing is plotted against sieve size to read off sizes such as D10 and D60; and fatigue S–N curves, which are usually straight on log–log axes. If you are unsure, plot your points with a logarithmic x-axis. If they line up better that way than on ordinary axes, logarithmic interpolation is the better choice. The [accuracy guide](/linear-interpolation-error/) explains why matching the method to the shape of the data reduces the error.",
				],
			},
			{
				heading: "Which tab fits which shape",
				body: [
					"Four shapes cover most tables, and each one maps to a tab and a small change to what you type. A quick test with three rows tells them apart. Pick rows whose x values multiply by the same factor, such as 1, 10 and 100. If y rises by equal amounts across them, use the Logarithmic tab. If instead x rises in equal steps and y multiplies by the same ratio each time, put ln(y) in the Linear tab.",
				],
				table: {
					headers: ["How y changes", "Straight on", "What to enter", "Then"],
					rows: [
						["By the same amount for each equal step in x", "Ordinary axes", "Linear tab, x and y as they are", "Nothing"],
						["By the same amount each time x multiplies by a fixed factor", "A log x-axis", "Logarithmic tab, x and y as they are", "Nothing"],
						["By the same factor for each equal step in x", "A log y-axis", "Linear tab, x and ln(y)", "Raise e to the result"],
						["By the same factor each time x multiplies by a fixed factor", "Log axes on both", "Logarithmic tab, x and ln(y)", "Raise e to the result"],
					],
				},
			},
			{
				heading: "Worked example: D10, D30 and D60 from a sieve analysis",
				body: [
					"A sieve analysis reports the percentage of a soil sample, by mass, that passes each sieve. Grading curves plot that percentage against sieve size on a logarithmic axis, so log interpolation is the natural way to read between sieves. The results below are illustrative, for a sand with 3% fines.",
					"Start with a forward lookup: what percentage passes 1.0 mm? Enter x₁ = 0.6, y₁ = 35, x₂ = 1.18, y₂ = 62 and x = 1.0 in the Logarithmic tab. The result is 55.4%. A straight line on ordinary axes gives 53.6%.",
					"D60 runs the other way. It is the size at which 60% passes, so the percentage is known and the size is wanted. The Logarithmic tab can't do that, because it takes the log of x. Use the Linear tab with percentage as x and ln(size) as y: x₁ = 62, y₁ = 0.1655, x₂ = 35, y₂ = −0.5108 and x = 60. The result is 0.1154, and e^0.1154 = 1.122 mm. The same steps give D30 = 0.408 mm and D10 = 0.156 mm. The [inverse interpolation calculator](/inverse-interpolation-calculator/) explains why swapping the columns works.",
					"Engineers combine these into the coefficient of uniformity, Cu = D60 / D10 = 7.19, and the coefficient of curvature, Cc = D30² / (D10 × D60) = 0.95. ASTM D2487 calls a sand with under 5% fines well graded when Cu is at least 6 and Cc is from 1 to 3. Read the same sieves with straight lines on ordinary axes and you get D60 = 1.137 mm, D30 = 0.433 mm and D10 = 0.159 mm, which makes Cc = 1.04 and passes the sand as well graded. Read on the log scale its grading curve uses, it narrowly fails. Cu barely moves between the two methods, because D60 and D10 each shift by under 2%. Cc squares D30, which shifts by 6%, so its error doesn't cancel.",
				],
				table: {
					headers: ["Sieve size (mm)", "Passing (%)", "ln(size)"],
					rows: [
						["4.75", "95", "1.5581"],
						["2.36", "80", "0.8587"],
						["1.18", "62", "0.1655"],
						["0.600", "35", "−0.5108"],
						["0.300", "26", "−1.2040"],
						["0.150", "9", "−1.8971"],
						["0.075", "3", "−2.5903"],
					],
				},
			},
		],
		faqs: [
			{
				q: "Does the logarithm base matter?",
				a: "No. Natural logs and base-10 logs give identical results, because the base cancels in the ratio of log differences that sets the interpolation fraction.",
			},
			{
				q: "Can y be negative in logarithmic interpolation?",
				a: "Yes. Only the x values must be positive. The y values are interpolated linearly against ln(x), so they can be zero, negative or positive.",
			},
			{
				q: "How do I interpolate log–log data?",
				a: "Take the natural log of each y value yourself and enter those in the y fields. The calculator takes the log of x for you. Raise e to the result to convert back to a y value.",
			},
			{
				q: "Should I convert decibels before using the logarithmic tab?",
				a: "No. Decibels are already a logarithmic unit, and a response in dB plotted against a log frequency axis is straight in exactly the way the Logarithmic tab assumes. Enter the dB values as y and the frequencies as x.",
			},
			{
				q: "What if one of my x values is zero?",
				a: "The logarithm of zero is undefined, so the Logarithmic tab can't use that row. Use the nearest row with a positive x instead, or switch to the Linear tab if the data is close to a straight line near zero.",
			},
		],
		related: ["linear-interpolation-calculator", "interpolation-formula", "extrapolation-calculator"],
		updated: "2026-12-21",
		sources: [
			{ label: "ASTM D2487-17, Standard Practice for Classification of Soils for Engineering Purposes (Unified Soil Classification System)" },
		],
	},
	{
		slug: "bilinear-interpolation-calculator",
		nav: "Bilinear (double) interpolation calculator",
		blurb: "Four corner values of a 2D table cell, two targets.",
		title: "Bilinear (Double) Interpolation Calculator – 2D Tables",
		description:
			"Free bilinear (double) interpolation calculator for 2D tables. Enter four corner values and your x and y to get the result, the formula and each step.",
		h1: "Bilinear (Double) Interpolation Calculator",
		intro:
			"Bilinear interpolation, often called double interpolation in engineering courses, estimates a value that depends on two inputs when both fall between the rows and columns of a table. Enter the four surrounding table values and the calculator shows each step. It is preloaded with a unit-square example.",
		preset: {
			mode: "bilinear",
			values: {
				"bi-x1": "0",
				"bi-x2": "1",
				"bi-y1": "0",
				"bi-y2": "1",
				"bi-q11": "10",
				"bi-q12": "30",
				"bi-q21": "20",
				"bi-q22": "40",
				"bi-x": "0.25",
				"bi-y": "0.5",
			},
		},
		presetNote: "Preloaded: corner values 10, 20, 30 and 40 on a unit square, estimated at x = 0.25, y = 0.5.",
		reserve: "min-h-[31rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "What is bilinear interpolation?",
				body: [
					"Bilinear interpolation estimates a value at a point inside a rectangle from the values at its four corners. It runs [linear interpolation](/linear-interpolation-calculator/) along x on two rows, then once more along y between those two results. Engineering courses usually call this double interpolation, and it is the same calculation.",
				],
			},
			{
				heading: "The bilinear interpolation formula",
				body: [
					"Here Q₁₁ is the value at (x₁, y₁), Q₂₁ at (x₂, y₁), Q₁₂ at (x₁, y₂) and Q₂₂ at (x₂, y₂). The formula is a weighted average of the corners, and the weight on each corner grows as the target moves toward it.",
				],
				code: ["f(x, y) = [ Q₁₁(x₂ − x)(y₂ − y) + Q₂₁(x − x₁)(y₂ − y) + Q₁₂(x₂ − x)(y − y₁) + Q₂₂(x − x₁)(y − y₁) ] / [ (x₂ − x₁)(y₂ − y₁) ]"],
			},
			{
				heading: "Worked example from a 2D table",
				body: [
					"Suppose you need the value at x = 150 and y = 12 from this table. Neither input appears in it, so both directions need interpolating.",
					"At y = 10, x = 150 is halfway from 100 to 200, so the value is 3 + 0.5 × (5 − 3) = 4. At y = 20 the same step gives 7 + 0.5 × (11 − 7) = 9. Then y = 12 is 0.2 of the way from 10 to 20, so the result is 4 + 0.2 × (9 − 4) = 5.",
				],
				table: {
					headers: ["y \\ x", "x = 100", "x = 200"],
					rows: [
						["y = 10", "3", "5"],
						["y = 20", "7", "11"],
					],
				},
			},
			{
				heading: "Worked example on a unit square",
				body: [
					"Take a cell with x from 0 to 1 and y from 0 to 1. The corner values are Q₁₁ = f(0, 0) = 10, Q₂₁ = f(1, 0) = 20, Q₁₂ = f(0, 1) = 30 and Q₂₂ = f(1, 1) = 40. To estimate f(0.25, 0.5), interpolate in x along the bottom row: R₁ = 10 + 0.25 × (20 − 10) = 12.5. Then along the top row: R₂ = 30 + 0.25 × (40 − 30) = 32.5. Finally interpolate between them in y: f = 12.5 + 0.5 × (32.5 − 12.5) = 22.5.",
					"The same answer comes from a weighted average of the corners. The weights are (1 − 0.25)(1 − 0.5) = 0.375 for Q₁₁, 0.25 × 0.5 = 0.125 for Q₂₁, 0.375 for Q₁₂ and 0.125 for Q₂₂. Then 10 × 0.375 + 20 × 0.125 + 30 × 0.375 + 40 × 0.125 = 22.5. Corners nearer the target carry more weight.",
				],
			},
			{
				heading: "Reading the corners correctly",
				body: [
					"In Qᵢⱼ the first subscript refers to x and the second to y, so Q₁₂ is the value at x₁ and y₂. Mixing up Q₁₂ and Q₂₁ is the most common mistake with 2D tables, especially when the table lists one variable down the rows and the other across the columns. Write the four values on paper at their (x, y) positions before entering them.",
				],
			},
			{
				heading: "Where double interpolation applies",
				body: [
					"The method is standard for reading [superheated steam tables](/steam-table-interpolation-calculator/), refrigerant tables, calibration grids and any two-input lookup. It is also the basis of simple image and map resampling. The result is exact when the underlying function has the form a + bx + cy + dxy, and an approximation otherwise. If the target falls outside the cell, the result is labelled Extrapolated.",
				],
			},
		],
		faqs: [
			{
				q: "Is double interpolation the same as bilinear interpolation?",
				a: "Yes. In engineering textbooks, double interpolation means interpolating linearly in one variable and then again in the other. That is exactly bilinear interpolation, and the order of the two steps does not change the result.",
			},
			{
				q: "What if my target is not inside a single cell?",
				a: "Choose the cell that contains the target and enter its four corners. If the target is outside the whole table, no cell contains it and any result is an extrapolation, which the calculator labels as such.",
			},
			{
				q: "What if one of my inputs matches a table value exactly?",
				a: "Then you only need a single interpolation along the other variable. Use the linear calculator with the two table values on that row or column. The bilinear calculator also works, but the second row's weight is zero.",
			},
		],
		related: ["steam-table-interpolation-calculator", "linear-interpolation-calculator", "interpolation-formula", "interpolation-in-excel"],
		updated: "2026-11-03",
	},
	{
		slug: "steam-table-interpolation-calculator",
		nav: "Steam table interpolation",
		blurb: "Single interpolation for saturated tables, double for superheated.",
		title: "Steam Table Interpolation Calculator – Single & Double",
		description:
			"How to interpolate steam tables: single interpolation for saturated values, double for superheated steam, with a calculator and a worked example.",
		h1: "Steam Table Interpolation Calculator",
		intro:
			"Thermodynamics courses and plant calculations constantly need steam properties at a temperature or pressure that the table skips. Saturated tables need one interpolation; superheated tables need two. The calculator below is preloaded with a saturation-pressure lookup.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "100", "lin-y1": "101.42", "lin-x2": "110", "lin-y2": "143.38", "lin-x": "105" },
		},
		presetNote: "Preloaded: saturation pressure (kPa) at 105 °C from rows at 100 °C and 110 °C.",
		reserve: "min-h-[31rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Single interpolation: saturated water",
				body: [
					"Textbook saturation tables list a pressure of about 101.42 kPa at 100 °C and 143.38 kPa at 110 °C. At 105 °C the straight-line estimate is 101.42 + 0.5 × (143.38 − 101.42) = 122.40 kPa.",
					"The same tables list about 120.90 kPa at 105 °C, so the interpolated value is roughly 1.2% high. Saturation pressure rises faster than a straight line as temperature increases, so a line between rows ten degrees apart overshoots. Table values differ slightly between publications, so use the numbers from your own table. If you need more accuracy than a percent or so, use the closest rows available or a property library.",
				],
			},
			{
				heading: "Double interpolation: superheated steam",
				body: [
					"Superheated tables list properties such as specific volume, internal energy, enthalpy and entropy for combinations of pressure and temperature. When both your pressure and your temperature fall between listed values, locate the four surrounding entries. In the Double (bilinear) tab of the [bilinear interpolation calculator](/bilinear-interpolation-calculator/), treat temperature as x, pressure as y, and enter the four table values as the corners.",
					"By hand, the steps are: interpolate in temperature at the lower pressure, interpolate in temperature at the higher pressure, then interpolate between those two results in pressure. All four entries must come from the same region of the table. Do not mix a superheated value with a saturated or compressed-liquid one, because properties change abruptly across a phase boundary.",
				],
			},
			{
				heading: "Worked example: superheated steam at 240 kPa and 220 °C",
				body: [
					"Your table has pages for 200 kPa and 300 kPa, with rows at 200 °C and 250 °C. You need specific volume v and enthalpy h at 240 kPa and 220 °C, so both inputs fall between listed values. The table below has the four corners.",
					"Temperature first. 220 °C is (220 − 200) / 50 = 0.4 of the way between the rows. At 200 kPa, h = 2870.7 + 0.4 × (2971.2 − 2870.7) = 2910.9 kJ/kg. At 300 kPa, h = 2865.9 + 0.4 × (2967.9 − 2865.9) = 2906.7 kJ/kg. Then pressure: 240 kPa is 0.4 of the way from 200 to 300, so h = 2910.9 + 0.4 × (2906.7 − 2910.9) = 2909.2 kJ/kg. The reference value is 2909.3.",
					"The same steps for volume give 1.1279 m³/kg at 200 kPa and 0.7484 m³/kg at 300 kPa, and 1.1279 + 0.4 × (0.7484 − 1.1279) = 0.9761 m³/kg. To check it in the calculator, open the Double (bilinear) tab and enter x₁ = 200, x₂ = 250, y₁ = 200, y₂ = 300 with targets x = 220 and y = 240.",
				],
				table: {
					headers: ["State", "v (m³/kg)", "h (kJ/kg)"],
					rows: [
						["200 kPa, 200 °C", "1.0805", "2870.7"],
						["200 kPa, 250 °C", "1.1989", "2971.2"],
						["300 kPa, 200 °C", "0.71642", "2865.9"],
						["300 kPa, 250 °C", "0.79644", "2967.9"],
					],
				},
			},
			{
				heading: "Where the error comes from",
				body: [
					"In that example the enthalpy was almost exact, but the true volume at 240 kPa and 220 °C is 0.9383 m³/kg, so the interpolated 0.9761 is 4% too high. The arithmetic is the same for both. Enthalpy barely changes with pressure here, while volume falls roughly in proportion to 1/P, which is a curve, and a straight line between two pressures sits above it.",
					"There is a simple fix. Density, which is 1/v, rises almost in a straight line with pressure. Turn the four volumes into densities (0.9255, 0.8341, 1.3958 and 1.2556 kg/m³), interpolate those to get 1.0693 kg/m³, and convert back: 1 / 1.0693 = 0.9352 m³/kg. The error drops from 4% to 0.3% with the same four table entries. Do this for specific volume whenever your two pressures are far apart.",
				],
			},
		],
		faqs: [
			{
				q: "Which calculator tab do I use for steam tables?",
				a: "Use the Linear tab for saturated tables, where properties depend on one variable (temperature or pressure). Use the Double (bilinear) tab for superheated tables, where properties depend on both pressure and temperature.",
			},
			{
				q: "How accurate is table interpolation compared with software?",
				a: "Errors of around a percent are common when table rows are spaced widely, as the saturation example shows. Software implementing the IAPWS formulations avoids interpolation error entirely, so prefer it when you need high precision.",
			},
			{
				q: "Can I interpolate across the saturated and superheated regions?",
				a: "No. Properties change abruptly at the phase boundary, so every point you interpolate between must be in the same region. If your state is near the saturation line, take both rows from the same side of it.",
			},
		],
		related: ["bilinear-interpolation-calculator", "linear-interpolation-calculator", "interpolation-formula"],
		updated: "2026-12-13",
		sources: [NIST_WATER, IAPWS_IF97],
	},
	{
		slug: "extrapolation-calculator",
		nav: "Extrapolation calculator",
		blurb: "Extend a line past your two known points, with the caveats.",
		title: "Linear Extrapolation Calculator: Extend a Line Past Your Data",
		description:
			"Free linear extrapolation calculator: extend a line past two known points to estimate y outside your data, with the formula, steps and caveats.",
		h1: "Extrapolation Calculator",
		intro:
			"Extrapolation estimates a value outside the range of the data you have. The arithmetic is the same as interpolation, but the answer is less reliable. This calculator labels any result outside your known points as extrapolated. It is preloaded with an example that extends a line beyond its second point.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "2", "lin-y1": "14", "lin-x2": "6", "lin-y2": "22", "lin-x": "9" },
		},
		presetNote: "Preloaded: points (2, 14) and (6, 22), extended to x = 9.",
		reserve: "min-h-[39rem] sm:min-h-[31rem]",
		sections: [
			{
				heading: "How linear extrapolation works",
				code: ["y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)"],
				body: [
					"Linear extrapolation extends the straight line through two known points. With (2, 14) and (6, 22), the slope is (22 − 14) / (6 − 2) = 2 per unit of x. The target x = 9 is 7 units past x₁, so y = 14 + 7 × 2 = 28. The formula is the one used for interpolation: only the position of the target changes, and the result badge switches from Interpolated to Extrapolated.",
				],
			},
			{
				heading: "Why extrapolation is riskier",
				body: [
					"Between two known points, the data is at least pinned down at both ends. Beyond them, nothing constrains the curve, and any bend in the underlying relationship makes the straight-line error grow with distance. Growth that levels off, equipment that saturates, and processes that change regime are all cases where a line drawn from two points can be badly wrong.",
					"As a rule of thumb, extending by a fraction of the spacing between your two points is usually reasonable, while extending by several times that spacing deserves strong caution. Treat the result as a rough projection and say so when you report it.",
					"[Interpolation vs extrapolation](/interpolation-vs-extrapolation/) compares the two methods side by side, with an example showing how fast the error grows.",
				],
			},
			{
				heading: "Worked example: air density above your last data point",
				body: [
					"The standard atmosphere gives an air density of 1.225 kg/m³ at sea level and 1.112 kg/m³ at 1000 m. Suppose those are your only two values and you need the density higher up. The line through them loses 0.113 kg/m³ for every 1000 m. The last column fits a line to ln(density) instead, which assumes density falls by the same percentage for every 1000 m.",
					"At 2000 m the straight line is less than 1% low. At 5000 m it is 10% low, and at 10,000 m, where airliners cruise, it has lost three quarters of the true value. It reaches zero at about 10,800 m, and past that it predicts a negative density. The logarithmic version holds up much better because real density falls by a nearly constant percentage, but it still drifts to 13% too high at 10,000 m.",
					"You can spot this kind of failure without knowing the true values. Ask what the line predicts far out, and whether that could happen. A negative density, a population of zero or an efficiency above 100% tells you the line stopped being a fair model somewhere before that point.",
				],
				table: {
					headers: ["Altitude", "True density (kg/m³)", "Straight line", "Line through ln(y)"],
					rows: [
						["2000 m", "1.007", "0.999", "1.009"],
						["5000 m", "0.736", "0.660", "0.755"],
						["10,000 m", "0.413", "0.095", "0.465"],
					],
				},
			},
			{
				heading: "Better options when you have more data",
				body: [
					"If you have more than two points, fit a trend line using all of them rather than relying on two. If you know the physics, use a model that matches it. If y changes by a roughly constant factor for each equal step in x, enter ln(y) in the y fields and raise e to the result, as in the air density table above. If y changes by a constant amount each time x is multiplied by a fixed factor, use the [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/).",
				],
			},
		],
		faqs: [
			{
				q: "Why does the calculator say Extrapolated?",
				a: "It means the target x lies outside the range between x₁ and x₂. The calculation is still valid as a straight-line projection, but nothing in your data confirms the trend continues that far.",
			},
			{
				q: "Can this calculator forecast future values?",
				a: "It draws a straight line through two points and reads off a value, which is not the same as a forecast model. For time series with noise, seasonality or curvature, use more data and a fitting method suited to it.",
			},
			{
				q: "Can I extrapolate with the logarithmic or double tabs?",
				a: "Yes. Both tabs label results outside the known range as extrapolated. The logarithmic tab still needs all x values to be positive, and the double tab extrapolates beyond the edges of the four-corner cell.",
			},
		],
		related: ["interpolation-vs-extrapolation", "linear-interpolation-calculator", "logarithmic-interpolation-calculator", "interpolation-formula"],
		updated: "2026-12-13",
		sources: [{ label: "ISO 2533:1975, Standard Atmosphere (air density values)" }],
	},
	{
		slug: "interpolation-formula",
		nav: "Interpolation formula",
		blurb: "Where the formula comes from, in slope and weighted-average form.",
		title: "Interpolation Formula – Linear, Log & Bilinear Explained",
		description:
			"The interpolation formula derived step by step, with the weighted-average form, log and bilinear versions, and a calculator with a worked example.",
		h1: "The Interpolation Formula, Step by Step",
		intro:
			"The linear interpolation formula is short, but it is easier to remember and to check when you see where it comes from. This page derives it, shows the equivalent weighted-average form, and explains how the logarithmic and bilinear versions follow from it. The calculator is preloaded with the example used below.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "1", "lin-y1": "5", "lin-x2": "4", "lin-y2": "11", "lin-x": "3" },
		},
		presetNote: "Preloaded: points (1, 5) and (4, 11), evaluated at x = 3.",
		reserve: "min-h-[28rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Deriving the formula",
				body: [
					"Any point (x, y) on the straight line through (x₁, y₁) and (x₂, y₂) has the same slope to (x₁, y₁) as the second point does: (y − y₁) / (x − x₁) = (y₂ − y₁) / (x₂ − x₁). Multiply both sides by (x − x₁) and add y₁ to get y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁). This is the two-point form of the equation of a line.",
					"With (1, 5) and (4, 11) the slope is (11 − 5) / (4 − 1) = 2, so at x = 3 the formula gives y = 5 + (3 − 1) × 2 = 9. For the same method as a checklist, see [how to interpolate](/how-to-interpolate/).",
				],
			},
			{
				heading: "The weighted-average form",
				body: [
					"Define t = (x − x₁) / (x₂ − x₁), the fraction of the way from x₁ to x₂. Then y = (1 − t) × y₁ + t × y₂. At x₁ the fraction is 0 and the result is y₁, at x₂ it is 1 and the result is y₂, and between them the result blends the two.",
					"In the example, t = (3 − 1) / (4 − 1) = 2/3, so y = (1/3) × 5 + (2/3) × 11 = 27/3 = 9, the same answer. Interpolation corresponds to t between 0 and 1. A t outside that range means extrapolation, which the [linear extrapolation calculator](/extrapolation-calculator/) covers.",
				],
			},
			{
				heading: "Logarithmic, bilinear and inverse versions",
				body: [
					"The [logarithmic version](/logarithmic-interpolation-calculator/) computes t from logarithms: t = (ln x − ln x₁) / (ln x₂ − ln x₁), then uses the same blend of y₁ and y₂. The [bilinear version](/bilinear-interpolation-calculator/) applies the blend twice, once in x along each of two rows, and once in y between the two results.",
					"To go the other way and find x for a given y, solve the same equation for x: x = x₁ + (y − y₁) × (x₂ − x₁) / (y₂ − y₁). The [inverse interpolation](/inverse-interpolation-calculator/) page shows how to do this with the calculator by swapping the roles of x and y.",
				],
			},
			{
				heading: "One pair of points, three versions",
				body: [
					"Here are the same two points, (1, 5) and (4, 11), put through each version. Only the fraction t changes between the first two rows.",
					"The linear and logarithmic answers differ at x = 2 because the two versions disagree about where 2 sits between 1 and 4. On an ordinary scale it is a third of the way. On a log scale it is halfway, since 1 to 2 and 2 to 4 are both a doubling. Neither formula knows which is right for your data. You decide that by looking at how the values behave.",
				],
				table: {
					headers: ["Version", "Question", "Working", "Answer"],
					rows: [
						["Linear", "y at x = 2", "t = (2 − 1) / (4 − 1) = 1/3, then 5 + (1/3) × 6", "7"],
						["Logarithmic", "y at x = 2", "t = ln 2 / ln 4 = 1/2, then 5 + (1/2) × 6", "8"],
						["Inverse (linear)", "x at y = 9", "1 + (9 − 5) × (4 − 1) / (11 − 5)", "3"],
					],
				},
			},
			{
				heading: "Where people slip when using it",
				body: [
					"The subscripts have to stay together. If you pair x₁ with y₂ by accident, the line slopes the wrong way: (1, 11) and (4, 5) give 7 at x = 3, where the correct answer is 9. That wrong answer still lies between 5 and 11, so it looks believable. Check the fraction as well. 3 is two thirds of the way from 1 to 4, so y has to be two thirds of the way from 5 to 11, which is 9.",
					"The other slip is dividing by the wrong gap. The x gap goes on the bottom, because the slope is the change in y for each unit of x. If your table's units are °C and kPa, the slope comes out in kPa per °C, and multiplying by degrees leaves kPa. When the units don't cancel to the unit of y, the fraction is upside down.",
				],
			},
		],
		faqs: [
			{
				q: "Why is the formula written in two different ways?",
				a: "The slope form and the weighted-average form are algebraically identical. The slope form shows the rate of change, which suits hand calculation. The weighted form shows interpolation as a blend of two values, which makes it easier to extend to log and 2D versions.",
			},
			{
				q: "What is t in the interpolation formula?",
				a: "It is the fraction of the way from x₁ to x₂ at which your target lies. A value of 0 puts the target at x₁, 1 puts it at x₂, and 0.5 puts it exactly halfway. Values outside 0 to 1 mean the target is outside the known range.",
			},
			{
				q: "Is the interpolation formula the same as the equation of a line?",
				a: "Yes. Linear interpolation is the two-point form of the equation of a straight line, used to read a y value at a given x. It is exact if the data lies on a straight line, and an approximation otherwise.",
			},
		],
		related: ["how-to-interpolate", "linear-interpolation-calculator", "inverse-interpolation-calculator", "bilinear-interpolation-calculator", "logarithmic-interpolation-calculator"],
		updated: "2026-12-13",
	},
	{
		slug: "inverse-interpolation-calculator",
		nav: "Inverse interpolation",
		blurb: "Find the x that gives a target y.",
		title: "Inverse Interpolation Calculator – Find x for a Given y",
		description:
			"Find the x value that gives a target y between two known points, using the inverse interpolation formula, a calculator and a worked sensor example.",
		h1: "Inverse Interpolation Calculator",
		intro:
			"Sometimes the question runs backwards: you know the output and want the input that produces it. This is inverse interpolation. You can do it with the linear calculator by swapping which quantity goes in the x fields. The calculator below is preloaded with a worked sensor example.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "0.5", "lin-y1": "20", "lin-x2": "2.5", "lin-y2": "70", "lin-x": "1.8" },
		},
		presetNote: "Preloaded: sensor voltages 0.5 V and 2.5 V entered as x, with temperatures 20 °C and 70 °C entered as y, to find the temperature at 1.8 V.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Running the calculator in reverse",
				body: [
					"A calibration sheet says a temperature sensor outputs 0.5 V at 20 °C and 2.5 V at 70 °C. Your meter reads 1.8 V. What is the temperature? The sheet lists voltage for each temperature, and you need to read it the other way.",
					"The calculator always takes x as the known quantity and returns y. You know the voltage, so put the voltages in the x fields and the temperatures in the y fields, then enter 1.8 as the target. The slope is (70 − 20) / (2.5 − 0.5) = 25 °C per volt, and the result is 20 + (1.8 − 0.5) × 25 = 52.5 °C.",
					"To check it, run the lookup forwards. At 52.5 °C the sheet's line gives 0.5 + (52.5 − 20) × 0.04 = 1.8 V, which is the reading you started with.",
				],
			},
			{
				heading: "The inverse formula",
				body: [
					"Written directly, the inverse form solves the line equation for x: x = x₁ + (y − y₁) × (x₂ − x₁) / (y₂ − y₁). Here y is the value you know, and the result is the x that produces it. For two points this is the exact inverse of the line through them, so putting the result back into the forward formula returns your original value.",
				],
			},
			{
				heading: "Worked example: boiling temperature from pressure",
				body: [
					"At what temperature does water boil when the pressure is 3.00 kPa? A saturation table lists 2.3392 kPa at 20 °C and 4.2467 kPa at 30 °C, so the pressure you know falls between two rows. With pressure as x and temperature as y, the straight-line answer is 20 + (3.00 − 2.3392) × 10 / (4.2467 − 2.3392) = 23.46 °C.",
					"Saturation pressure climbs almost exponentially with temperature, so temperature is close to a straight line against ln(pressure). Enter the same five numbers in the Logarithmic tab of the [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) and you get 24.17 °C. The IAPWS-IF97 equation gives 24.08 °C. The straight line missed by 0.62 °C and the logarithmic version by 0.09 °C, from the same two table rows.",
				],
			},
			{
				heading: "Limits to keep in mind",
				body: [
					"Inverse lookup only makes sense where y moves in one direction between your two rows. If the table rises and then falls, the same y can occur at two different x values, so choose rows from the part of the table you actually care about. As with forward interpolation, the estimate is best when the rows are close together and the data is nearly straight between them.",
				],
			},
			{
				heading: "Worked example: a height the ball reaches twice",
				body: [
					"Throw a ball straight up at 15 m/s and, ignoring air resistance, its height after t seconds is 15t − 4.905t² metres. The table lists it every half second. When is the ball 10 m up? The height climbs and then falls, so 10 m sits between two different pairs of rows, once on the way up and once on the way down.",
					"Run each pair through the calculator with height as x and time as y. The rows at 0.5 s and 1.0 s give 0.988 s, and the rows at 2.0 s and 2.5 s give 2.054 s. Solving the equation exactly gives 0.982 s and 2.076 s. Both are fair readings of the table. Which one you report depends on whether you mean the climb or the fall, and only you know that.",
					"Accuracy drops near the top, where the height barely changes. For 11 m, the rows at 1.0 s and 1.5 s give 1.331 s against a true 1.220 s, so the error grows to 0.11 s from a table that was within 0.006 s on the way up at 10 m. Between 0.5 s and 1.0 s the ball climbs at an average of 7.6 m/s, and between 1.0 s and 1.5 s at only 2.7 m/s. On the flatter pair, any error in the height becomes a time error almost three times larger.",
					"Ask for 12 m and the same two rows return 1.696 s, a precise-looking time for a height the ball never reaches. The true peak is 11.468 m at about 1.53 s. The calculator badges the result Extrapolated, because 12 lies beyond both rows. On an inverse lookup, read that badge as a sign that the value you asked for may not exist anywhere in the data.",
				],
				table: {
					headers: ["Time t (s)", "Height (m)"],
					rows: [
						["0.5", "6.274"],
						["1.0", "10.095"],
						["1.5", "11.464"],
						["2.0", "10.380"],
						["2.5", "6.844"],
					],
				},
			},
		],
		faqs: [
			{
				q: "Is inverse interpolation just solving for x?",
				a: "Yes. It is the same line equation rearranged to give x from y. Swapping which column you enter as x in the calculator achieves exactly that without rearranging anything yourself.",
			},
			{
				q: "Do I get the same answer if I interpolate the other way round?",
				a: "For the same two points, yes, because both directions use the same straight line. Differences only appear if you pick different table rows for each direction, or if the real relationship curves between them.",
			},
			{
				q: "Can I do inverse interpolation on logarithmic data?",
				a: "Not directly, because the logarithmic tab takes the log of the x field. To find x on a log scale for a known y, use the Linear tab: enter your y values as the x fields and the natural logs of your x values as the y fields. The result is ln of the x you want, so raise e to that power.",
			},
			{
				q: "How do I do inverse interpolation in Excel?",
				a: "Use the two-point formula with the columns swapped, so the known y values take the place of x. If MATCH finds the rows for you and your y values fall as x rises, use a match type of -1, which Microsoft documents for values sorted in descending order. A match type of 1 needs the values in ascending order.",
			},
		],
		related: ["interpolation-formula", "linear-interpolation-calculator", "logarithmic-interpolation-calculator"],
		updated: "2026-12-21",
		sources: [
			IAPWS_IF97,
			{ label: "Microsoft Support: MATCH function", url: "https://support.microsoft.com/en-us/office/match-function-e8dffd45-c762-47d6-bf89-533f4a37673a" },
		],
	},
	{
		slug: "interpolation-vs-extrapolation",
		nav: "Interpolation vs extrapolation",
		blurb: "The same formula with very different reliability, compared with an example.",
		title: "Interpolation vs Extrapolation: Differences and Examples",
		description:
			"Interpolation estimates inside your data and extrapolation beyond it. See the differences, a worked example of the error, and when to trust each.",
		h1: "Interpolation vs Extrapolation",
		intro:
			"Interpolation estimates a value inside the range of your known data. Extrapolation estimates a value outside that range. Both can use the same formula, but interpolation is usually much more reliable, because known points pin the estimate down on both sides. The calculator below labels every result as one or the other.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "2", "lin-y1": "4", "lin-x2": "4", "lin-y2": "16", "lin-x": "3" },
		},
		presetNote: "Preloaded: points (2, 4) and (4, 16) on the curve y = x², evaluated at x = 3. Change the target to 10 and the badge switches to Extrapolated.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "The main differences",
				body: [
					"The difference comes down to where the target sits relative to your data, and that decides how far you can trust the answer.",
				],
				table: {
					headers: ["", "Interpolation", "Extrapolation"],
					rows: [
						["Target position", "Between known points", "Outside known points"],
						["Linear formula", "y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)", "The same formula"],
						["Fraction t between the points", "From 0 to 1", "Below 0 or above 1"],
						["Reliability", "Usually good when the points are close together", "Falls as the target moves away from the data"],
						["Typical use", "Reading between the rows of a table", "Rough projections beyond measured data"],
					],
				},
			},
			{
				heading: "Worked example: the same line, inside and outside the data",
				body: [
					"Take two points on the curve y = x²: (2, 4) and (4, 16). The straight line through them has a slope of (16 − 4) / (4 − 2) = 6. Because the true curve is known here, you can see the size of the error at each target.",
					"Inside the data the line misses by 1. Beyond it, the miss reaches 48 at x = 10, and at x = 0 the line predicts a negative value for a curve that never goes below zero. Nothing in the two points warns you about this, which is why an extrapolated figure needs a stated caveat.",
				],
				table: {
					headers: ["Target x", "Type", "Straight-line estimate", "True value (x²)", "Error"],
					rows: [
						["3", "Interpolation", "10", "9", "1"],
						["5", "Extrapolation", "22", "25", "3"],
						["10", "Extrapolation", "52", "100", "48"],
						["0", "Extrapolation", "−8", "0", "8"],
					],
				},
			},
			{
				heading: "Why the error grows so fast",
				body: [
					"For a curve with steady curvature, the gap between the curve and the straight line through (x₁, y₁) and (x₂, y₂) follows one rule, shown below. Here f″ is the second derivative, which measures how sharply the data bends. For y = x², f″ = 2, so the gap is (x − 2) × (x − 4). That reproduces every row of the table above: −1 at x = 3, 3 at x = 5, 48 at x = 10 and 8 at x = 0.",
					"Between the points, one factor is positive and the other negative, so the product stays small. Its size peaks at the midpoint, at a quarter of the gap squared. Outside, both factors grow together, so the error grows with roughly the square of the distance. The sign flips at each known point as well. For data that curves upward, the line runs above the curve between the points and below it outside, so interpolation overestimates and extrapolation underestimates.",
				],
				code: ["true value − line ≈ (f″ / 2) × (x − x₁) × (x − x₂)"],
			},
			{
				heading: "How far past the data is reasonable?",
				body: [
					"Divide the error at a distance d past the last point by the largest error between the points, and the rule gives 4d(d + h) / h², where h is the gap between your two points. The ratio depends only on how many gaps past the data you go. In the y = x² table the gap is 2, so x = 5 is half a gap out and x = 10 is three gaps out, and their errors of 3 and 48 are exactly 3 and 48 times the midpoint error of 1.",
					"If the worst error between your rows is small enough for your purpose, half a gap past them roughly triples it, which is often still fine. Three gaps out multiplies it by 48.",
				],
				table: {
					headers: ["Distance past the last point", "Error compared with the worst error between the points"],
					rows: [
						["Half a gap", "3 times"],
						["One gap", "8 times"],
						["Two gaps", "24 times"],
						["Three gaps", "48 times"],
					],
				},
			},
			{
				heading: "Worked example: a savings balance at 5% a year",
				body: [
					"Real curves rarely bend at a steady rate, and for growth that speeds up, the rule above gives a floor on the error. Take $1,000 earning 5% a year, compounded annually. You know the balance at the start ($1,000.00) and after 2 years ($1,102.50), and the line through them adds $51.25 a year.",
					"Inside the data the line is $1.25 too high. One year past it, the rule predicts a shortfall of 3 × 1.25 = $3.75, and the actual shortfall is $3.88. At year 10, four gaps out, the rule predicts $100 and the line falls $116.39 short. By year 20 the line misses by $628.30, almost a quarter of the real balance. The rule understates because compound growth curves more sharply the longer it runs.",
					"For a balance like this, enter ln(balance) as the y values in the Linear tab and raise e to the result. The balance grows by the same factor every year, so ln(balance) is a straight line in time and the extrapolation comes out exact. The [extrapolation calculator](/extrapolation-calculator/) page shows the same trick on data where it is only approximate.",
				],
				table: {
					headers: ["Year", "Type", "Straight line", "Actual balance", "Actual − line"],
					rows: [
						["1", "Interpolation", "$1,051.25", "$1,050.00", "−$1.25"],
						["3", "Extrapolation", "$1,153.75", "$1,157.63", "$3.88"],
						["4", "Extrapolation", "$1,205.00", "$1,215.51", "$10.51"],
						["6", "Extrapolation", "$1,307.50", "$1,340.10", "$32.60"],
						["10", "Extrapolation", "$1,512.50", "$1,628.89", "$116.39"],
						["20", "Extrapolation", "$2,025.00", "$2,653.30", "$628.30"],
					],
				},
			},
			{
				heading: "When to use each",
				body: [
					"Use [linear interpolation](/linear-interpolation-calculator/) whenever you have known values on both sides of your target, such as adjacent rows in a table. If the data curves, tighten the gap between the points or use a method that matches its shape, such as [logarithmic interpolation](/logarithmic-interpolation-calculator/).",
					"Use the [extrapolation calculator](/extrapolation-calculator/) only when you have no data at the target and can give a reason to expect the trend to continue. Extending a short way past the data is often reasonable. Extending by several times the spacing between your points deserves real caution, and more data or a physical model is the better choice if either is available. The post on [extrapolation in statistics](/blog/what-is-extrapolation-in-statistics/) shows a regression with an R² of 0.998 missing by 13.6 cm outside its data.",
				],
			},
		],
		faqs: [
			{
				q: "What is the difference between interpolation and extrapolation?",
				a: "Interpolation estimates a value between known data points. Extrapolation estimates a value beyond them. The arithmetic can be identical, but extrapolation has no data on the far side of the target to confirm the trend.",
			},
			{
				q: "Is extrapolation always less accurate than interpolation?",
				a: "Usually, but not always. If the data truly lies on a straight line, both are exact. Interpolation can also be poor when the known points are far apart and the data curves between them.",
			},
			{
				q: "How can I tell which one I am doing?",
				a: "Check whether the target lies between the smallest and largest known x values. If it does, you are interpolating. If it does not, you are extrapolating. The calculator shows this on a badge next to each result.",
			},
			{
				q: "Is it extrapolation if only one input is outside the table?",
				a: "Yes. In a two-input table, a target inside the range of one input but outside the other is extrapolated along that second input. The Double tab labels it as extrapolated, and the error grows with distance past the edge of the table in the same way as in one dimension.",
			},
		],
		related: ["extrapolation-calculator", "linear-interpolation-calculator", "how-to-interpolate", "interpolation-formula"],
		updated: "2026-12-21",
	},
	{
		slug: "how-to-interpolate",
		nav: "How to interpolate",
		blurb: "The method as four steps, with worked examples you can follow by hand.",
		title: "How to Interpolate: Step-by-Step Method and Examples",
		description:
			"How to interpolate between two values in four steps: find the points either side, work out the fraction and apply it, with worked examples.",
		h1: "How to Interpolate Between Two Values",
		intro:
			"To interpolate, find the two known values on either side of your target, work out how far along the gap your target sits, and move the same fraction of the way between the two results. The steps below work by hand or on any basic calculator, and the calculator on this page is preloaded with the first example so you can check your working.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "50", "lin-y1": "2.4", "lin-x2": "70", "lin-y2": "3.1", "lin-x": "62" },
		},
		presetNote: "Preloaded: a sensor reading of 2.40 V at 50 °C and 3.10 V at 70 °C, estimated at 62 °C.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "The four steps",
				body: [
					"Call your target x, the known values on either side x₁ and x₂, and their results y₁ and y₂. Written as one line, these steps are the [linear interpolation formula](/interpolation-formula/).",
				],
				steps: [
					"Find the two known points that sit immediately on either side of your target.",
					"Work out the fraction of the way along: (x − x₁) / (x₂ − x₁).",
					"Multiply that fraction by the gap between the results: (y₂ − y₁).",
					"Add the answer to y₁. The result should lie between y₁ and y₂, which is a quick check on your working.",
				],
			},
			{
				heading: "Worked example: reading between table rows",
				body: [
					"This illustrative calibration table has no row for 62 °C, so the reading has to be estimated from the rows either side.",
					"The target is (62 − 50) / (70 − 50) = 0.6 of the way along. The gap between the readings is 3.10 − 2.40 = 0.70 V, and 0.6 × 0.70 = 0.42 V. Adding that to the lower reading gives 2.40 + 0.42 = 2.82 V, which lies between the two rows as it should. To look up a value from your own table, use the [linear interpolation calculator](/linear-interpolation-calculator/).",
				],
				table: {
					headers: ["Temperature (°C)", "Sensor output (V)"],
					rows: [
						["50", "2.40"],
						["62", "2.82 (interpolated)"],
						["70", "3.10"],
					],
				},
			},
			{
				heading: "When the values decrease",
				body: [
					"The method is the same when y falls as x rises, and the gap simply comes out negative. With y = 50 at x = 10 and y = 30 at x = 20, the target x = 14 is 0.4 of the way along. The gap is 30 − 50 = −20, and 0.4 × (−20) = −8, so the result is 50 − 8 = 42. Keep the minus sign, since dropping it is a common mistake and gives 58, which is outside the range of the two values.",
				],
			},
			{
				heading: "Interpolating between two numbers",
				body: [
					"The exact midpoint between two numbers is their average, so halfway between 40 and 60 is 50. To fill in several evenly spaced values, divide the gap by the number of intervals you want. Four values between 40 and 60 make five intervals, each 20 / 5 = 4 wide, which gives 44, 48, 52 and 56.",
				],
			},
			{
				heading: "The proportion method",
				body: [
					"Many textbooks set interpolation up as two equal fractions instead of four steps. The target sits the same fraction of the way along in x as the answer does in y, so you write the proportion below and solve it for y. On a sketch, the two fractions are matching sides of two similar triangles under the line, which is why some courses call this the similar triangles method.",
					"Suppose a table gives 3.6 at 15 and 5.1 at 25, and you want the value at 19. Write (19 − 15) / (25 − 15) = (y − 3.6) / (5.1 − 3.6). The left side is 4/10 = 0.4, so y − 3.6 = 0.4 × 1.5 = 0.6 and y = 4.2. In an exam, writing the proportion out in full shows your method, so a slip in the arithmetic costs less.",
				],
				code: ["(x − x₁) / (x₂ − x₁) = (y − y₁) / (y₂ − y₁)"],
			},
			{
				heading: "Reading a value off a graph",
				body: [
					"The same idea works on a printed chart, with a ruler standing in for the table. If the gridlines for 200 and 300 are 40 mm apart and your point sits 23 mm past the 200 line, it is 23/40 = 0.575 of the way along, so the value is 200 + 0.575 × 100 = 257.5. Measure between the two nearest labelled gridlines, so that a photocopy which has stretched the page affects both lengths alike.",
					"On a logarithmic axis, the ruler fraction applies to the exponent. A point 0.4 of the way from 100 to 1000 reads as 10^(2 + 0.4) = 251.2. Treating that axis as linear would give 460. The [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) covers data plotted this way.",
				],
			},
			{
				heading: "When a straight line is not enough",
				body: [
					"Straight-line interpolation works best when the two points are close together. If x spans several orders of magnitude, use [logarithmic interpolation](/logarithmic-interpolation-calculator/). If the value depends on two inputs, as in a superheated [steam table](/steam-table-interpolation-calculator/), use [bilinear (double) interpolation](/bilinear-interpolation-calculator/). If your target is beyond the data, you are [extrapolating](/interpolation-vs-extrapolation/), and the result deserves more caution. The [linear extrapolation calculator](/extrapolation-calculator/) has a worked example. For a spreadsheet version, see [interpolation in Excel](/interpolation-in-excel/).",
				],
			},
		],
		faqs: [
			{
				q: "What is the easiest way to interpolate?",
				a: "Work out what fraction of the way your target sits between the two known x values, then move that same fraction of the way between the two y values. For example, a target halfway between the x values gives the average of the y values.",
			},
			{
				q: "Which two points should I use?",
				a: "Use the pair immediately on either side of your target. The closer together they are, the less room the data has to curve away from a straight line, so the estimate is usually better.",
			},
			{
				q: "How can I check an interpolated answer?",
				a: "A true interpolation always lands between the two known y values. If your answer falls outside them, check the signs and that each y value is paired with the correct x value. You can also enter the numbers into the calculator on this page.",
			},
			{
				q: "Should I round the fraction before multiplying?",
				a: "Keep it as a fraction or to several decimal places. With a target of 37 between rows at 30 and 42, the fraction is 7/12. If the y values are 120 and 480, the exact answer is 120 + (7/12) × 360 = 330. Rounding the fraction to 0.58 gives 328.8, and rounding it to 0.6 gives 336, because the gap of 360 multiplies whatever you rounded off.",
			},
			{
				q: "Can I interpolate using more than two points?",
				a: "Straight-line interpolation uses only the two points either side of the target, so extra rows don't change its answer. If you have a third evenly spaced row, you can use it to correct for curvature, which the accuracy guide on this site works through with a three-row example.",
			},
		],
		related: ["linear-interpolation-calculator", "interpolation-formula", "interpolation-in-excel", "interpolation-vs-extrapolation"],
		updated: "2026-12-21",
	},
	{
		slug: "interpolation-in-excel",
		nav: "Interpolation in Excel",
		blurb: "Formulas to copy for two points, whole tables, log data and 2D tables.",
		title: "Interpolation in Excel: Linear Formulas for Any Table",
		description:
			"How to interpolate in Excel: a two-point formula, FORECAST.LINEAR, and a lookup formula for whole tables, with logarithmic and double versions to copy.",
		h1: "How to Interpolate in Excel",
		intro:
			"Excel has no INTERPOLATE function, but a short formula does the same job. This page gives formulas to copy for two points, for a whole table, and for logarithmic and double interpolation. The calculator below is preloaded with the same numbers as the first examples, so you can use it to check your spreadsheet.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "20", "lin-y1": "998.21", "lin-x2": "30", "lin-y2": "995.65", "lin-x": "25" },
		},
		presetNote: "Preloaded: density of water at 25 °C from the 20 °C and 30 °C rows, the same lookup as the spreadsheet examples.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Interpolating between two points",
				body: [
					"Put the two known x values in `A2` and `A3`, their y values in `B2` and `B3`, and your target x in `E1`. This is the [linear interpolation formula](/interpolation-formula/) written with cell references, and it works in every version of Excel. With 20 and 30 in column A, 998.21 and 995.65 in column B, and 25 in `E1`, it returns 996.93.",
				],
				code: ["=B2+(E1-A2)*(B3-B2)/(A3-A2)"],
			},
			{
				heading: "Using FORECAST.LINEAR",
				body: [
					"`FORECAST.LINEAR` needs Excel 2016 or later. In older versions, use `FORECAST` with the same arguments. Give it only the two rows on either side of your target. If you pass a longer range, it fits a regression line through all of those points, which is a different calculation and generally will not pass through your table values.",
				],
				code: ["=FORECAST.LINEAR(E1,B2:B3,A2:A3)"],
			},
			{
				heading: "Interpolating anywhere in a table",
				body: [
					"To avoid picking the rows by hand, let `MATCH` find them. Using this table in `A2:B5` with the target in `E1`, the first formula below needs Excel 2021 or Microsoft 365. The second works from Excel 2016 onward.",
					"Column A must be sorted in ascending order, because `MATCH` with a match type of 1 relies on it. The target must be at or above the first x value and below the last one. A target outside that range returns an error, which is useful, since it stops you extrapolating by accident. If you do need a value past the last row, use the [extrapolation calculator](/extrapolation-calculator/).",
				],
				table: {
					headers: ["A: Temperature (°C)", "B: Density of water (kg/m³, approx.)"],
					rows: [
						["10", "999.70"],
						["20", "998.21"],
						["30", "995.65"],
						["40", "992.22"],
					],
				},
				code: [
					"=LET(i,MATCH(E1,A2:A5,1),x1,INDEX(A2:A5,i),x2,INDEX(A2:A5,i+1),y1,INDEX(B2:B5,i),y2,INDEX(B2:B5,i+1),y1+(E1-x1)*(y2-y1)/(x2-x1))",
					"=FORECAST.LINEAR(E1,INDEX(B2:B5,MATCH(E1,A2:A5,1)):INDEX(B2:B5,MATCH(E1,A2:A5,1)+1),INDEX(A2:A5,MATCH(E1,A2:A5,1)):INDEX(A2:A5,MATCH(E1,A2:A5,1)+1))",
				],
			},
			{
				heading: "Unsorted tables and exact matches",
				body: [
					"The `MATCH` formula above has two weak spots. Column A has to be in ascending order, and a target equal to the last x value returns `#REF!`, because the formula reaches for a row below the table. The version below avoids both. `FILTER` keeps the x values at or below the target and `MAX` takes the closest of them, while `MIN` does the same from above. `MATCH` with a match type of 0 then finds each row, and Microsoft documents that exact-match mode as working on values in any order.",
					"If the target equals a table value, both neighbours are that same row, so the `IF` returns its y directly instead of dividing by zero. A target outside the table leaves one `FILTER` with nothing to return, and the cell shows `#CALC!`. With the density table typed in the order 30, 10, 40, 20, a target of 25 still returns 996.93 and a target of 40 returns 992.22. If column A lists the same x twice, `MATCH` uses the first copy, so remove duplicates first. `FILTER` needs Excel 2021, Excel 2024, Microsoft 365 or Excel for the web.",
				],
				code: [
					"=LET(t,E1,xs,A2:A5,ys,B2:B5,x1,MAX(FILTER(xs,xs<=t)),x2,MIN(FILTER(xs,xs>=t)),y1,INDEX(ys,MATCH(x1,xs,0)),y2,INDEX(ys,MATCH(x2,xs,0)),IF(x1=x2,y1,y1+(t-x1)*(y2-y1)/(x2-x1)))",
				],
			},
			{
				heading: "Filling blank cells in a column",
				body: [
					"A data logger that skips readings leaves gaps in column B. The formula below fills each gap from the nearest recorded values above and below it, measured with the x values in column A, so uneven spacing is handled. Enter it in `C2` and fill down to `C7`. Rows that already have a reading copy it across unchanged. The readings in this table are illustrative.",
					"The gap at 2 hours sits two thirds of the way from 0 to 3, so it gets 4.20 + (2/3) × 0.42 = 4.48. The gaps at 5 and 6 hours both draw on the readings at 3 and 9 hours, because the formula skips other blanks when it looks for neighbours. A blank in the first or last row has no reading on one side, so it shows `#CALC!` instead of an invented value.",
				],
				table: {
					headers: ["A: Hours since start", "B: Gauge reading (m)", "C: Filled"],
					rows: [
						["0", "4.20", "4.20"],
						["2", "(blank)", "4.48"],
						["3", "4.62", "4.62"],
						["5", "(blank)", "4.86"],
						["6", "(blank)", "4.98"],
						["9", "5.34", "5.34"],
					],
				},
				code: [
					"=IF(B2<>\"\",B2,LET(t,A2,xs,FILTER(A$2:A$7,B$2:B$7<>\"\"),ys,FILTER(B$2:B$7,B$2:B$7<>\"\"),x1,MAX(FILTER(xs,xs<t)),x2,MIN(FILTER(xs,xs>t)),y1,INDEX(ys,MATCH(x1,xs,0)),y2,INDEX(ys,MATCH(x2,xs,0)),y1+(t-x1)*(y2-y1)/(x2-x1)))",
				],
			},
			{
				heading: "Logarithmic interpolation in Excel",
				body: [
					"For data that is straight on a logarithmic x-axis, take the natural log of each x value. With 10 and 1000 in column A, 2 and 5 in column B, and 100 in `E1`, this returns 3.5. All x values must be greater than zero. The [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) explains when to use this method.",
				],
				code: ["=B2+(LN(E1)-LN(A2))*(B3-B2)/(LN(A3)-LN(A2))"],
			},
			{
				heading: "Double interpolation in Excel",
				body: [
					"Lay out the table with the two x values across the top in `B1` and `C1`, the two y values down the side in `A2` and `A3`, and the four table values in `B2:C3`. Put the target x in `E1` and the target y in `E2`. With 100 and 200 across the top, 10 and 20 down the side, values of 3, 5, 7 and 11, and targets of 150 and 12, this returns 5, matching the example on the [bilinear interpolation calculator](/bilinear-interpolation-calculator/) page.",
				],
				code: ["=(B2*(C1-E1)*(A3-E2)+C2*(E1-B1)*(A3-E2)+B3*(C1-E1)*(E2-A2)+C3*(E1-B1)*(E2-A2))/((C1-B1)*(A3-A2))"],
			},
		],
		faqs: [
			{
				q: "Does Excel have an interpolation function?",
				a: "There is no function named INTERPOLATE. For linear interpolation, use the two-point formula on this page or give FORECAST.LINEAR just the two rows either side of your target.",
			},
			{
				q: "Why does FORECAST.LINEAR give a different answer from my table?",
				a: "If you pass it more than two rows, it fits one regression line through all of them instead of connecting the two nearest points. The line then generally misses your table values. Pass only the two rows around the target.",
			},
			{
				q: "Do these formulas work in Google Sheets?",
				a: "Yes. Google Sheets supports the same functions used here, including LET, MATCH, INDEX and FORECAST.LINEAR, so you can paste the formulas in and keep the same cell layout.",
			},
			{
				q: "Why does my interpolation formula return #N/A, #REF! or #CALC!?",
				a: "In the MATCH formula, #N/A means the target is below the first x value, and #REF! means it is at or above the last one, so the formula looked for a row past the end of the table. In the FILTER formulas, #CALC! means no row qualified, which happens when the target lies outside the table. An unsorted column A may produce no error at all with MATCH, just a wrong row, so sort it or use the FILTER version.",
			},
		],
		related: ["how-to-interpolate", "linear-interpolation-calculator", "bilinear-interpolation-calculator", "logarithmic-interpolation-calculator"],
		updated: "2026-12-21",
		sources: [
			NIST_WATER,
			{ label: "Microsoft Support: FORECAST and FORECAST.LINEAR functions", url: "https://support.microsoft.com/en-us/office/forecast-and-forecast-linear-functions-50ca49c9-7b40-4892-94e4-7ad38bbeda99" },
			{ label: "Microsoft Support: MATCH function", url: "https://support.microsoft.com/en-us/office/match-function-e8dffd45-c762-47d6-bf89-533f4a37673a" },
			{ label: "Microsoft Support: FILTER function", url: "https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759" },
		],
	},
	{
		slug: "interpolation-examples",
		nav: "Interpolation examples",
		blurb: "Eight worked problems with full solutions, from exam questions to statistics.",
		title: "Interpolation Examples: 8 Worked Problems With Solutions",
		description:
			"Eight worked interpolation examples with full solutions: tables, air density, grouped-data medians, yields, inverse, logarithmic and double interpolation.",
		h1: "Interpolation Examples With Solutions",
		intro:
			"These eight problems cover the situations where interpolation actually comes up: exam questions, reading reference tables, statistics, finance, tank calibration, logarithmic data and two-input tables. Each one shows the full working so you can follow it by hand. The calculator below is preloaded with Example 2, and you can type in the numbers from any other example to check it.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "0", "lin-y1": "1.225", "lin-x2": "1000", "lin-y2": "1.112", "lin-x": "600" },
		},
		presetNote: "Preloaded: Example 2, air density at 600 m from the standard-atmosphere values at sea level and 1000 m.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "Example 1: a textbook question",
				body: [
					"Question: a function has f(2) = 7 and f(5) = 16. Estimate f(3) by linear interpolation.",
					"The slope between the two points is (16 − 7) / (5 − 2) = 3. The target is 1 unit past x = 2, so f(3) ≈ 7 + 1 × 3 = 10. A quick sanity check: 3 is a third of the way from 2 to 5, and 10 is a third of the way from 7 to 16. The [linear interpolation calculator](/linear-interpolation-calculator/) shows the same working for any two points.",
				],
			},
			{
				heading: "Example 2: air density at altitude",
				body: [
					"The International Standard Atmosphere gives an air density of 1.225 kg/m³ at sea level and about 1.112 kg/m³ at 1000 m. A drone or small aircraft calculation needs the density at 600 m.",
					"The target is 600 / 1000 = 0.6 of the way up. The change across the gap is 1.112 − 1.225 = −0.113, and 0.6 × (−0.113) = −0.0678, so the density is about 1.225 − 0.0678 = 1.157 kg/m³. The standard-atmosphere formula gives 1.156 kg/m³ at 600 m, so a straight line across a 1000 m gap is already within 0.1%.",
				],
			},
			{
				heading: "Example 3: the median of grouped data",
				body: [
					"Statistics courses use interpolation to estimate a median when only class counts are known. Suppose 50 students' marks are grouped in classes 10 wide, 18 students scored below 30, and 12 students scored from 30 to 40. The 25th student, the median, falls in the 30–40 class.",
					"The median is 25 − 18 = 7 students into a class of 12, so it sits 7/12 of the way through that class: 30 + (7 / 12) × 10 = 35.83. This is the textbook formula L + ((n/2 − CF) / f) × w, and it is ordinary linear interpolation on the cumulative count. It assumes marks are spread evenly within the class. For quartiles and other percentiles, see [interpolating grouped data](/blog/linear-interpolation-median-quartiles/).",
				],
				code: ["median ≈ L + ((n/2 − CF) / f) × w = 30 + ((25 − 18) / 12) × 10 = 35.83"],
			},
			{
				heading: "Example 4: a missing year between two counts",
				body: [
					"An illustrative town counted 48,200 residents in 2010 and 53,900 in 2020. A planner wants an estimate for 2016.",
					"2016 is 0.6 of the way through the decade. The change was 53,900 − 48,200 = 5,700, and 0.6 × 5,700 = 3,420, so the estimate is 48,200 + 3,420 = 51,620. Linear interpolation assumes the same number of new residents each year. If growth is better described as a steady percentage, interpolating the logarithm of the population is the more faithful choice, and gives a slightly lower figure.",
				],
			},
			{
				heading: "Example 5: a yield between two maturities",
				body: [
					"Bond desks fill gaps in a yield curve the same way. With an illustrative 2-year yield of 4.10% and a 5-year yield of 4.40%, a 3-year bond sits one third of the way along. The yield gap is 0.30 percentage points, a third of it is 0.10, so the estimate is 4.20%.",
					"Real curve-building often uses smoother methods, but straight-line interpolation between neighbouring maturities is a common first estimate and is easy to audit.",
				],
			},
			{
				heading: "Example 6: working backwards to find x",
				body: [
					"A tank's calibration chart lists 512 L at a dipstick depth of 40 cm and 655 L at 50 cm. At what depth does the tank hold 600 L? Here y is known and x is wanted, so the formula is turned around.",
					"The target volume is (600 − 512) / (655 − 512) = 88 / 143 = 0.615 of the way between the two rows. The depth is therefore 40 + 0.615 × 10 = 46.2 cm. The [inverse interpolation calculator](/inverse-interpolation-calculator/) explains this rearrangement in more detail.",
				],
			},
			{
				heading: "Example 7: data on a logarithmic scale",
				body: [
					"A speaker's response is −3 dB at 100 Hz and −1 dB at 1000 Hz. What is it at 300 Hz? Frequency response is plotted on a logarithmic axis, and a straight line on that axis is the right assumption.",
					"On a log axis, 300 Hz is ln(300/100) / ln(1000/100) = 1.0986 / 2.3026 = 0.477 of the way along, so the response is −3 + 0.477 × 2 = −2.05 dB. Plain linear interpolation would place 300 Hz only 200 / 900 = 0.222 of the way along and give −2.56 dB, half a decibel away. The [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) does this automatically.",
				],
			},
			{
				heading: "Example 8: a two-input table",
				body: [
					"An illustrative engine table gives fuel use in litres per hour at two speeds and two loads. The operating point of 1400 rpm and 25% load falls inside the cell, so two interpolations are needed.",
					"Speed is (1400 − 1000) / 1000 = 0.4 of the way across and load is (25 − 20) / 20 = 0.25 of the way down. At 20% load: 12 + 0.4 × (18 − 12) = 14.4. At 40% load: 20 + 0.4 × (30 − 20) = 24. Between those: 14.4 + 0.25 × (24 − 14.4) = 16.8 L/h. Enter the four corners in the Double (bilinear) tab to check it, or read the [bilinear interpolation guide](/bilinear-interpolation-calculator/).",
				],
				table: {
					headers: ["Load \\ Speed", "1000 rpm", "2000 rpm"],
					rows: [
						["20% load", "12 L/h", "18 L/h"],
						["40% load", "20 L/h", "30 L/h"],
					],
				},
			},
			{
				heading: "Mistakes these examples avoid",
				body: [
					"Most wrong answers come from three slips. The first is pairing a y value with the wrong x, which usually puts the answer outside the two y values; a true interpolation always lands between them. The second is dropping a minus sign when the values fall, as in Example 2. The third is using a straight line on data that is not straight, as Example 7 shows. If you are unsure whether your data is straight enough, the [accuracy guide](/linear-interpolation-error/) shows how to estimate the error.",
				],
			},
		],
		faqs: [
			{
				q: "What is a simple example of interpolation?",
				a: "If a table lists 7 at x = 2 and 16 at x = 5, interpolation estimates the value at x = 3 as 10, because 3 is a third of the way from 2 to 5 and 10 is a third of the way from 7 to 16.",
			},
			{
				q: "Where is interpolation used in real life?",
				a: "It is used to read reference tables in engineering and science, estimate medians and percentiles from grouped data, fill gaps in time series, build yield curves in finance, convert calibration charts and resize images.",
			},
			{
				q: "How do I check an interpolation answer?",
				a: "Confirm the answer lies between the two known y values and that it sits the same fraction of the way between them as the target sits between the two x values. You can also enter the numbers into the calculator on this page.",
			},
		],
		related: ["how-to-interpolate", "linear-interpolation-calculator", "inverse-interpolation-calculator", "bilinear-interpolation-calculator", "linear-interpolation-error"],
		updated: "2026-12-13",
		sources: [
			{ label: "ISO 2533:1975, Standard Atmosphere (air density values in Example 2)" },
		],
	},
	{
		slug: "linear-interpolation-python",
		nav: "Linear interpolation in Python",
		blurb: "numpy.interp, SciPy and pandas, with code you can run and the pitfalls.",
		title: "Linear Interpolation in Python: NumPy, SciPy & pandas",
		description:
			"How to do linear interpolation in Python with numpy.interp, SciPy and pandas, plus a plain-Python version, log and 2D interpolation, and common pitfalls.",
		h1: "Linear Interpolation in Python",
		intro:
			"For most jobs, linear interpolation in Python is one call to numpy.interp. This guide shows that call on a real table, then covers the cases where it quietly does something you might not expect: targets outside the data, unsorted inputs, logarithmic data, two-input tables and gaps in a pandas series. Every snippet was run and its output is shown. The calculator below uses the same table, so you can compare its answer with your code.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "20", "lin-y1": "998.21", "lin-x2": "30", "lin-y2": "995.65", "lin-x": "25" },
		},
		presetNote: "Preloaded: density of water at 25 °C from the 20 °C and 30 °C rows, the same lookup as the first snippet.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "numpy.interp: the one-line answer",
				body: [
					"`np.interp(x, xp, fp)` takes the target, the known x values and the known y values. It finds the two points either side of each target and applies the [linear interpolation formula](/interpolation-formula/). Here it reads a density-of-water table at 25 °C.",
					"The result prints as 996.9300000000001 rather than 996.93. That is ordinary floating-point rounding, not an error, so round for display with `round(value, 2)`.",
				],
				code: [
					"import numpy as np\n\ntemps = [10, 20, 30, 40]                      # °C\ndensity = [999.70, 998.21, 995.65, 992.22]     # kg/m³\n\nprint(np.interp(25, temps, density))\n# 996.9300000000001",
				],
			},
			{
				heading: "Many targets at once",
				body: [
					"Pass an array of targets and you get an array back, which is far faster than looping in Python when you have thousands of values.",
				],
				code: ["print(np.interp([15, 25, 35], temps, density))\n# [998.955 996.93  993.935]"],
			},
			{
				heading: "Pitfall 1: targets outside the data are clamped",
				body: [
					"`np.interp` does not extrapolate. A target below the first x returns the first y, and a target above the last x returns the last y, with no warning. That is safe for a lookup table but can hide a bug. Pass `left` and `right` to get `nan` instead, so out-of-range targets are obvious.",
				],
				code: [
					"print(np.interp([5, 45], temps, density))\n# [999.7  992.22]\n\nprint(np.interp([5, 45], temps, density, left=np.nan, right=np.nan))\n# [nan nan]",
				],
			},
			{
				heading: "Pitfall 2: xp must be increasing",
				body: [
					"`np.interp` assumes the known x values are sorted in increasing order and does not check. With a descending table, such as pressure falling with altitude, the results are silently wrong. Sort both lists together first, for example with `order = np.argsort(xp)` and then `xp[order]` and `fp[order]`.",
				],
			},
			{
				heading: "When you do want extrapolation: SciPy",
				body: [
					"`scipy.interpolate.make_interp_spline` with `k=1` builds the same piecewise straight line, but it continues the end segments past the data. Older code often uses `interp1d(..., fill_value=\"extrapolate\")` for this. SciPy now documents `interp1d` as legacy, so prefer the spline function in new code. Read [interpolation vs extrapolation](/interpolation-vs-extrapolation/) before trusting a value far outside the table.",
				],
				code: [
					"from scipy.interpolate import make_interp_spline\n\nline = make_interp_spline(temps, density, k=1)\nprint(line(25), line(45))\n# 996.9300000000001 990.5050000000001",
				],
			},
			{
				heading: "Without any libraries",
				body: [
					"If you cannot add NumPy, the standard library's `bisect` finds the right pair of rows. This version raises an error outside the table instead of guessing.",
				],
				code: [
					"from bisect import bisect_right\n\ndef interpolate(x, xs, ys):\n    i = bisect_right(xs, x) - 1\n    if i < 0 or i >= len(xs) - 1:\n        raise ValueError(\"x is outside the table\")\n    x1, x2, y1, y2 = xs[i], xs[i + 1], ys[i], ys[i + 1]\n    return y1 + (x - x1) * (y2 - y1) / (x2 - x1)\n\nprint(round(interpolate(25, temps, density), 2))\n# 996.93",
				],
			},
			{
				heading: "Logarithmic data",
				body: [
					"For data that is straight on a log x-axis, interpolate in log space by passing the logarithms of the x values. This reproduces the speaker-response example from the [worked examples](/interpolation-examples/) page. All x values must be positive.",
				],
				code: [
					"print(np.interp(np.log(300), np.log([100, 1000]), [-3, -1]))\n# -2.0457574905606752",
				],
			},
			{
				heading: "Two-input tables",
				body: [
					"For [bilinear interpolation](/bilinear-interpolation-calculator/), `RegularGridInterpolator` takes the grid axes and a 2D array of values, where `values[i][j]` is the value at the i-th x and the j-th y. This is the same table as the double-interpolation example in [interpolation in Excel](/interpolation-in-excel/).",
				],
				code: [
					"from scipy.interpolate import RegularGridInterpolator\n\nx = [100, 200]\ny = [10, 20]\nvalues = [[3, 7],    # x = 100: y = 10, y = 20\n          [5, 11]]   # x = 200: y = 10, y = 20\n\ngrid = RegularGridInterpolator((x, y), values)\nprint(grid([[150, 12]]))\n# [5.]",
				],
			},
			{
				heading: "Filling gaps in pandas",
				body: [
					"`Series.interpolate()` fills missing values, but by default it treats the rows as equally spaced and ignores the index. When the index holds real positions, such as unevenly spaced times, use `method=\"index\"`. In this series the gap is at position 1 of a 0-to-4 span, so the correct value is 13, not 16.",
				],
				code: [
					"import pandas as pd\n\ns = pd.Series([10.0, None, 22.0], index=[0, 1, 4])\nprint(s.interpolate().tolist())\n# [10.0, 16.0, 22.0]\nprint(s.interpolate(method=\"index\").tolist())\n# [10.0, 13.0, 22.0]",
				],
			},
		],
		faqs: [
			{
				q: "What is the fastest way to interpolate in Python?",
				a: "For one-dimensional linear interpolation, numpy.interp is the simplest and is fast, especially when you pass all your targets as one array instead of looping.",
			},
			{
				q: "Why does numpy.interp return the end value for targets outside my data?",
				a: "That is its documented behaviour: it clamps to the first or last y value. Pass left=np.nan and right=np.nan to flag out-of-range targets, or use scipy.interpolate.make_interp_spline with k=1 if you want the line extended.",
			},
			{
				q: "Is scipy.interpolate.interp1d deprecated?",
				a: "SciPy documents interp1d as legacy, which means it still works but is not recommended for new code. Use numpy.interp for simple linear interpolation and make_interp_spline for extrapolation or higher-order splines.",
			},
		],
		related: ["interpolation-in-excel", "linear-interpolation-calculator", "bilinear-interpolation-calculator", "interpolation-examples"],
		updated: "2026-11-23",
		sources: [
			{ label: "NumPy documentation: numpy.interp", url: "https://numpy.org/doc/stable/reference/generated/numpy.interp.html" },
			{ label: "SciPy documentation: make_interp_spline", url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.make_interp_spline.html" },
			{ label: "SciPy documentation: RegularGridInterpolator", url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.RegularGridInterpolator.html" },
			{ label: "pandas documentation: Series.interpolate", url: "https://pandas.pydata.org/docs/reference/api/pandas.Series.interpolate.html" },
			NIST_WATER,
		],
	},
	{
		slug: "linear-interpolation-error",
		nav: "Linear interpolation accuracy",
		blurb: "How far off a straight-line estimate can be, and how to tell before you trust it.",
		title: "How Accurate Is Linear Interpolation? Error Bound & Checks",
		description:
			"How accurate linear interpolation is: the error bound h²/8 × max|f″|, which way the error leans, why halving the gap helps, and a three-point check.",
		h1: "How Accurate Is Linear Interpolation?",
		intro:
			"Linear interpolation is exact only when the data really is a straight line between the two points. Everywhere else it is off by an amount that depends on two things: how far apart the points are and how sharply the data curves. This page shows how to estimate that error, which direction it leans, and how to correct for it with a third table row. The calculator below is preloaded with the square-root example used throughout.",
		preset: {
			mode: "linear",
			values: { "lin-x1": "4", "lin-y1": "2", "lin-x2": "9", "lin-y2": "3", "lin-x": "6" },
		},
		presetNote: "Preloaded: √6 estimated from √4 = 2 and √9 = 3. The true value is 2.4495.",
		reserve: "min-h-[29.5rem] sm:min-h-[26rem]",
		sections: [
			{
				heading: "A first look: estimating √6",
				body: [
					"Square roots of perfect squares are easy, so take √4 = 2 and √9 = 3 and interpolate at 6. The target is 2/5 of the way along, so the estimate is 2 + 0.4 × 1 = 2.4. The true value is 2.4495, so the straight line is low by about 0.05, an error of 2%.",
					"The error has a cause you can see on a graph. √x bends downward, so the straight chord between two points on it lies below the curve, and every interpolated value in between comes out too low.",
				],
			},
			{
				heading: "The error bound",
				body: [
					"For a smooth function f, the error of linear interpolation between x₁ and x₂ = x₁ + h is never larger than h²/8 times the largest size of the second derivative f″ on that interval. The second derivative measures how sharply the data curves, and the h² term means the gap between the points matters a great deal.",
					"For √x on [4, 9], f″(x) = −1 / (4x^(3/2)), whose size is largest at x = 4, where it is 1/32. With h = 5 the bound is 25/8 × 1/32 ≈ 0.098. The actual error at 6 was 0.049, comfortably inside it. The bound is a worst case. It is most useful for deciding in advance whether a table is fine enough for the accuracy you need.",
				],
				code: ["|error| ≤ (h² / 8) × max |f″(x)|   where h = x₂ − x₁"],
			},
			{
				heading: "Halving the gap cuts the error by about four",
				body: [
					"Because the error grows with h², points twice as close give roughly a quarter of the error. The table below interpolates √x at the midpoint of intervals that start at 4 and shrink. Each halving cuts the error by a factor of three to four, approaching four as the interval gets smaller and the curvature across it more even.",
					"In practice this is the strongest reason to use the closest rows in a table. A table with twice as many rows typically makes straight-line lookups about four times more accurate.",
				],
				table: {
					headers: ["Interval", "Midpoint", "Linear estimate", "True √x", "Error"],
					rows: [
						["[4, 8]", "6", "2.414214", "2.449490", "0.035276"],
						["[4, 6]", "5", "2.224745", "2.236068", "0.011323"],
						["[4, 5]", "4.5", "2.118034", "2.121320", "0.003286"],
					],
				},
			},
			{
				heading: "Which way the error leans",
				body: [
					"If the data bends downward between your points (concave, f″ < 0), interpolation underestimates. If it bends upward (convex, f″ > 0), interpolation overestimates. The worked examples elsewhere on this site show both. Water density between 20 °C and 30 °C bends downward, so the [linear interpolation calculator](/linear-interpolation-calculator/) example gives 996.93 kg/m³ against a table value of 997.05. Saturation pressure of steam bends upward, so the [steam table](/steam-table-interpolation-calculator/) example overshoots, at 122.40 kPa against 120.90 kPa.",
					"Knowing the direction is useful even without numbers. If you need a conservative value, such as a minimum strength or a maximum pressure, you can tell whether the interpolated figure errs on the safe side.",
				],
			},
			{
				heading: "Checking with a third row",
				body: [
					"When you have three evenly spaced rows, the second difference tells you how much the data curves and gives a correction. Take water density at 20, 30 and 40 °C: 998.21, 995.65 and 992.22 kg/m³. The first differences are −2.56 and −3.43, so the second difference is −3.43 − (−2.56) = −0.87.",
					"Newton's forward-difference formula adds t(t − 1)/2 times the second difference to the straight-line result, where t is the fraction of the way along. At 25 °C, t = 0.5, so the correction is 0.5 × (−0.5) / 2 × (−0.87) = +0.11. The corrected value is 996.93 + 0.11 = 997.04 kg/m³, against a table value of 997.05. One extra row removed almost all of the error.",
				],
				code: ["y ≈ y₀ + t × Δy₀ + t(t − 1)/2 × Δ²y₀   where t = (x − x₀) / h"],
			},
			{
				heading: "When to switch methods",
				body: [
					"If the error estimate is too large for your purpose, there are three fixes, in order of preference. First, use rows closer to the target if the table has them. Second, if the data spans several orders of magnitude, use [logarithmic interpolation](/logarithmic-interpolation-calculator/), which turns many curves into straight lines. Third, add a curvature correction from a third point as shown above. If the target is outside your data, no error bound applies at all, and the [extrapolation](/interpolation-vs-extrapolation/) caveats take over.",
				],
			},
		],
		faqs: [
			{
				q: "Is linear interpolation accurate?",
				a: "It is exact for data that is a straight line between the two points and usually very good when the points are close together. The error grows with the square of the gap and with how sharply the data curves.",
			},
			{
				q: "Does linear interpolation overestimate or underestimate?",
				a: "It underestimates when the data bends downward between the points and overestimates when it bends upward. For data that is a straight line, it is exact.",
			},
			{
				q: "How do I reduce interpolation error?",
				a: "Use the closest pair of points around the target, switch to logarithmic interpolation for data spanning orders of magnitude, or add a curvature correction using a third data point.",
			},
		],
		related: ["linear-interpolation-calculator", "interpolation-formula", "interpolation-vs-extrapolation", "interpolation-examples"],
		updated: "2026-11-23",
		sources: [
			{ label: "R. L. Burden, J. D. Faires and A. M. Burden, Numerical Analysis, 10th ed., Cengage (interpolation error and Newton difference formulas)" },
			NIST_WATER,
		],
	},
];

export function getLandingPage(slug: string): LandingPage | undefined {
	return landingPages.find((p) => p.slug === slug);
}
