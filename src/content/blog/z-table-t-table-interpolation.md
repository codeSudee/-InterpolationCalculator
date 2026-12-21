---
title: "How to Interpolate a Z Table or T Table (With Error Checks)"
description: "Read z values between table rows, find z for 0.95 or 0.99, and get t critical values for a df that isn't listed, with errors measured against exact values."
published: 2026-12-21
sources:
  - label: "Microsoft Support: NORM.S.DIST function"
    url: "https://support.microsoft.com/en-us/office/norm-s-dist-function-1e787282-3832-4520-a9ae-bd2a8d99ba88"
  - label: "Microsoft Support: NORM.S.INV function"
    url: "https://support.microsoft.com/en-us/office/norm-s-inv-function-d6d556b4-ab7f-49cd-b526-5a20918452b1"
  - label: "Microsoft Support: T.INV.2T function"
    url: "https://support.microsoft.com/en-us/office/t-inv-2t-function-ce72ea19-ec6c-4be7-bed2-b9baf2264f17"
  - label: "Python documentation: statistics.NormalDist"
    url: "https://docs.python.org/3/library/statistics.html"
---

A printed z table lists z in steps of 0.01, and a t table jumps from df = 40 to 60 to 120. When your value falls between two rows, you interpolate: find how far your value sits between the two printed rows, then move the same fraction of the way between their table entries.

```
answer = y₁ + ((x − x₁) / (x₂ − x₁)) × (y₂ − y₁)
```

