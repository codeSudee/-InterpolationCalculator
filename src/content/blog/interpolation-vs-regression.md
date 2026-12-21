---
title: "Interpolation vs Regression: When to Use Each"
description: "Interpolation passes through every point; regression fits a trend through noisy ones. A decision guide, a NIST dataset done both ways, and Excel steps."
published: 2026-12-21
sources:
  - label: "NIST Statistical Reference Datasets: Norris (calibration of ozone monitors)"
    url: "https://www.itl.nist.gov/div898/strd/lls/data/Norris.shtml"
  - label: "Microsoft Support: SLOPE function"
    url: "https://support.microsoft.com/en-us/excel/functions/slope-function"
  - label: "Microsoft Support: INTERCEPT function"
    url: "https://support.microsoft.com/en-us/excel/functions/intercept-function"
  - label: "Microsoft Support: FORECAST and FORECAST.LINEAR functions"
    url: "https://support.microsoft.com/en-us/excel/functions/forecast-and-forecast-linear-functions"
  - label: "Microsoft Support: LINEST function"
    url: "https://support.microsoft.com/en-us/excel/functions/linest-function"
  - label: "Microsoft Support: RSQ function"
    url: "https://support.microsoft.com/en-us/excel/functions/rsq-function"
---

Interpolate when you trust each known point and only the values between them are missing. Regress when your points are measurements that scatter around a trend and you want the trend itself. An interpolated curve goes through every point you give it. A regression line goes through none of them on purpose, because it treats each point as the true value plus some error.

That one question, "do I believe each point exactly?", settles most cases. The rest of this post works through a real dataset both ways so you can see what each method does to the same numbers.

## The two methods side by side

| | Interpolation | Regression |
| --- | --- | --- |
| Assumes the points are | exact | true value plus noise |
| Passes through the points | yes, every one | in general, no |
| Uses | the two points either side of your target | all the points at once |
| Typical data | steam tables, printed math tables, computed values | lab readings, sensor logs, survey results |
| Output | a value between two points | an equation (slope and intercept for a line) |
| Measure of fit | none needed, the error at each point is zero | R² and residuals |

Linear interpolation draws a separate straight piece between each pair of neighbours. Linear regression by least squares draws one line for the whole dataset, placed so that the sum of the squared vertical distances from the points to the line is as small as possible.

## One dataset, both methods

NIST publishes a set of reference datasets for checking regression software. One of them, called Norris, comes from a calibration of ozone monitors: 36 pairs of readings, x and y, running from about 0 to 1,000. The file doesn't say which column came from which instrument, so this post just calls them x and y. The readings were taken at about a dozen concentration levels, with two to six readings near each level.

### The regression line

Fitting a least-squares line to all 36 pairs gives:

```
y = −0.262323 + 1.002117x
R² = 0.999994
residual standard deviation = 0.885
```

Those match the certified values NIST lists for this dataset to every digit shown, so you can use Norris to test your own spreadsheet or code. The line says y runs about 0.2% above x, with an offset of a quarter of a unit.

### Interpolating between neighbours

Now try to estimate y at x = 668 by interpolation. The nearest readings on either side are:

| x | y | Line's value at this x | Residual (y minus line) |
| --- | --- | --- | --- |
| 666.3 | 668.5 | 667.448 | 1.052 |
| 666.9 | 668.8 | 668.049 | 0.751 |
| 669.1 | 668.4 | 670.254 | −1.854 |

Interpolating between 666.9 and 669.1 gives 668.60. The line gives 669.15. The two estimates are 0.55 apart, which is more than half the residual standard deviation.

The bigger problem shows in the slope. Between those two neighbours, y falls by 0.4 while x rises by 2.2, a slope of −0.18. Over the full dataset the slope is 1.002. The interpolation is reporting that y goes down as x goes up, because the reading at 669.1 happened to come out low.

The same thing happens elsewhere in the file:

| Neighbours used | Slope between them | Interpolated y | Line's y |
| --- | --- | --- | --- |
| x = 666.9 and 669.1, estimate at 668 | −0.18 | 668.60 | 669.15 |
| x = 777.0 and 779.0, estimate at 778 | 0.00 | 778.90 | 779.38 |
| x = 0.4 and 0.5, estimate at 0.45 | −1.00 | 0.25 | 0.19 |
| x = 448.9 and 556.0, estimate at 500 | 1.01 | 500.97 | 500.80 |

Look at the last row. When the two neighbours are about 107 units apart, the noise in each reading is small compared with the gap, and the two methods agree to within 0.17. Interpolation goes wrong when the points are close together relative to how much they scatter. Then the noise is most of what separates them.

### Reading it backwards

A calibration usually gets used in reverse: the instrument shows a value and you want the concentration that produced it. Say y reads 778.9. The two neighbours at x = 777.0 and 779.0 both have y = 778.9, so inverse interpolation has a zero on the bottom of the fraction and returns nothing. Any x between them fits equally well. The line answers x = (778.9 + 0.262323) / 1.002117 = 777.52.

