---
title: "What Is Extrapolation in Statistics? Meaning and Examples"
description: "Extrapolation predicts beyond the range of your data. See a regression on CDC height data go wrong, and why a 95% prediction interval won't warn you."
published: 2026-12-22
sources:
  - label: "CDC growth charts: stature-for-age data table, ages 2 to 20 (CSV)"
    url: "https://www.cdc.gov/growthcharts/data/zscore/statage.csv"
  - label: "Tatem, Guerra, Atkinson and Hay (2004), Momentous sprint at the 2156 Olympics?, Nature 431, 525"
    url: "https://www.nature.com/articles/431525a"
  - label: "University of Southampton (2004), Women tracking men"
    url: "https://www.southampton.ac.uk/news/2004/09/women-tracking-men.page"
---

In statistics, extrapolation means using a model to predict a value for an input outside the range of the data you built it from. If you study children aged 3 to 10 and use the result to say something about an 18-year-old, you are extrapolating.

Every forecast does this in time, and many forecasts are useful. The risk is that your data only describes the range you measured. A model can fit that range almost perfectly, report a narrow margin of error, and still be far off a short distance past the edge. The example below does exactly that with real heights.

If you only want the difference between the two terms, the guide to [interpolation vs extrapolation](/interpolation-vs-extrapolation/) covers it with a two-point line. This post is about what happens when you extrapolate from a regression.

## A regression on real height data

The CDC growth charts list the median height of boys in the United States for each month of age from 2 to 20. Pretend you only have ages 3 to 10. Each value is the CDC median for the month that starts at that birthday.

| Age (years) | Median height (cm) |
| --- | --- |
| 3 | 95.3 |
| 4 | 102.5 |
| 5 | 109.2 |
| 6 | 115.7 |
| 7 | 122.0 |
| 8 | 128.1 |
| 9 | 133.7 |
| 10 | 138.8 |

A least-squares line through these eight points is:

```
height ≈ 77.654 + 6.2321 × age
```

The fit looks excellent. R² is 0.998, and no point is more than 1.2 cm from the line. The full CDC table continues to age 20, so you can compare the predictions with the real medians.

| Age | Predicted (cm) | 95% prediction interval | CDC median (cm) | Miss (cm) |
| --- | --- | --- | --- | --- |
| 6.5 | 118.2 | 116.1 to 120.3 | 118.9 | −0.7 |
| 12 | 152.4 | 149.7 to 155.1 | 149.3 | +3.1 |
| 15 | 171.1 | 167.8 to 174.5 | 170.1 | +1.0 |
| 18 | 189.8 | 185.7 to 193.9 | 176.2 | +13.6 |

At 6.5, inside the data, the line misses by less than a centimetre. At 12 it is already too high, and the real median has slipped below the interval. At 18 it predicts a typical young man of almost 190 cm, 13.6 cm too tall.

The age 15 row looks fine, but only by luck. Boys grow more slowly than the line just before puberty and faster during it, so the real curve happens to come back near the line around 15 before flattening out. If 15 were the only age you checked, you'd have trusted the model.

The same exercise on the girls' table goes wrong sooner, because girls stop growing earlier. A line through ages 3 to 10 has an R² of 0.996 and predicts 190.6 cm at 18. The CDC median is 163.1 cm.

## Why the prediction interval didn't warn you

The interval does widen as you leave the data. It is ±2.1 cm at age 6.5 and ±4.1 cm at 18. The widening comes from the last term in the margin:

```
margin = t × s × √(1 + 1/n + (x₀ − x̄)² / Sxx)
```

Here x₀ is the age you're predicting for, x̄ is the mean age in the data (6.5), Sxx is the sum of squared distances from that mean (42), n is 8, and s is the residual standard error (0.81 cm). With 6 degrees of freedom, t is 2.447.

At 18 the margin works out as 2.447 × 0.81 × √(1 + 0.125 + 11.5² / 42) = 4.1 cm. The actual miss was more than three times that.

The formula takes the straight line as given. It allows for error in the slope and intercept, and for scatter around the line. It has no term for the line being the wrong shape, so read a prediction interval outside your data as a minimum. The heights here are also medians, which are far smoother than one child's measurements, and that makes the interval narrower still.

## A better fit didn't fix it

You could have spotted a problem before predicting anything. The residuals (actual minus predicted) at ages 3 to 10 are −1.1, −0.1, +0.4, +0.6, +0.7, +0.6, 0.0 and −1.2. They start negative, turn positive in the middle and end negative. Random scatter wouldn't line up like that. The data bends, and the line can't.