For a z table, x is z and y is the cumulative probability. For a t table, x is the degrees of freedom (or better, 1/df, as you'll see below) and y is the critical value. Every exact value quoted on this page was computed in Python with `statistics.NormalDist` and `scipy.stats.t`, so you can see how much the shortcut costs.

## Reading a z value between two rows

Say you need the cumulative probability for z = 1.645. The standard normal table gives:

| z | Φ(z) |
| --- | --- |
| 1.64 | 0.9495 |
| 1.65 | 0.9505 |

1.645 is half of the way from 1.64 to 1.65, so the fraction is (1.645 − 1.64) / 0.01 = 0.5. Move half of the way between the probabilities:

```
Φ(1.645) ≈ 0.9495 + 0.5 × (0.9505 − 0.9495) = 0.9500
```

The exact value is 0.950015. Your answer matches it to four decimals, which is all the table offers anyway.

That holds across the table. Here are three more z values that need a third decimal:

| z | Table rows | Interpolated Φ(z) | Exact Φ(z) |
| --- | --- | --- | --- |
| 0.674 | 0.67 → 0.7486, 0.68 → 0.7517 | 0.74984 | 0.74984 |
| 1.282 | 1.28 → 0.8997, 1.29 → 0.9015 | 0.90006 | 0.90008 |
| 2.326 | 2.32 → 0.9898, 2.33 → 0.9901 | 0.98998 | 0.98999 |

The normal curve bends very little over a step of 0.01, so a straight line between neighbouring rows is almost exact. The errors here are at most two hundred-thousandths. Rounding in the table itself (each entry is rounded to four decimals) causes more error than the straight-line assumption does.

## Finding z for a given probability

The reverse question comes up more often: which z leaves 95% of the area to its left? Now you search the body of the table for the probability, and the z values become the answer. This is [inverse interpolation](/inverse-interpolation-calculator/), with the columns swapped.

For 0.95, the table shows 0.9495 at z = 1.64 and 0.9505 at z = 1.65. The fraction is (0.95 − 0.9495) / (0.9505 − 0.9495) = 0.5, so z ≈ 1.645. The exact value is 1.64485, which is why textbooks print 1.645.

For 0.975 you don't need to interpolate at all. The table shows exactly 0.9750 at z = 1.96, and the exact value is 1.95996.

| Probability | Rows it falls between | Interpolated z | Exact z |
| --- | --- | --- | --- |
| 0.90 | 0.8997 (1.28), 0.9015 (1.29) | 1.2817 | 1.2816 |
| 0.95 | 0.9495 (1.64), 0.9505 (1.65) | 1.6450 | 1.6449 |
| 0.99 | 0.9898 (2.32), 0.9901 (2.33) | 2.3267 | 2.3263 |

The 0.99 row is the weakest. Out in the tail the probabilities only change by 0.0003 between rows, so the four-decimal rounding takes a bigger share of the gap. An error of 0.0004 in z still disappears once you round to 2.326, the value most courses use.

## T critical values for an unlisted df

Most t tables print every df up to 30, then 40, 60, 120 and ∞. With a sample of 46 you have df = 45, and with 76 you have df = 75. Neither has a row.

Take the two-tailed 0.05 column (the 0.975 quantile). The table values you need are:

| df | t (two-tailed 0.05) | 1/df |
| --- | --- | --- |
| 40 | 2.021 | 0.025000 |
| 60 | 2.000 | 0.016667 |
| 120 | 1.980 | 0.008333 |
| ∞ | 1.960 | 0 |

### Plain linear interpolation in df

For df = 45, you are 5/20 = 0.25 of the way from 40 to 60:

```
t ≈ 2.021 + 0.25 × (2.000 − 2.021) = 2.016
```

For df = 75, you are 15/60 = 0.25 of the way from 60 to 120, which gives 1.995.

### Interpolation in 1/df

The t critical value behaves roughly like 1.96 plus a term proportional to 1/df. Plotted against 1/df, the table values fall close to a straight line. Against df itself they curve, falling fast at first and then flattening. So textbooks recommend using 1/df as x.

For df = 45, 1/45 = 0.022222. The fraction is (0.025000 − 0.022222) / (0.025000 − 0.016667) = 1/3:

```
t ≈ 2.021 + (1/3) × (2.000 − 2.021) = 2.014
```

For df = 75, 1/75 = 0.013333 and the fraction is (0.016667 − 0.013333) / (0.016667 − 0.008333) = 0.4, so t ≈ 2.000 + 0.4 × (1.980 − 2.000) = 1.992.

### How the two methods compare

| df | Linear in df | Linear in 1/df | Exact | Error, df | Error, 1/df |
| --- | --- | --- | --- | --- | --- |
| 35 (two-tailed 0.05) | 2.0315 | 2.0300 | 2.0301 | +0.0014 | −0.0001 |
| 45 (two-tailed 0.05) | 2.0158 | 2.0140 | 2.0141 | +0.0016 | −0.0001 |
| 75 (two-tailed 0.05) | 1.9950 | 1.9920 | 1.9921 | +0.0029 | −0.0001 |
| 90 (two-tailed 0.05) | 1.9900 | 1.9867 | 1.9867 | +0.0033 | 0.0000 |
| 45 (two-tailed 0.01) | 2.6930 | 2.6893 | 2.6896 | +0.0034 | −0.0003 |
| 75 (two-tailed 0.01) | 2.6493 | 2.6428 | 2.6430 | +0.0063 | −0.0002 |

Interpolating in df lands too high in every row, because the real curve sags below the straight line between rows. The error grows with the gap between rows (60 to 120 is worse than 40 to 60) and with smaller significance levels. Interpolating in 1/df cuts the error by a factor of ten or more, down to the size of the three-decimal rounding in the table.

The 1/df method also handles df beyond 120, where linear interpolation in df has nothing to work with because the next row is ∞. Since 1/∞ = 0, df = 200 sits at 1/200 = 0.005, which is 0.4 of the way from 1/120 to 0. That gives 1.980 + 0.4 × (1.960 − 1.980) = 1.972. The exact value is 1.9719.

## When the error matters

An error of 0.002 sounds harmless, and for a confidence interval it is. With df = 45 it widens the interval by less than a tenth of a percent.

It matters when your test statistic lands right on the boundary. Suppose a two-tailed test with df = 45 gives t = 2.015. The exact critical value is 2.0141, so you reject at the 5% level (the exact p-value is 0.0499). Linear interpolation in df gives 2.016 and tells you not to reject. The 1/df method gives 2.014 and agrees with the exact answer.

If your course wants a quick, safe choice instead, many instructors accept using the row with the smaller df (df = 40 for df = 45). Its critical value is larger, so you'll never reject when the exact test wouldn't. Check what your course expects before relying on it.

## Doing it in the calculator

Open the [interpolation calculator](/) and stay on the Linear tab. The result updates as you type.

For Φ(1.645), enter x₁ = 1.64, y₁ = 0.9495, x₂ = 1.65, y₂ = 0.9505 and target x = 1.645. You get 0.95.

For z at a probability of 0.99, swap the roles: x₁ = 0.9898, y₁ = 2.32, x₂ = 0.9901, y₂ = 2.33 and target x = 0.99. You get about 2.3267.

For df = 75 by the 1/df method, type the reciprocals as decimals: x₁ = 0.0166667, y₁ = 2.000, x₂ = 0.0083333, y₂ = 1.980 and target x = 0.0133333. You get 1.992. Give the reciprocals at least six decimals, or the rounding will start to show in the third decimal of the answer.

## Check your answer

Three quick checks catch most slips:

- Your answer must sit between the two table values you used. A t critical value for df = 45 has to be between 2.000 and 2.021.
- The t value for any df must be larger than the z value for the same tail area (1.960 for two-tailed 0.05). If it isn't, you probably read the wrong column.
- A one-tailed 0.05 column and a two-tailed 0.05 column give different numbers (1.679 and 2.014 at df = 45). Check which one the question asks for.

The [linear interpolation error guide](/linear-interpolation-error/) explains why the straight-line error grows with curvature and with the gap between rows, which is the same effect you saw in the df table.

## When to use software instead

If you have a spreadsheet, skip the table. These are the Excel functions, and Google Sheets uses the same names:

- `=NORM.S.DIST(1.645, TRUE)` returns the cumulative probability for z, 0.950015.
- `=NORM.S.INV(0.99)` returns z for a left-tail probability, 2.326348.
- `=T.INV.2T(0.05, 45)` returns the two-tailed critical value for df = 45, 2.014103.

In Python, `NormalDist().inv_cdf(0.95)` from the standard library `statistics` module gives 1.644854, and `scipy.stats.t.ppf(0.975, 45)` gives the same 2.014103 as the Excel call.

Tables and interpolation still earn their place in exams where only a printed table is allowed, and as a sanity check on a number a program gives you.
