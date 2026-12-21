## How to use this calculator

1. Pick the tab that matches your table. Linear is right for most lookups. The next section covers the other cases.
2. Find the two rows on either side of the value you need. Type the first row into x₁ and y₁ and the second into x₂ and y₂.
3. Enter your target x. The answer and the working update as you type, so there is no button to press.
4. Look at the badge next to the answer. "Interpolated" means your target sits between the two rows. "Extrapolated" means it falls outside them, and you should trust the number less.

Here is one to try. A pump chart lists a head of 42.0 m at a flow of 15 L/s and 36.5 m at 20 L/s, and you need the head at 18 L/s. Enter 15, 42, 20, 36.5 and a target of 18. The slope is (36.5 − 42.0) / (20 − 15) = −1.1 m per L/s, and 3 L/s past the first row gives 42.0 − 3.3 = 38.7 m. The slope is negative because head drops as flow rises. The formula handles that for you, provided each y stays with its own x.

## Which tab fits your table

Look at how the numbers move from one row to the next, then match them to a line in this table. If the idea is new to you, [what is interpolation](/blog/what-is-interpolation/) compares six methods on one set of data.

| What your table looks like | What to use | Typical case |
| --- | --- | --- |
| One input, and y changes by similar steps | Linear tab | Liquid density, pump charts, calibration sheets |
| One input, and x runs 1, 10, 100, 1,000 | Logarithmic tab | Frequency response, sound intensity |
| One input, and y multiplies while x goes up evenly | Linear tab on ln(y), then convert back | Vapour pressure, compound growth |
| Two inputs, with rows and columns | Double (bilinear) tab | Superheated steam, duct and wind tables |
| You know y and want x | Linear tab with x and y swapped | Dipstick depth from volume, a rate that gives zero NPV |

The third line catches people out. To spot it, compare differences with ratios. Water's saturation pressure is 2.34 kPa at 20 °C, 4.25 kPa at 30 °C and 7.38 kPa at 40 °C. The steps are 1.91 and 3.14, which are far apart. The ratios are 1.82 and 1.74, which are close. When the ratios are the steadier pair, y is behaving like an exponential, and a straight line through ln(y) will follow it better than a straight line through y.

## How far off can the answer be?

Interpolation error depends mostly on how far apart your two rows are. To put numbers on that, I estimated the saturation pressure of water at 25 °C from four pairs of rows, each one wider than the last. The true value from the [IAPWS-IF97 equation](https://www.iapws.org/relguide/IF97-Rev.html) is 3.170 kPa.

| Rows used | Straight line | Error | Line through ln(y) | Error |
| --- | --- | --- | --- | --- |
| 20 °C and 30 °C | 3.293 kPa | +3.9% | 3.152 kPa | −0.6% |
| 15 °C and 35 °C | 3.667 kPa | +15.7% | 3.099 kPa | −2.2% |
| 10 °C and 40 °C | 4.306 kPa | +35.9% | 3.012 kPa | −5.0% |
| 5 °C and 45 °C | 5.233 kPa | +65.1% | 2.893 kPa | −8.7% |

Doubling the gap from 10 to 20 degrees makes the straight-line error four times as large. Taking logs first cuts the error by a factor of six or more on every row. It still can't rescue a wide gap: a plain straight line between 20 °C and 30 °C beats the log version between 5 °C and 45 °C. Use the closest rows your table has, then think about the method.

To reproduce the first log result, enter x₁ = 20, y₁ = ln 2.3392 = 0.8498, x₂ = 30, y₂ = ln 4.2467 = 1.4461 and x = 25 in the Linear tab. You get 1.14795, and e raised to that power is 3.152. The guide to [linear interpolation error](/linear-interpolation-error/) shows how to put a limit on the error when you don't know the true value.

## Check the answer before you use it

These checks take less than a minute and find most typing mistakes.

- Is it between the two y values? An interpolated answer always is. If yours falls outside them, you mistyped an entry or your target isn't between the two rows.
- Is it the right fraction of the way? In the pump example, 18 is 60% of the way from 15 to 20, so the answer should be 60% of the way from 42.0 down to 36.5, and 38.7 is. Swap the two heads by accident and you get 39.8, which passes the first check and fails this one.
- Do the units match? Both x values need the same unit, and so do both y values. A table that changes from kPa to MPa partway down will give you a tidy, wrong answer.
- Did you round too early? Keep every digit of the slope and round once, at the end. Give the result no more significant figures than the table has, since interpolation can't add precision that the table never had.

## Where you'll run into interpolation

In thermodynamics you use it on [steam tables](/steam-table-interpolation-calculator/), because no printed table lists every temperature and pressure. In a statistics class it gives you the [median and quartiles of grouped data](/blog/linear-interpolation-median-quartiles/), where the original values are gone and only the class counts remain. Finance courses use it to [estimate an IRR from two NPVs](/blog/irr-linear-interpolation-formula/) without a spreadsheet.

If you have a long table and several values to look up, paste it into the [table interpolation calculator](/table-interpolation-calculator/), which finds the right pair of rows for each value. For hundreds of lookups inside a spreadsheet or a script, the guides to [interpolation in Excel](/interpolation-in-excel/) and [linear interpolation in Python](/linear-interpolation-python/) have formulas and code you can copy and run over a whole column.

## What this calculator doesn't do

It works on two known points at a time, or four in the Double tab. It won't draw a smooth curve through a longer list of points. That needs a spline or a polynomial, and you would reach for one when the curve's shape between points matters, as in a camera path or a lens profile.

It also won't average out noise. If your readings scatter around a trend, a line through any two of them carries the error in both. Fit a line to all of the readings with regression, then read your value from that line. Interpolation is the better choice when you trust the known points and only the gap between them is missing.

The Double tab expects a rectangular grid, with two x values, two y values and an entry at each corner. Readings taken at scattered positions, such as soil samples across a field, need a method built for scattered data.