So fit a parabola. Its R² is 0.99996, and it lands within 0.1 cm of the CDC median at age 6.5. Here is what each model says further out:

| Age | Straight line (cm) | Parabola (cm) | CDC median (cm) |
| --- | --- | --- | --- |
| 12 | 152.4 | 148.6 | 149.3 |
| 15 | 171.1 | 161.0 | 170.1 |
| 18 | 189.8 | 170.6 | 176.2 |
| 40 | 326.9 | 157.4 | none (table ends at 20) |

The parabola wins at 12 and 18 and loses badly at 15, where it is 9 cm short. By age 40 the line has produced a man 3.3 metres tall, while the parabola has him shrinking since his late twenties. Both fit ages 3 to 10 with an R² above 0.997.

You can use this as a test on your own data. Fit two reasonable models and compare them at the point you want to predict. If they disagree by more than you can accept, your choice of model is deciding the answer, and you need data closer to the point.

## The 2156 Olympics prediction

In 2004, four researchers published a short letter in Nature with straight lines fitted to the winning times in the men's and women's Olympic 100 metres. The women's times had been falling faster. Extended forward, the lines crossed just before the 2156 Games, where the women's winner would run 8.079 seconds and the men's 8.098.

The University of Southampton's announcement gave the uncertainty as well: the crossover could come at any Games between 2064 and 2788. That is a window of more than 700 years around a single headline date.

The letter also predicted the next Games, which is a much shorter step. For Beijing in 2008 it gave 9.73 ± 0.144 seconds for men and 10.57 ± 0.232 for women. Usain Bolt won in 9.69, close to the middle of the range. Shelly-Ann Fraser won in 10.78, only just inside the slow end of hers.

Four years ahead, the lines were a usable guide. Over 152 years, they assume that nothing about human sprinting ever levels off. A line that falls forever eventually reaches zero seconds, so you know the straight-line shape has to fail somewhere. The past results can't tell you when.

## Hidden extrapolation with two or more inputs

With one input, you can spot extrapolation by comparing it with the smallest and largest values in your data. With two inputs that check isn't enough.

Say you model house prices from floor area and number of bedrooms. Your data runs from 50 to 250 m² and from 1 to 5 bedrooms. A 60 m² flat with 5 bedrooms is inside both ranges, yet you probably have no home like it, because small homes rarely have that many bedrooms. The model has never seen that combination, so its price is an extrapolation.

Plot one input against the other and mark the new case. If it lands in an empty area, treat the prediction as you would any other extrapolation. With more than two inputs a plot won't show everything, and statisticians use the leverage of the new point (its hat value) instead. A leverage larger than any in your original data means you've left the region your data covers.

## When extrapolation is reasonable

Before you rely on a prediction outside your data, ask these questions:

- How far past the edge is it? Compare the distance with the width of your data. Age 12 is 2 years past a 7-year range, and the line missed by 3 cm. Age 18 is 8 years past, and it missed by almost 14.
- Do you know why the pattern exists? A spring that follows Hooke's law gives you a reason to extend a straight line, up to the point where the spring deforms. A line that merely fits gives you none.
- Is there a limit the model ignores? Heights level off, percentages stop at 100 and race times can't reach zero.
- Can you test it? Hide your last few points, fit the model to the rest and predict the ones you hid. With the height data, fit ages 3 to 8 and see how far off you are at 9 and 10.
- Will new data arrive? A sales forecast you can revise every month carries less risk than a design you build once.

When you report the number, say how far outside the data it is and what you assumed would continue.

## Extrapolating from two points

The simplest version uses two readings. Your phone shows 80% battery at 9:00 and 52% at 11:00, so it loses 14 points an hour. Continue that line and it reaches 20% about 2.29 hours after 11:00, at roughly 1:17 p.m. If you keep using the phone the same way, that's a fair guess. If you start a video call at noon, it isn't.

You can run two-point problems in the [extrapolation calculator](/extrapolation-calculator/). For the battery level at 1 p.m., enter x₁ = 9, y₁ = 80, x₂ = 11, y₂ = 52 and target x = 13. You get 24, with an Extrapolated badge, because 13 is outside your two readings.

Two points can't show you a bend, so you get no residuals to check and no interval. If you have more readings, plot them all before you extend a line through any two.
