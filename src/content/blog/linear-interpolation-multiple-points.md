---
title: "Linear Interpolation With 3 or More Points: Which Method?"
description: "Got 3, 4 or more data points? Compare piecewise linear with a Lagrange curve on real NIST data, see where each one fails, and pick the right one."
published: 2026-12-21
sources:
  - label: "NIST Chemistry WebBook, SRD 69: Thermophysical properties of water at 0.101325 MPa (IAPWS-95 formulation)"
    url: "https://webbook.nist.gov/chemistry/fluid/"
  - label: "W. Wagner and A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, J. Phys. Chem. Ref. Data 31, 387 (2002)"
    url: "https://doi.org/10.1063/1.1461829"
  - label: "C. Runge, Über empirische Funktionen und die Interpolation zwischen äquidistanten Ordinaten, Zeitschrift für Mathematik und Physik 46, 224 to 243 (1901)"
---

When you have three or more known points, linear interpolation still uses only two of them: the pair that sits on either side of your x. You draw a straight line between those two and read y off it. That is called piecewise linear interpolation, and it is what the calculator on this site does.

The other option is to fit one smooth curve through all the points at once. With three points that curve is a parabola, usually written as a Lagrange polynomial. It can be more accurate inside the data. It can also be badly wrong, and the ways it goes wrong are worth knowing before you choose.

## The data

The speed of sound in liquid water at atmospheric pressure (0.101325 MPa), from the NIST Chemistry WebBook. The values come from the IAPWS-95 equation of state, the international standard for water properties.

| Temperature (°C) | Speed of sound (m/s) |
| --- | --- |
| 20 | 1482.3 |
| 30 | 1509.2 |
| 40 | 1528.9 |
| 50 | 1542.6 |
| 60 | 1551.0 |
| 75 | 1555.1 |
| 90 | 1550.5 |

The speed rises with temperature, levels off and peaks near 75 °C, then falls. That bend makes it a good test. Suppose your table only has the 20, 40 and 60 °C rows and you need the value at 50 °C. NIST's full table says 1542.6 m/s, so you can check both answers.

## Method 1: the two neighbours

50 °C sits between 40 and 60, so those are the two rows you use. Ignore the 20 °C row.

1. The gap in x is 60 − 40 = 20, and 50 is 10 of the way in, a fraction of 0.5.
2. The gap in y is 1551.0 − 1528.9 = 22.1 m/s.
3. y = 1528.9 + 0.5 × 22.1 = 1539.95 m/s.

The true value is 1542.6, so the straight line comes out 2.65 m/s low. The curve bends downward here, and a chord across a downward bend always lies under it. The [guide to linear interpolation accuracy](/linear-interpolation-error/) explains how to predict the size and direction of that error before you look up the answer.

## Method 2: one curve through all three points

The Lagrange form builds the parabola directly from your three points (x₀, y₀), (x₁, y₁) and (x₂, y₂):

```
y = y₀ × L₀ + y₁ × L₁ + y₂ × L₂

L₀ = (x − x₁)(x − x₂) / ((x₀ − x₁)(x₀ − x₂))
L₁ = (x − x₀)(x − x₂) / ((x₁ − x₀)(x₁ − x₂))
L₂ = (x − x₀)(x − x₁) / ((x₂ − x₀)(x₂ − x₁))
```

Each L is a weight. At x₀, L₀ equals 1 and the other two equal 0, so the curve passes through every point exactly. The three weights always add up to 1.

With x₀ = 20, x₁ = 40, x₂ = 60 and x = 50:

| Weight | Calculation | Value | × y |
| --- | --- | --- | --- |
| L₀ | (10)(−10) / ((−20)(−40)) | −0.125 | −185.29 |
| L₁ | (30)(−10) / ((20)(−20)) | 0.750 | 1146.68 |
| L₂ | (30)(10) / ((40)(20)) | 0.375 | 581.63 |
| Sum | | 1.000 | 1543.01 |

The parabola gives 1543.01 m/s, only 0.41 m/s high. Notice the negative weight on the 20 °C row. A far-away point pulling the estimate in the opposite direction is normal for a polynomial, and it is part of why the curve can swing when the data misbehaves.

The same three rows give these results at 30 °C, where NIST lists 1509.2 m/s:

| Target | True value | Two neighbours | Error | Parabola | Error |
| --- | --- | --- | --- | --- | --- |
| 30 °C | 1509.2 | 1505.60 | −3.60 | 1508.66 | −0.54 |
| 50 °C | 1542.6 | 1539.95 | −2.65 | 1543.01 | +0.41 |

