---
title: "What Is Interpolation? Meaning, Methods and a Worked Example"
description: "Interpolation estimates a value between known data points. See what it means and how six methods compare on one real table of water viscosity."
published: 2026-12-22
sources:
  - label: "NIST Chemistry WebBook, SRD 69: Thermophysical properties of water at 0.101325 MPa (viscosity)"
    url: "https://webbook.nist.gov/chemistry/fluid/"
  - label: "SciPy documentation: scipy.interpolate.CubicSpline (natural and not-a-knot end conditions)"
    url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.CubicSpline.html"
---

Interpolation means estimating an unknown value that sits between values you already know. If a table gives you a figure at 20 and another at 30 and you need the one at 25, you interpolate.

You can do it in several ways. They all return your known values unchanged when you ask for a point in the table, and they differ in the shape they assume between those points. Below, you can see six of them answer the same question about the same table, next to the correct answer.

## A simple picture

Suppose a weather station records 14 °C at noon and 18 °C at 2 p.m. You want the temperature at 1 p.m., which nobody wrote down. Halfway through the time, you take the value halfway between the readings: 16 °C.

That is linear interpolation, and it's what most people mean when they say "interpolate". You draw a straight line between two known points and read your answer off it. The [calculator on this site](/) does this and shows each step.

You assumed a steady climb. If a cloud rolled over at 12:45, the real temperature at 1 p.m. might have been 15 °C, and the two readings can't tell you that. An interpolated value is an estimate, so give it with the assumption you made.

## How interpolation differs from extrapolation and regression

Extrapolation goes past your first or last known point. The formula can be identical, but you have data on one side only, so the error can grow quickly. The guide to [interpolation vs extrapolation](/interpolation-vs-extrapolation/) measures how quickly.

Regression draws the best overall line through scattered readings and usually misses most of the individual points. Choose it when your readings are noisy. Choose interpolation when you trust the known values, as you would in a printed property table. If you aren't sure which one you have, [this comparison](/blog/interpolation-vs-regression/) works through both on the same measurements.

## Six methods on one table

Here is the viscosity of liquid water at atmospheric pressure, from the NIST Chemistry WebBook. Viscosity measures how strongly a liquid resists flowing, and for water it falls fast as the temperature rises.

| Temperature (°C) | Viscosity (mPa·s) |
| --- | --- |
| 20 | 1.0016 |
| 40 | 0.6527 |
| 60 | 0.4660 |
| 80 | 0.3541 |

Say you need the value at 45 °C. NIST gives 0.5958 there, so you can mark each method against it.

| Method | Rows used | Estimate | Error |
| --- | --- | --- | --- |
| Nearest neighbour | 40 | 0.6527 | +9.6% |
| Linear | 40, 60 | 0.6060 | +1.7% |
| Linear on ln(y) | 40, 60 | 0.6000 | +0.7% |
| Parabola | 20, 40, 60 | 0.5908 | −0.8% |
| Cubic polynomial | all four | 0.5942 | −0.3% |
| Natural cubic spline | all four | 0.5913 | −0.8% |

### Nearest neighbour

You take the value of the closest known point. 45 is closest to 40, so the answer is 0.6527. It is the roughest of the six here, but it has one use the others don't: it never produces a value that wasn't in your data. That suits labels and codes, and enlarging pixel art without blurring it.

### Linear

You join neighbouring points with a straight line:

```
y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)
```

45 is a quarter of the way from 40 to 60, so you move a quarter of the way from 0.6527 to 0.4660:

```
y = 0.6527 + 0.25 × (0.4660 − 0.6527) = 0.6060
```

The answer comes out high because the viscosity curve sags between the rows and a straight line passes above the sag. The [interpolation formula guide](/interpolation-formula/) derives this formula and its relatives.

### Linear on the logarithm

Look at the ratios between rows: 0.6527 / 1.0016 = 0.65, then 0.71, then 0.76. Each 20 degree step multiplies the viscosity by a broadly similar factor, while the differences (0.35, 0.19, 0.11) shrink fast. Data like this is closer to a straight line after you take the logarithm of y.

So you interpolate between ln 0.6527 = −0.42664 and ln 0.4660 = −0.76357, get −0.51087, and raise e to that power. The result is 0.6000. You used the same two rows as before and cut the error by more than half.

