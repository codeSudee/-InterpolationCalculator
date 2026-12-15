---
title: "Lagrange Interpolation Formula: How It Works, With Examples"
description: "The Lagrange interpolation formula fits one polynomial through any set of points. Worked examples by hand, a spreadsheet formula, and when not to use it."
published: 2026-12-15
sources:
  - label: "RAC: Stopping distances (Highway Code thinking and braking distances)"
    url: "https://www.rac.co.uk/drive/advice/learning-to-drive/stopping-distances"
  - label: "SciPy documentation: scipy.interpolate.lagrange"
    url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.lagrange.html"
---

The Lagrange interpolation formula gives you the one polynomial that passes exactly through a set of known points. With two points it's a straight line, with three it's a parabola, with four a cubic, and so on. You can use it to estimate a value between the points without first solving for the polynomial's coefficients.

For three points (x₀, y₀), (x₁, y₁) and (x₂, y₂), the estimate at x is:

```
y = y₀ × (x − x₁)(x − x₂) / ((x₀ − x₁)(x₀ − x₂))
  + y₁ × (x − x₀)(x − x₂) / ((x₁ − x₀)(x₁ − x₂))
  + y₂ × (x − x₀)(x − x₁) / ((x₂ − x₀)(x₂ − x₁))
```

It looks heavy, but each line follows the same pattern, and once you see the pattern you can write it for any number of points.

## Why the formula works

Look at the fraction next to y₀. Its top is (x − x₁)(x − x₂). Put x = x₁ or x = x₂ in and the top becomes zero. Put x = x₀ in and the top matches the bottom exactly, so the fraction is 1.

So the first fraction is 1 at the first point and 0 at the other two. The second fraction is 1 at the second point and 0 at the others, and the third works the same way. These fractions are called the Lagrange basis polynomials, usually written L₀, L₁ and L₂.

That makes the whole sum behave perfectly at the known points. At x = x₁, for example, the first and third terms vanish and the middle term gives exactly y₁. Between the points, each y is mixed in by its own weight.

The general rule for n points: the weight for point i is a product over every other point j of (x − xⱼ) / (xᵢ − xⱼ). Multiply each y by its weight and add them up.

## A warm-up you can check

Take the points (0, 1), (2, 5) and (3, 10) and estimate y at x = 1.

1. L₀ = (1 − 2)(1 − 3) / ((0 − 2)(0 − 3)) = 2 / 6 = 1/3
2. L₁ = (1 − 0)(1 − 3) / ((2 − 0)(2 − 3)) = −2 / −2 = 1
3. L₂ = (1 − 0)(1 − 2) / ((3 − 0)(3 − 2)) = −1 / 3 = −1/3
4. y = 1 × (1/3) + 5 × 1 + 10 × (−1/3) = 1/3 + 5 − 10/3 = 2

The answer is 2. These three points happen to lie on y = x² + 1, and 1² + 1 is indeed 2.

Notice that the weights add up to 1/3 + 1 − 1/3 = 1. They always sum to 1, whatever the points and whatever x you pick. It's the quickest check on hand working. If your weights don't sum to 1, one of the factors is wrong.

Notice too that one weight is negative. That's normal for a curve. It means the estimate leans away from that point, not toward it, which a straight line can never do.

## A real example: stopping distances

The UK Highway Code lists typical stopping distances for a car. Three of its rows are:

| Speed (mph) | Stopping distance (m) |
| --- | --- |
| 40 | 36 |
| 50 | 53 |
| 60 | 73 |

The table has no row for 45 mph. A straight line between 40 and 50 would say 44.5 m. But stopping distance isn't a straight line. It's the distance covered while you react, which grows in step with speed, plus the braking distance, which grows roughly with the square of speed. A parabola is the right shape, so this is a good job for the three-point formula.

At x = 45:

1. L₀ = (45 − 50)(45 − 60) / ((40 − 50)(40 − 60)) = 75 / 200 = 0.375
2. L₁ = (45 − 40)(45 − 60) / ((50 − 40)(50 − 60)) = −75 / −100 = 0.75
3. L₂ = (45 − 40)(45 − 50) / ((60 − 40)(60 − 50)) = −25 / 200 = −0.125
4. y = 36 × 0.375 + 53 × 0.75 + 73 × (−0.125) = 13.5 + 39.75 − 9.125 = 44.125

The weights sum to 0.375 + 0.75 − 0.125 = 1, so the arithmetic checks out. The estimate is about 44.1 m, a little under the straight-line 44.5 m, because the curve bends upward and the chord sits above it.

