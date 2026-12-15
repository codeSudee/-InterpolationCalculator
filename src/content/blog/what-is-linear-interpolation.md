---
title: "What Is Linear Interpolation? A Plain Explanation"
description: "Linear interpolation estimates a value between two known points with a straight line. Here's the idea, the formula, and when it's exact or slightly off."
published: 2026-12-15
---

Linear interpolation is a way to estimate a value between two known points by assuming they're joined by a straight line. You find how far your target sits between the two known inputs, as a fraction, and move the same fraction of the way between the two outputs.

That's the whole idea. The rest of this post is about why it works, how to write it, and the cases where it's exact, close enough, or plain wrong.

## The idea in one example

You're on a road trip. At 2:00 p.m. you pass mile marker 120. At 3:30 p.m. you pass mile marker 210. Where were you at 2:40?

2:40 is 40 minutes into a 90-minute stretch, so it's 40/90 of the way along in time. If you drove at a steady speed, you were also 40/90 of the way along the road. The road covered 90 miles, so:

```
120 + (40/90) × 90 = 160
```

You were near mile marker 160. You didn't need to know your speed or draw a graph. You only needed two facts and the assumption that nothing changed suddenly between them.

## The formula, written two ways

Most textbooks give it in this form, which reads as "start at the first value and add the slope times the distance":

```
y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)
```

Programmers and animators usually write it with a fraction t that runs from 0 to 1:

```
t = (x − x₁) / (x₂ − x₁)
y = (1 − t) × y₁ + t × y₂
```

The second form shows something the first hides. The answer is a weighted average of the two known values. When t is 0 you get all of y₁. When t is 1 you get all of y₂. At t = 0.5 you get the plain average. The closer your target is to one point, the more that point counts.

The two forms always give the same number on paper. The [interpolation formula page](/interpolation-formula/) derives both.

## When linear interpolation is exact

If the true relationship between x and y really is a straight line, linear interpolation isn't an estimate at all. It's the right answer.

Temperature conversion is a good example. A chart might list 20 °C as 68 °F and 30 °C as 86 °F. Interpolate for 25 °C and you get 68 + 0.5 × 18 = 77 °F, which is exactly right. Celsius and Fahrenheit are related by a straight line, so the line between any two points on the chart is the real relationship.

The same goes for the road trip if the car truly held one speed, for converting currencies at a fixed rate, and for any unit conversion without an offset that changes.

## When it's slightly off

Most real data curves. Then the straight line is a chord across the curve, and the estimate is a little too high or too low.

Take $1,000 invested at 7% a year, compounded yearly. A table shows:

| Years | Balance |
| --- | --- |
| 10 | $1,967.15 |
| 11 | $2,104.85 |

Halfway between gives $2,036.00. The true value of 1,000 × 1.07^10.5 is $2,034.84, so the straight line is $1.16 too high. It's too high because compound growth curves upward, and a chord across an upward curve always sits above it. For a curve that bends the other way, like a hill or a sine wave rising to its peak, the chord sits below and the estimate comes out low.

An error of 0.06% is nothing to worry about here. It grows quickly with the gap between your two points, though. Roughly speaking, doubling the gap makes the error about four times bigger, which is why you should always use the two nearest points in a table. The [accuracy guide](/linear-interpolation-error/) works through the error bound properly.

## When it's the wrong tool

Linear interpolation assumes the change between two points is smooth and gradual. A few kinds of data break that assumption completely.

- **Steps and brackets.** Postage, tax brackets and parking fees jump from one value to the next. If a 1 kg parcel costs $8 and a 2 kg parcel costs $12, a 1.5 kg parcel doesn't cost $10. It costs whatever the 2 kg band costs.
- **Categories.** You can't interpolate between "red" and "blue", or between Tuesday's menu and Wednesday's.
- **Data that grows by a factor.** If each row is ten times the one before, as with sound intensity or earthquake energy, a straight line badly overshoots. Use [logarithmic interpolation](/logarithmic-interpolation-calculator/) instead.
- **Targets outside the two points.** Going past your data is extrapolation, and the risks are different. See [what extrapolation means](/blog/what-is-extrapolation-in-statistics/).

## Where you see it every day

### Games and animation

When a character slides smoothly from one spot to another, the game is usually computing the t form of the formula every frame, with t creeping up from 0 to 1. Game engines call this function lerp, short for linear interpolation. Animation tools do the same between key poses.

One quirk catches programmers out. The two forms of the formula are equal in exact arithmetic but not always in floating point. In Python or JavaScript, `0.3 + 1.0 * (0.9 - 0.3)` gives `0.9000000000000001`, not `0.9`. The weighted-average form `(1 - t) * a + t * b` lands exactly on b when t is 1, which matters when code checks whether an animation has finished.

### Resizing images

When you stretch a photo to twice its width, new pixels have to appear between the old ones. With linear interpolation, a new pixel a quarter of the way from a pixel of brightness 40 to one of brightness 200 gets 40 + 0.25 × 160 = 80. Doing this across both width and height is [bilinear interpolation](/bilinear-interpolation-calculator/), the default in a lot of image software.

### Tables and charts

Engineers read steam and material tables this way, students read statistical tables, and accountants read rate tables. Every time a value falls between two printed rows, linear interpolation is the standard move. The [how to interpolate](/how-to-interpolate/) guide walks through it as four steps.

### Statistics

Many percentile and median calculations interpolate between neighbouring data values. The [grouped median and quartiles post](/blog/linear-interpolation-median-quartiles/) shows how.

## Working it out in the calculator

To check the compound interest example, open the [linear interpolation calculator](/linear-interpolation-calculator/) and enter:

- x₁ = 10 and y₁ = 1967.15
- x₂ = 11 and y₂ = 2104.85
- target x = 10.5

It returns 2036 and shows the slope, $137.70 per year, along with each step. Try a target of 10.25 next. The result, 2001.575, is a quarter of the way along, which you can confirm in your head: a quarter of $137.70 is about $34.43.

If you remember one thing, make it the fraction. Find how far along the gap your target sits, move the same fraction between the two values, and you've done linear interpolation, whatever the formula looks like on the page.
