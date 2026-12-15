---
title: "What Is Extrapolation in Statistics? Meaning and Examples"
description: "Extrapolation predicts beyond the range of your data. What it means in statistics, a worked regression example, and why the error grows so fast."
published: 2026-12-15
sources:
  - label: "Tatem, Guerra, Atkinson and Hay (2004), Momentous sprint at the 2156 Olympics?, Nature 431, 525"
    url: "https://www.nature.com/articles/431525a"
---

In statistics, extrapolation means using a model to predict a value for an input that lies outside the range of the data the model was built from. If you studied children aged 2 to 10 and use your results to say something about a 15-year-old, you are extrapolating.

The everyday meaning is the same idea with less maths: to extrapolate is to take what you know and stretch it to a situation you haven't seen. "Sales rose 5% a month all year, so they'll keep rising" is an extrapolation.

It isn't wrong in itself. Every forecast is an extrapolation in time, and plenty of them are useful. The trouble is that the data can't tell you whether the pattern continues past its last point, so the risk is invisible in the numbers until it bites.

## Interpolation and extrapolation side by side

Both use the same model. The only difference is where the input sits.

- **Interpolation:** the input is inside the range you observed. Your data surrounds the prediction on both sides and holds it in place.
- **Extrapolation:** the input is past the smallest or largest value you observed. Data sits on one side only, and nothing checks the model on the other.

There's a short comparison with a worked line on the [interpolation vs extrapolation](/interpolation-vs-extrapolation/) page. This post goes further into the statistics side.

## A worked example with a regression line

Here are made-up heights for one child, measured on each birthday from age 2 to 10. They look like a typical growth pattern.

| Age (years) | Height (cm) |
| --- | --- |
| 2 | 87 |
| 3 | 96 |
| 4 | 103 |
| 5 | 110 |
| 6 | 116 |
| 7 | 122 |
| 8 | 128 |
| 9 | 133 |
| 10 | 139 |

A least-squares line through these nine points is:

```
height ≈ 76.79 + 6.35 × age
```

The fit is excellent. R² is 0.994, and no point is more than 2.5 cm from the line. Now use it.

| Age | Predicted height | 95% prediction interval | Inside the data? |
| --- | --- | --- | --- |
| 6.5 | 118.1 cm | 114.6 to 121.5 cm | Yes |
| 12 | 153.0 cm | 148.7 to 157.3 cm | No, 2 years past |
| 18 | 191.1 cm | 184.9 to 197.3 cm | No, 8 years past |
| 40 | 330.8 cm | 315.9 to 345.6 cm | No, 30 years past |

At 6.5 the prediction is trustworthy. The child was measured at 6 and 7, and the answer sits right between.

At 12 it's plausible but already shaky, since growth spurts start around then and a straight line knows nothing about them.

At 40 the model says the child will be 3.3 metres tall. Nothing in the data warned you. The line has the same slope at age 40 as at age 6, and the statistics are just as tidy. The problem is purely that the pattern stopped. People stop growing in their late teens, and no amount of data from ages 2 to 10 can show that.

## Why the prediction interval isn't enough

Look at the interval column again. It does widen as you move away from the data: about ±3.5 cm at age 6.5, ±6.2 cm at 18 and ±14.9 cm at 40. That widening comes from this term in the standard error of a prediction:

```
s × √(1 + 1/n + (x₀ − x̄)² / Sxx)
```

x₀ is the age you're predicting for, x̄ is the average age in the data (6 here), and Sxx measures how spread out the ages are (60 here). The further x₀ is from 6, the bigger the bracket gets.

But that interval assumes the model is right and only the exact slope and intercept are uncertain. It says "if growth really is a straight line, the true height at 40 is probably between 3.16 and 3.46 metres." It can't warn you that growth isn't a straight line. So when you extrapolate, the stated uncertainty is the smallest the real uncertainty could be, not a fair estimate of it.

## A famous case: sprinters in 2156

In 2004 a group of researchers plotted the winning times of the men's and women's Olympic 100 metres against the year and fitted a straight line to each. The women's times had been falling faster. Following both lines forward, they crossed at the 2156 Olympics, when the women's winning time would be about 8.08 seconds against 8.10 for the men.

The authors were open about the limits. Their own 95% range for the crossover ran from the 2064 Games to the 2788 Games, a spread of over 700 years. That width is what extrapolation over 150 years of future looks like even with good data.

There is also an obvious ceiling the lines ignore. A falling straight line eventually reaches zero seconds and then goes negative, which no runner can do. Somewhere along the way the real curve has to flatten. The data from 1900 to 2004 can't say where.

The paper is a useful read because it doesn't hide any of this. Most bad extrapolations do.

## Hidden extrapolation with more than one variable

With one input, spotting extrapolation is easy: compare the input to the smallest and largest values in your data. With two or more inputs it gets sneaky.

Say a model predicts house prices from floor area and number of bedrooms. Your data has areas from 50 to 250 m² and between 1 and 5 bedrooms. A 60 m² flat with 5 bedrooms is inside both ranges, yet you probably have no homes like it. Small places with many bedrooms are rare. The model has never seen that combination and is extrapolating, even though neither number looks out of range on its own.

A quick check is a scatter plot of one input against the other, with the new case marked. If it lands in an empty part of the cloud, treat the prediction with the same caution as any other extrapolation.

## When extrapolation is reasonable

Extrapolation isn't banned, it just needs a reason beyond "the line goes that way". It's on firmer ground when:

- **The step is short.** Going 5% past the last data point is very different from going 300% past it.
- **There's a known mechanism.** Physics often tells you the shape of a relationship. If the law says the curve is a straight line or an exponential, extending it is far safer than extending a pattern you found by eye.
- **You can check it later.** Forecasts that are compared with what actually happened, and then revised, don't drift far.
- **You show the uncertainty honestly.** Give a range, say what was assumed, and say how far past the data you went.

It's on weak ground when the step is long, the relationship was chosen just because it fit, or there are known limits like zero, 100% or a maximum height that the model ignores.

## Linear extrapolation from two points

The simplest extrapolation uses just two points and continues the straight line through them. If a phone battery reads 80% at 9:00 and 52% at 11:00, the line through those points reaches 20% at about 1:17 p.m. That's a fair guess for a phone with steady use. It would be a poor guess if you stopped watching videos at noon.

The [extrapolation calculator](/extrapolation-calculator/) does this two-point calculation and shows the steps. Like the calculator on the [home page](/), it labels any result outside your two points as extrapolated, so you always know which kind of estimate you're looking at.

## The short version

Interpolation fills a gap that your data surrounds. Extrapolation goes past the edge of your data and trusts that the pattern keeps going. Good statistics can make an extrapolation look precise, as the 330 cm adult shows, but precision isn't accuracy. Before you trust one, ask what would have to stay the same for it to be right, and whether you have any evidence that it does.