If you expand the polynomial, it comes out as 0.015x² + 0.35x − 2. Put in 70 mph and you get 96 m, which is exactly the Highway Code's figure for 70 mph. That only works because the physics really is quadratic. Don't expect extrapolation to be this kind in general.

These distances are for typical conditions. Real stopping distances depend on the driver, the car, the tyres and the road, so treat them as a teaching example and not driving advice.

## With two points, it's linear interpolation

Write the formula for just two points and you get:

```
y = y₀ × (x − x₁) / (x₀ − x₁) + y₁ × (x − x₀) / (x₁ − x₀)
```

Rearrange it and it's the ordinary straight-line formula. So the [linear interpolation calculator](/linear-interpolation-calculator/) is computing a two-point Lagrange polynomial every time you use it. For 40 to 50 mph it returns 44.5, the figure the parabola improves on. [What is linear interpolation](/blog/what-is-linear-interpolation/) covers that case in plain terms.

## Doing it in a spreadsheet

Put the three x values in A2:A4, the three y values in B2:B4 and your target x in D1. Then this formula gives the three-point Lagrange estimate:

```
=B2*(D1-A3)*(D1-A4)/((A2-A3)*(A2-A4))
 +B3*(D1-A2)*(D1-A4)/((A3-A2)*(A3-A4))
 +B4*(D1-A2)*(D1-A3)/((A4-A2)*(A4-A3))
```

Type it as one line. With the stopping distance table and 45 in D1, it returns 44.125. It works the same in Excel and Google Sheets. For two-point formulas and lookups across a whole table, see [interpolation in Excel](/interpolation-in-excel/).

## Doing it in Python

SciPy has a function called `lagrange`, but its documentation warns that it's numerically unstable and shouldn't be used with more than about 20 points. It is also deprecated from SciPy 1.18. Use `BarycentricInterpolator`, which computes the same polynomial in a more stable way:

```python
from scipy.interpolate import BarycentricInterpolator

speed = [40, 50, 60]
stop = [36, 53, 73]
p = BarycentricInterpolator(speed, stop)
print(p(45), p(55))
# 44.12499999999999 62.624999999999986
```

The tiny differences in the last digits are ordinary floating point rounding.

## How accurate is it?

If the data comes from a smooth function f, the error of an n-point Lagrange polynomial at x is:

```
f(x) − P(x) = f⁽ⁿ⁾(ξ) / n! × (x − x₀)(x − x₁)…(x − xₙ₋₁)
```

ξ is some unknown point inside the range of your data. You rarely know f⁽ⁿ⁾ exactly, so treat this as a guide to behaviour, not a number to compute. Two things follow from it. The product term is small when x sits among the points and large when x is near the edge or outside. And smooth data, whose higher derivatives stay small, interpolates well.

## When more points make it worse

You might expect that adding points always helps. With a single polynomial through equally spaced points, it can make things far worse. This is Runge's phenomenon.

The classic example is f(x) = 1 / (1 + 25x²) on the range −1 to 1. It's a smooth bump with nothing strange about it. Fit one polynomial through equally spaced points and measure the worst error anywhere on the range:

| Points | Worst error, equal spacing | Worst error, Chebyshev spacing |
| --- | --- | --- |
| 5 | 0.44 | 0.40 |
| 11 | 1.92 | 0.11 |
| 21 | 59.8 | 0.015 |

With 11 equally spaced points the polynomial gives 1.92 at x = 0.95, where the true value is 0.042. With 21 points it swings to about −40 near the same spot. The polynomial hits every data point exactly and goes wild between the outer ones.

The right column shows the fix when you get to choose where to sample. Chebyshev points bunch up near the ends of the range, and the error then falls steadily as you add points. Most of the time, though, you're given a table with even spacing and can't choose.

## Practical advice

- **Use three or four nearby points, not the whole table.** Pick the points closest to your target, with the target near the middle of them. That's how engineers have long read curved tables by hand.
- **For long tables, use a spline instead.** A cubic spline joins short curves smoothly and doesn't suffer from Runge's phenomenon. [What is interpolation](/blog/what-is-interpolation/) compares it with the other methods on one table.
- **Check the weights sum to 1.** It catches most hand-calculation slips.
- **Don't extrapolate far.** The error term grows fast outside the points. The stopping distance example landed on 96 m at 70 mph only because the underlying physics really is a parabola.
- **Use the right shape.** If your data grows by a steady factor, a polynomial in x is the wrong tool. [Logarithmic interpolation](/logarithmic-interpolation-calculator/) usually fits better.

Lagrange's formula is worth knowing even if software does the work for you. It makes the core idea of interpolation visible: every estimate is a weighted blend of the values you know, and the weights depend only on where your target sits.
