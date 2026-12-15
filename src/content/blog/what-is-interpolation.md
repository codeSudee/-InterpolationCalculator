---
title: "What Is Interpolation? Meaning, Methods and a Worked Example"
description: "Interpolation estimates a value between known data points. See what it means, the five common methods, and how each one does on the same table."
published: 2026-12-15
---

Interpolation is estimating an unknown value that sits between values you already know. If a table gives you a figure at 20 and at 30 and you need it at 25, any sensible way of filling that gap is interpolation.

The word comes from the Latin *interpolare*, which meant to touch something up or alter it. In maths it kept the sense of putting something new in between what is already there.

Every method makes the same promise: the estimate passes exactly through the points you started with. The methods differ in what they assume happens between those points. That assumption is the whole story, so this post looks at the common ones side by side on a single table where the right answer is known.

## A simple picture

Suppose a weather station records 14 °C at noon and 18 °C at 2 p.m. What was the temperature at 1 p.m.? Nobody measured it, but 16 °C is a reasonable guess. You assumed the temperature climbed steadily, so halfway through the time you take halfway between the readings.

That is [linear interpolation](/blog/what-is-linear-interpolation/), the most common kind by far. Draw a straight line between the two known points and read your answer off the line. It's what most people mean when they say "interpolate", and it's what the [calculator on this site](/) does with every step shown.

But a steady climb is an assumption, not a fact. If a cloud rolled over at 12:45, the real figure might have been 15 °C. Interpolation can't know that. It gives you the most reasonable value under the assumption you picked.

## Interpolation, extrapolation and curve fitting

Three ideas get mixed up a lot, so it's worth separating them.

- **Interpolation** estimates inside the range of your data and goes exactly through every known point.
- **Extrapolation** uses the same idea to go past the first or last point. It's far riskier, because nothing anchors the far end. There's a full post on [what extrapolation means in statistics](/blog/what-is-extrapolation-in-statistics/).
- **Curve fitting** or regression draws the best overall line or curve through noisy data. It doesn't have to touch any of the points.

Use interpolation when your known values are accurate, such as a printed table or a precise measurement. Use fitting when the data is noisy and you care about the trend more than the individual readings.

## Five common methods

### Nearest neighbour

Take the value of whichever known point is closest. It's crude, but it never invents a value that wasn't in the data. Image software uses it when you enlarge pixel art and want sharp, blocky edges.

### Linear

Join neighbouring points with straight lines. It needs only two points and the arithmetic fits on a sticky note:

```
y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)
```

The [interpolation formula guide](/interpolation-formula/) shows where this comes from.

### Logarithmic

Do the straight-line step on the logarithm of x, y, or both. It suits data that grows by a steady factor, like sound levels in decibels or pressure that doubles with each step. The [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) handles this.

### Polynomial

Fit a single curve that passes through three, four or more points at once. With three points you get a parabola, with four a cubic. The usual way to write it by hand is the [Lagrange interpolation formula](/blog/lagrange-interpolation-formula/).

### Spline

Join the points with short cubic curves that meet smoothly, so the slope doesn't jump at each data point. Splines are what you get when a drawing program smooths a path or a spreadsheet draws a "smoothed line" chart.

## The same question, five answers

Here is a table of sine values rounded to five decimal places. Pretend you only have this table and need sin 50°.

| Angle | sin |
| --- | --- |
| 30° | 0.50000 |
| 45° | 0.70711 |
| 60° | 0.86603 |
| 90° | 1.00000 |

The true value of sin 50° is 0.76604. Each method gives:

| Method | Points used | Estimate | Error |
| --- | --- | --- | --- |
| Nearest neighbour | 45° | 0.70711 | −0.05893 |
| Linear | 45° and 60° | 0.76008 | −0.00596 |
| Quadratic polynomial | 30°, 45°, 60° | 0.76544 | −0.00061 |
| Cubic polynomial | all four | 0.76592 | −0.00012 |
| Natural cubic spline | all four | 0.76738 | +0.00133 |

For linear interpolation, 50° is a third of the way from 45° to 60°, so the estimate is 0.70711 + (1/3) × (0.86603 − 0.70711) = 0.76008. It comes in under the true value because the sine curve bulges upward between those two angles, and a straight chord always sits below a curve shaped like that.

Using a third point cuts the error by about ten times. The cubic through all four points is closer still. The natural spline does slightly worse than the cubic here, and the reason is instructive. A natural spline assumes the curve goes straight at both ends of the data. Sine is still bending at 90°, so that end assumption pulls the curve a little out of shape. With more points, or a different end rule, the spline would win.

Two lessons come out of this one table. First, linear interpolation already gets you within 0.006 on points 15° apart, which is plenty for most practical lookups. Second, the method that wins depends on whether its assumption matches the data, not on how fancy it is.

## When more points make things worse

It's tempting to think that a curve through ten points must beat a curve through three. With polynomials that isn't true. A single high-degree polynomial through many equally spaced points can swing wildly near the ends of the range, even when the data itself is smooth. This is called Runge's phenomenon, and the [Lagrange post](/blog/lagrange-interpolation-formula/) shows it with numbers.

That's why most real software sticks to linear pieces or splines. Both only look at nearby points, so a strange value at one end of the table can't bend the answer at the other end.

## Where you'll meet interpolation

- **Printed tables.** Steam tables, tax tables, statistical tables and old books of logarithms all expect you to read between the rows. The [steam table calculator](/steam-table-interpolation-calculator/) is built for that.
- **Two-way tables.** When a value depends on two inputs, you interpolate along both directions. That is [bilinear interpolation](/bilinear-interpolation-calculator/).
- **Images.** Resizing a photo creates pixels that didn't exist, and each one is interpolated from its neighbours.
- **Animation and games.** An animator sets key poses and the software fills in the frames between them. Programmers call the simplest version a lerp.
- **Statistics.** Medians and percentiles of grouped data are found by interpolating inside a class, as in [this worked example](/blog/linear-interpolation-median-quartiles/).
- **Finance.** An interest rate for a 7-year term is often read between the published 5-year and 10-year rates. The [IRR post](/blog/irr-linear-interpolation-formula/) shows another finance use.
- **Sensors.** Many instruments store a short calibration table and interpolate between its entries for every reading they report.

## Other meanings of the word

Outside maths, "interpolation" turns up in two places that confuse search results.

In music, an interpolation means re-recording part of an existing song, such as a melody or a line of lyrics, rather than sampling the original recording. Rights holders usually still need to agree to it, so treat it as a licensing question for the song's publisher.

In video, frame interpolation means generating extra frames between real ones to make motion look smoother. It's the same core idea of filling gaps, but it works on whole images and tracks how objects move between frames.

## Trying it yourself

To repeat the linear row of the table, open the [linear interpolation calculator](/linear-interpolation-calculator/) and enter:

- x₁ = 45 and y₁ = 0.70711
- x₂ = 60 and y₂ = 0.86603
- target x = 50

The result rounds to 0.76008, with the slope and each step written out. Then change the target to 95 and watch the result get labelled as extrapolated. Sine never goes above 1, yet the straight line will happily give you 1.24. That gap between a sensible estimate and a confident wrong one is the main thing to remember about interpolation: it only works between points you trust.