Norris also has two readings at the same x, 0.3, with y values of 0.3 and 0.6. Interpolation can't handle two different y values at one x at all. Regression takes both and lets them pull the line half each.

### What the line can't tell you

There is no true value to check either estimate against, since every number in the file is a measurement. The comparison above shows which estimate you can defend. The interpolated value at 668 depends on two readings and inherits whatever error each one carries. The line's value draws on all 36.

R² deserves a second look too. At 0.999994 it looks perfect, yet individual readings sit as far as 2.35 from the line (at x = 999.0), and the four largest residuals all occur above x = 660. R² compares the scatter with the total spread of the data. With x running from 0 to 1,000, scatter of one or two units barely registers. Check the residuals when you need to know how far off a single reading might be.

## Choosing regression for an exact table

The opposite mistake is fitting a line to data that was exact to begin with. Take four values from a printed sine table, rounded to four decimals:

| Angle | sin (table) | Least-squares line | Difference |
| --- | --- | --- | --- |
| 30° | 0.5000 | 0.5105 | −0.0105 |
| 40° | 0.6428 | 0.6326 | 0.0102 |
| 50° | 0.7660 | 0.7548 | 0.0112 |
| 60° | 0.8660 | 0.8769 | −0.0109 |

The line through all four is sin ≈ 0.14416 + 0.012212 × angle, with R² of 0.9939. That sounds excellent, but it misses every table value by about 0.01, values that were correct to four decimals before you touched them.

At 45°, the line gives 0.6937. Interpolating between the 40° and 50° rows gives 0.7044. The true value is 0.70711, so the line is off by 0.0134 and interpolation by 0.0027, five times less. The table had no errors to average out, so regression only bent a straight line across a curve. If interpolation between rows still isn't accurate enough, the fix is a closer pair of rows or a curve through more points, as the guide to [linear interpolation error](/linear-interpolation-error/) explains.

## A decision guide

| Your data | Use | Why |
| --- | --- | --- |
| Steam, refrigerant or property tables | Interpolation | The values are computed from standard equations and printed to their stated precision |
| Math and finance tables, values computed from a formula | Interpolation | Each point is exact up to rounding |
| Repeated lab or sensor readings | Regression | Each reading has noise that a fit can average |
| Several readings at the same or almost the same x | Regression | Interpolation can't pick between them |
| A calibration you'll read in reverse | Regression | You need one stable slope |
| Sparse exact points on a strong curve | Spline or polynomial through the points | A straight piece misses the bend |

If you pick interpolation for noisy data, each estimate carries the full error of the two readings you happened to use, and slopes between close neighbours can come out flat or negative. If you pick regression for exact data, you throw away accuracy the table already had and get a smooth line that misses the known values.

## Calibration curves and other cases

When a lab measures standards of known concentration, fits a line, then reads unknown samples off that line, that is regression. The standards have measurement error, and the fitted line is what you trust. Reading a sample between two standards with interpolation would ignore all the other standards.

Splines and polynomial fits sit between the two. A cubic spline passes through every point like interpolation but uses curved pieces, so it suits exact data with a bend. A polynomial fitted by least squares, such as a quadratic, is regression with a curve instead of a line, for noisy data with a bend. Both need more points than a straight line.

Estimating outside the range of your data is a separate question from either method. Both a line and an interpolation formula will give a number past the last point, and that number is an [extrapolation](/interpolation-vs-extrapolation/) with all the usual risk.

## How to do each

### Interpolation in the calculator

Open the [interpolation calculator](/) and choose the Linear tab. For the Norris estimate at 668, enter x₁ = 666.9, y₁ = 668.8, x₂ = 669.1, y₂ = 668.4 and x (target) = 668. The result is 668.6, and the steps show the slope of −0.18. Use this for table lookups, where the two rows either side of your target are all you need.

### Regression in Excel or Google Sheets

Put the x values in A2:A37 and the y values in B2:B37. Then:

```
=SLOPE(B2:B37, A2:A37)              → 1.002117
=INTERCEPT(B2:B37, A2:A37)          → −0.262323
=FORECAST.LINEAR(668, B2:B37, A2:A37) → 669.15
=RSQ(B2:B37, A2:A37)                → 0.999994
```

Each function takes the y range first and the x range second. FORECAST.LINEAR takes the target x before both ranges, and it returns the value on the least-squares line through every row you give it. LINEST(known_y's, known_x's, TRUE, TRUE) returns the slope, intercept, their standard errors, R² and more in one array, which helps when you want to report uncertainty with your fit.

To read the calibration backwards, rearrange the line: x = (y − intercept) / slope. For a reading of 778.9 that is `=(778.9 - INTERCEPT(B2:B37, A2:A37)) / SLOPE(B2:B37, A2:A37)`, which returns 777.52.
