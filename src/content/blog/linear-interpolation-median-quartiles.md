---
title: "Linear Interpolation for Median, Quartiles and Percentiles"
description: "Find the median, quartiles and any percentile of grouped data by linear interpolation, with one worked table and the mistakes that cost marks."
published: 2026-12-12
sources:
  - label: "Microsoft Support: PERCENTILE.INC function"
    url: "https://support.microsoft.com/en-us/office/percentile-inc-function-680f9539-45eb-410b-9a5e-c1355e5fe2ed"
  - label: "NumPy manual: numpy.percentile and its interpolation methods"
    url: "https://numpy.org/doc/stable/reference/generated/numpy.percentile.html"
---

To find the median of grouped data, work out which class holds the middle value, then move through that class in proportion to how many values you still need. The formula is:

```
median ≈ L + ((n/2 − CF) / f) × w
```

L is the lower boundary of the median class, n is the total count, CF is the cumulative frequency before that class, f is the frequency inside it, and w is its width. Swap n/2 for n/4 and you have the lower quartile. Swap it for 3n/4 and you have the upper quartile.

You need this because a frequency table throws away the original values. You know 24 people landed somewhere between 20 and 30, but you don't know where. Interpolation fills that gap by assuming they are spread evenly across the class.

## The data

This made-up survey asked 80 people how long their trip to work takes. The cumulative column is the one you'll use.

| Time (minutes) | Frequency | Cumulative frequency |
| --- | --- | --- |
| 0 to 10 | 6 | 6 |
| 10 to 20 | 12 | 18 |
| 20 to 30 | 24 | 42 |
| 30 to 40 | 20 | 62 |
| 40 to 50 | 12 | 74 |
| 50 to 60 | 6 | 80 |

## Finding the median

1. Half of 80 is 40, so you are looking for the 40th value.
2. Read down the cumulative column. It reaches 18 by the end of the 10 to 20 class and 42 by the end of the 20 to 30 class, so the 40th value is in the 20 to 30 class.
3. You need 40 − 18 = 22 more values out of the 24 in that class, which is 22/24 = 0.9167 of the way through.
4. The class is 10 minutes wide, so the median is 20 + 0.9167 × 10 = 29.17 minutes.

The answer sits close to the top of its class, and it should. The class ends at the 42nd value and you wanted the 40th.

## Finding the quartiles

The lower quartile is at 80 / 4 = 20. That is also in the 20 to 30 class, but only 2 values in:

```
Q1 = 20 + ((20 − 18) / 24) × 10 = 20.83 minutes
```

The upper quartile is at 3 × 80 / 4 = 60. The cumulative count is 42 at 30 minutes and 62 at 40 minutes, so this time you use the 30 to 40 class:

```
Q3 = 30 + ((60 − 42) / 20) × 10 = 39.00 minutes
```

The interquartile range is 39.00 − 20.83 = 18.17 minutes. Recalculate L, CF and f each time you change class. Carrying the median's values into the Q3 line is an easy mistake, because the layout looks the same.

## Any other percentile

For the 90th percentile, use 0.90 × 80 = 72. The cumulative count passes 72 in the 40 to 50 class, so P90 = 40 + ((72 − 62) / 12) × 10 = 48.33 minutes. Nine in ten people in the survey get to work in about 48 minutes or less.

You can also run it the other way. What share of people travel for under 35 minutes? 35 is halfway through the 30 to 40 class, so count half of its 20 people: 42 + 10 = 52. That is 52 out of 80, or 65%.

## Doing it in the calculator

This is ordinary [linear interpolation](/linear-interpolation-calculator/) with the cumulative count as x and the class boundary as y. For the median, enter the two ends of the median class:

- x₁ = 18 and y₁ = 20
- x₂ = 42 and y₂ = 30
- target x = 40

The result is 29.1666666667, with the slope and each step written out. If you draw a cumulative frequency graph with straight lines between the points, this is the value you would read off it at a height of 40.

## Mistakes that cost marks

### Using the printed class limits when there are gaps

If the classes read 10 to 19, 20 to 29 and 30 to 39 for times rounded to the nearest minute, the 20 to 29 class really runs from 19.5 to 29.5. Use L = 19.5 and w = 10. Using 20 and 9 gives a different, wrong answer. Ages are an exception: someone who says 29 could be a day short of 30, so that class runs from 20 to 30.

### Using (n + 1) / 2

That rule finds the middle item in a list of separate values. With grouped data you are working with a continuous scale, and n/2 is the usual choice. Here, 40.5 would give 29.38 in place of 29.17. Follow your course if it says otherwise, and use the same rule for the quartiles.

### Putting the class's own cumulative frequency in for CF

CF is the total before the class, so it is 18 here. Put in 42 and you get a negative fraction and a median below 20, outside the class you picked.

### Assuming every class has the same width

Check w each time. Many tables finish with a wide class such as 60 to 100. If the last class is open, like "60 and over", you can't interpolate inside it at all, because it has no upper boundary.

## Percentiles of an ordinary list

When you still have the raw values, you interpolate between neighbours in the sorted list. Software doesn't agree on where to start. Take these eight values:

```
12, 15, 17, 20, 24, 31, 36, 40
```

Excel's PERCENTILE.INC and NumPy's default both put the percentile at position p × (n − 1) + 1. For the lower quartile that is 0.25 × 7 + 1 = 2.75, three quarters of the way from the 2nd value to the 3rd: 15 + 0.75 × 2 = 16.5.

PERCENTILE.EXC uses p × (n + 1), which is 0.25 × 9 = 2.25. That is a quarter of the way along the same gap: 15 + 0.25 × 2 = 15.5.

Neither one is an error. They are two accepted definitions, and the difference shrinks as the list gets longer. If your answer doesn't match a classmate's or a textbook's, check which rule each of you used before you go hunting for an arithmetic slip.

## How much to trust the answer

The estimate is only as good as the "spread evenly" assumption. Commute times might bunch at 20 and 25 minutes because people round their answers, and nothing in the table would show it. What you do know for certain is that the median lies inside its class, so 29.17 can't be more than 9.17 minutes out here. Narrower classes tighten that limit.

Give the result as an estimate, and round it to suit the data. "About 29 minutes" is fair for a survey like this one. For more problems in this style, see the [worked interpolation examples](/interpolation-examples/).
