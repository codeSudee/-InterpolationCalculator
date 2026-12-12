---
title: "IRR by Linear Interpolation: Formula and Worked Example"
description: "Estimate an IRR by hand from two NPVs. The interpolation formula, a full worked example, and why a wide gap between rates can flip the decision."
published: 2026-12-12
sources:
  - label: "Microsoft Support: IRR function"
    url: "https://support.microsoft.com/en-us/office/irr-function-64925eaa-9988-495b-b290-3ad0c163c1bc"
---

The internal rate of return is the discount rate that makes a project's net present value zero. To estimate it by hand, calculate the NPV at a low rate and at a high rate, then interpolate to the point where the NPV would be zero:

```
IRR ≈ r₁ + (NPV₁ / (NPV₁ − NPV₂)) × (r₂ − r₁)
```

r₁ is the lower rate with its NPV₁, and r₂ is the higher rate with its NPV₂. Pick the rates so that NPV₁ is positive and NPV₂ is negative. The zero you want is then somewhere between them.

## Worked example

A machine costs $50,000 today and is expected to bring in $14,000, $16,000, $18,000 and $17,000 over the next four years. Start with a guess of 10%, then try 12%.

| Year | Cash flow | Present value at 10% | Present value at 12% |
| --- | --- | --- | --- |
| 0 | −50,000 | −50,000.00 | −50,000.00 |
| 1 | 14,000 | 12,727.27 | 12,500.00 |
| 2 | 16,000 | 13,223.14 | 12,755.10 |
| 3 | 18,000 | 13,523.67 | 12,812.04 |
| 4 | 17,000 | 11,611.23 | 10,803.81 |
| NPV | | 1,085.31 | −1,129.05 |

Each present value is the cash flow divided by (1 + r) to the power of the year. If you use four-figure discount factors from a printed table, your NPVs will differ from these by a dollar or so, which barely moves the IRR.

The NPV changes sign between 10% and 12%, so the IRR is in that range. Put the numbers in:

1. NPV₁ − NPV₂ = 1,085.31 − (−1,129.05) = 2,214.36
2. 1,085.31 / 2,214.36 = 0.4901
3. 0.4901 × (12 − 10) = 0.98
4. IRR ≈ 10 + 0.98 = 10.98%

The exact figure, solved by computer, is 10.96%. Two hundredths of a point is close enough for an exam or a first look at a project.

Watch the minus sign in step 1. Subtracting a negative NPV adds it, so the bottom of the fraction is the full distance between the two NPVs. If you write 1,085.31 − 1,129.05 instead, the fraction comes out as about −24.8 and the IRR lands near −40%, which is an obvious sign that something went wrong.

## Doing it in the calculator

You know the NPV you want, which is zero, and you're looking for the rate. So the NPV goes in as x and the rate goes in as y. In the [linear interpolation calculator](/linear-interpolation-calculator/), enter:

- x₁ = 1085.31 and y₁ = 10
- x₂ = −1129.05 and y₂ = 12
- target x = 0

The answer is y = 10.98, and the steps show the slope in percentage points per dollar of NPV. Swapping the columns like this is called [inverse interpolation](/inverse-interpolation-calculator/).

## Why the two rates should be close together

NPV doesn't fall in a straight line as the rate rises. For a project with one cost up front and income afterwards, it follows a curve that gets flatter. A straight line drawn between two points on that curve sits above it, so it reaches zero too late and the estimated IRR comes out too high. The wider the gap between your rates, the worse it gets. Here is the same machine with four different pairs:

| Rates used | Estimated IRR | Too high by |
| --- | --- | --- |
| 10% and 12% | 10.98% | 0.02 points |
| 10% and 15% | 11.03% | 0.07 points |
| 5% and 20% | 11.92% | 0.96 points |
| 0% and 30% | 14.70% | 3.73 points |

Now suppose the company needs at least 11%. The NPV at 11% is −$41.56, so the project narrowly misses. The 10% and 12% pair gets that right. The other three pairs all put the IRR above 11% and would have you accept it. When your estimate lands near the required rate, calculate the NPV at that rate directly. It answers the accept or reject question without any interpolation.

## Getting a better estimate

Use your first answer to choose a tighter pair. The first pass gave 10.98%, so try 11%, where the NPV is −41.56. Interpolating between 10% and 11% gives:

```
10 + (1,085.31 / (1,085.31 + 41.56)) × 1 = 10.963%
```

The exact value is 10.9625%, so one extra NPV took the error below a thousandth of a point. This is the same idea a spreadsheet uses when it repeats the calculation until the answer stops moving. In Excel or Google Sheets, put the five cash flows in A1:A5 and enter `=IRR(A1:A5)` to check your work.

## What if both NPVs are positive?

The formula still gives a number, but now you are [extrapolating](/interpolation-vs-extrapolation/) past your two rates. With 5% (NPV 7,380.82) and 10% (NPV 1,085.31), it returns 10.86%. That is a little low, because the line keeps falling at its old pace while the real curve flattens out.

It's a fair way to choose your next guess. For the final answer, raise the rate until the NPV turns negative, then interpolate between the last two. If both NPVs are negative, go the other way and lower the rate.

## When the method misleads you

Some projects have a second large cost at the end, such as clearing a mine site. Their cash flows change sign more than once, and the NPV can cross zero at two different rates. Interpolation will find whichever crossing sits between the rates you picked and give no hint that another one exists. Excel's IRR function behaves the same way and may return a different answer when you change its starting guess. For those projects, work out the NPV at a range of rates and look at the whole pattern, or make the decision on NPV alone.

An IRR is also a percentage, so it says nothing about size. Over one year at a 10% discount rate, a 20% return on $1,000 has an NPV of about $91, while a 12% return on $100,000 has an NPV of about $1,818. Courses usually tell you to rank competing projects by NPV and quote the IRR next to it.

The example here is for learning the method and the figures are made up. It isn't advice about a real investment.