Inside the data, on a smooth curve, the parabola wins by a factor of six or seven. If your table has rows close to the target, though, use them first. The 45 and 55 °C rows bracket 50 °C at half the distance, and a straight line between them gives 1541.90 m/s, already within 0.7 m/s.

## When the curve goes wrong

### Beyond the last row

Ask the same parabola for temperatures past 60 °C and it fails. It peaks at 68.0 °C and then drops fast, while the real speed keeps rising until about 75 °C.

| Target | True value | Parabola (20, 40, 60) | Error | Line (40, 60) extended | Error |
| --- | --- | --- | --- | --- | --- |
| 80 °C | 1554.4 | 1548.60 | −5.80 | 1573.10 | +18.70 |
| 95 °C | 1547.2 | 1530.72 | −16.48 | 1589.67 | +42.47 |

Both methods miss once you leave the data, in opposite directions. Three points carry no information about what happens past the last one, and any formula you pick only guesses. If you have to go past the end of a table, read [interpolation vs extrapolation](/interpolation-vs-extrapolation/) first.

### One bad row spreads everywhere

Take ten rows, 5 to 95 °C in steps of 10, and fit a single degree-9 polynomial through them. On clean data it works well: inside the range it stays within 0.17 m/s of NIST. Now add a 1.0 m/s mistake to the 45 °C row, the kind a misread digit produces, and see how far each method's estimate moves:

| Target | Degree-9 polynomial moves by | Piecewise linear moves by |
| --- | --- | --- |
| 7.5 °C | −3.92 m/s | 0 |
| 42.5 °C | +0.96 m/s | +0.75 m/s |
| 92.5 °C | +3.09 m/s | 0 |

The polynomial turns one error at 45 °C into a bigger error 40 degrees away, near the ends. The piecewise line only changes between 35 and 55 °C, the two intervals that touch the bad row.

### Too many evenly spaced points

Carl Runge showed this effect in 1901 with the function 1/(1 + 25x²) on the range −1 to 1. Through 11 evenly spaced points, the degree-10 polynomial gives 1.92 at x = 0.95, where the true value is 0.042. Piecewise linear through the same points gives 0.044. Adding more points makes the polynomial worse near the ends. At 21 points it gives −39.95 at x = 0.95.

## When to use Lagrange interpolation

Use a quadratic (three points) or a cubic (four points) when all of these hold:

- The data comes from a smooth physical law, such as a property table.
- Your target is inside the points, ideally near the middle one.
- The rows are trustworthy to their last digit.
- You need more accuracy than the straight line gives and can't get closer rows.

Stay with piecewise linear for measured or noisy data, for anything near the end of a table, and whenever you would need more than four points in one curve. If you do want a curve, fit it to the three or four rows around the target and leave the rest of the table out.

## Practical rules for picking the pair

The pair is the last row with x below your target and the first row with x above it. Don't pick the two closest rows if both sit on the same side, since that turns the calculation into extrapolation.

Uneven spacing doesn't change the formula. The fraction is (x − x₁) / (x₂ − x₁) whatever the gap is. It does change the accuracy. If a table only lists 10, 25 and 60 °C, the straight line at 50 °C across the wide 25 to 60 gap gives 1535.49 m/s, 7.11 low. A parabola through all three gives 1544.20, 1.60 high. Lagrange handles unequal gaps without changes, which is one of its advantages over the difference tables that need even steps.

If x lands exactly on a row, use that row's y. Both methods return it unchanged, so there is nothing to compute.

## What "interpolate between 4 points" usually means

When people search for four points, they usually have a two-way table, such as a property that depends on both temperature and pressure. The four points are the corners of one grid cell, and the method is bilinear interpolation: two straight-line steps in one direction, then one in the other. The [bilinear interpolation calculator](/bilinear-interpolation-calculator/) does exactly that.

If your four points all lie along one x axis, you are back to the choice above. Use the two that bracket your target, or fit a cubic through all four if the data is smooth and the target sits between the middle two.

## Doing the piecewise method in the calculator

Open the [interpolation calculator](/) and stay on the Linear tab. For the 50 °C example, enter:

- x₁ = 40 and y₁ = 1528.9
- x₂ = 60 and y₂ = 1551.0
- target x = 50

The result is 1539.95, and the steps show the slope of 1.105 m/s per °C. For a different target, find its bracketing pair in your table first and enter only those two rows. The [interpolation formula guide](/interpolation-formula/) covers the logarithmic and bilinear versions if a straight line doesn't fit your data.