There is a second log version, where you take the logarithm of x. It fits data where x itself runs 1, 10, 100, and it is what the [logarithmic interpolation calculator](/logarithmic-interpolation-calculator/) does.

### Polynomial

You run one curve through three or more points. Three points give a parabola and four give a cubic. The cubic is the most accurate method in the table, off by 0.0016.

The parabola used an extra row and still did slightly worse than the two-row logarithm. Its shape bends by the same amount everywhere, while the viscosity curve bends hard near 20 °C and gently near 80 °C. The post on [interpolating with three or more points](/blog/linear-interpolation-multiple-points/) shows the arithmetic, and what happens when you push a polynomial through too many points.

### Spline

You join the points with separate cubic pieces that meet smoothly, so the curve has no corners. Drawing programs and plotting libraries use splines for smooth curves.

The spline trails the cubic polynomial here because of a detail called the end condition. A "natural" spline has to be straight at the first and last points, and 20 °C is exactly where the viscosity curve bends most. SciPy's default, called not-a-knot, drops that rule. With only four points it gives the same answer as the cubic polynomial, 0.5942. On a longer table the ends sit further from your target and matter less.

## Closer rows or a better method?

If your table has a 50 °C row (0.5465), use it. A plain straight line between 40 and 50 °C gives 0.5996 at 45 °C, an error of +0.6%. That is slightly better than the logarithm managed across the 20 degree gap, with less work.

So check the table for closer rows first. Change the method when you can't get them, or when the answer still isn't accurate enough. For straight-line interpolation on a smooth curve, halving the gap cuts the worst error to about a quarter, and the [accuracy guide](/linear-interpolation-error/) shows how to estimate that error when nobody hands you the true value.

## Choosing a method

| Your situation | Start with |
| --- | --- |
| Two close rows in a printed table | Linear |
| y multiplies by a similar factor each row | Linear on ln(y) |
| x runs 1, 10, 100, 1,000 | Logarithmic in x |
| A value that depends on two inputs | [Bilinear](/bilinear-interpolation-calculator/) |
| Widely spaced rows from a smooth physical law | Cubic through the nearest four rows |
| A smooth curve through a long table | Spline |
| Categories, codes or labels | Nearest neighbour |
| Noisy measurements | Regression |

## Where you'll meet interpolation

Engineering students meet it in [steam tables](/steam-table-interpolation-calculator/), where the pressure or temperature in the question is rarely the one printed. In statistics you use it to find the [median and quartiles of grouped data](/blog/linear-interpolation-median-quartiles/) and to [read z and t tables](/blog/z-table-t-table-interpolation/) between rows. Finance courses use it to [estimate an IRR](/blog/irr-linear-interpolation-formula/) from two discount rates.

It also runs where you don't see it. When you enlarge a photo, the software has to create pixels that weren't in the original, and it works each one out from its neighbours. When a game slides an object from one place to another, it usually calls a function named lerp, short for linear interpolation, once per frame.

You may also find the word used for music, where it means re-recording part of an existing song. That sense has nothing to do with the maths.

## When you shouldn't interpolate

Some tables have nothing between their rows. A parking garage that charges $5 for up to one hour and $9 for up to two hours doesn't charge $7 for 90 minutes. It charges $9. Postage bands and shoe sizes work the same way, so check whether the values in between exist before you calculate one.

Watch for a change of state too. Water at atmospheric pressure is liquid at 95 °C and steam at 105 °C, and its viscosity drops by a factor of more than 20 at the boiling point. A line drawn from one side to the other describes neither.

## Try it on the viscosity table

Open the [linear interpolation calculator](/linear-interpolation-calculator/) and enter:

- x₁ = 40 and y₁ = 0.6527
- x₂ = 60 and y₂ = 0.4660
- target x = 45

You get 0.606025, which rounds to the 0.6060 in the table. For the logarithm version, change y₁ to −0.42664 and y₂ to −0.76357. The result is about −0.51087, and e raised to that power is 0.6000.

Now put the first y values back and change the target to 95. The badge switches to Extrapolated and the answer is 0.1393. NIST gives 0.2971 at 95 °C, so the line is off by more than half. At 45 °C, between the rows, it was off by 1.7%.
