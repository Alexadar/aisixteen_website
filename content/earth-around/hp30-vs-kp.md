---
title: Hp30 vs Kp — how do you read the 30-minute index next to Kp?
description: Kp sums up three hours; Hp30 the last thirty minutes, with no ceiling at 9. How they are built, why they disagree during a storm, and what each disagreement means.
date: 2026-11-28
updated: 2027-01-01
answer: Both come from the same observatories and use the same 0 to 9 scale in thirds. Kp rates the largest disturbance in a 3-hour block, so one sharp burst holds the whole block high. Hp30 rates each half hour and is open-ended above 9. Hp30 above Kp means activity is building now; Hp30 below a storm-level Kp means the burst is over and the storm is easing.
---

Kp is the number every space weather report quotes, and NOAA's storm scale is defined on it. Its weakness is time: one value covers three hours. Hp30, published by GFZ Potsdam since 2022, measures the same thing every half hour. Read together, the two tell you not only how disturbed the field was, but whether it still is.

## How are Kp and Hp30 built?

Both start from the same network of 13 subauroral magnetic observatories. At each one, the quiet-day variation of the horizontal field is removed, and what is left is the disturbance. The difference is the window over which that disturbance is measured.

- **Kp** takes the range of the disturbance over each fixed 3-hour UT block (00–03, 03–06 and so on), converts it to a local K value on a quasi-logarithmic scale, and combines the stations into one planetary value. It is reported in thirds, from 0o to 9o: 28 levels, with 9o as the ceiling.
- **Hp30** does the same over every 30-minute window, and **Hp60** over every hour. The scaling was chosen so that, over many years, Hp30 values are distributed like Kp values, so a 5 means about the same degree of disturbance on both. Above 9 the Hpo scale simply continues.

| | Kp | Hp30 |
|---|---|---|
| Window | 3 hours | 30 minutes |
| Values per day | 8 | 48 |
| Scale | 0o to 9o in thirds, 28 levels | Same thirds, open-ended above 9 |
| Linear equivalent | ap | ap30 |
| Record begins | 1932 | 1995 |
| Storm scale defined on it | NOAA G1 to G5 | None |

## Why do the two disagree during a storm?

Because a range over three hours is set by its most disturbed moment. A 20-minute substorm burst inside a quiet block lifts that block's Kp as if the whole three hours had been disturbed. Hp30 shows the same burst in one or two half-hour values, and the quieter values around it.

That gives three patterns worth recognising.

**Hp30 above the current Kp.** Activity has started inside the current block or since the last Kp was issued. The next Kp is likely to come in higher. This is the earliest index-based sign that something is under way, and it is the moment to look at the solar wind's Bz.

**Hp30 falling while Kp stays high.** The burst that set the 3-hour value is over. Kp will keep showing a storm until its block closes, while the field may already be back below storm level. The Earth Around: Space Weather app words this case as "the storm is easing", for example: *Kp 5.3 over the last 3 hours; the faster 30-minute index has dropped to 4.7 — the storm is easing.* It is a statement about now, not a forecast: a new burst can follow.

**Both at 9.** Kp cannot go higher. Hp30 can, so it separates a 9o storm from a much stronger one and shows how long the peak lasted.

On a quiet day the two tell the same story, a few tenths apart.

![Earth Around on iPhone, panel at its third size: Kp 5.3, G1 Minor, Hp30 at 4.7 and the sentence that the storm is easing, above the solar wind readings and the Hp30 chart](/eartharound/ios/guide_hp30.webp "Kp says the last three hours reached a G1 storm; Hp30 says the field has already dropped below it.")

## How are the values written?

Both indices use thirds. Decimal displays convert them: 5− is 4.67, 5o is 5.00, 5+ is 5.33. So "Kp 5.3" is 5+ and "Hp30 4.7" is 5−, which is below the G1 threshold of 5o.

The linear equivalents matter whenever you average. ap and ap30 are in units of about 2 nT: 4o is 27, 5o is 48, 6o is 80, 7o is 132, 8o is 207 and 9o is 400. The daily Ap is the mean of a day's eight ap values. Averaging Kp itself, a logarithmic number, understates a storm day.

## Can I use Hp30 with the NOAA G scale?

Not officially. NOAA's G1 to G5 levels are defined on Kp only, and there is no published G scale for Hp30. Because Hp30 is scaled to Kp's distribution, an Hp30 of 5 or more marks storm-level disturbance in the same sense, and Earth Around draws a reference line at 5 on its Hp30 chart. The storm level it names, G1 and up, always comes from Kp.

## Which one should you watch?

- **For "is a storm on now?"**: Hp30, then the solar wind. Kp tells you about the last block.
- **For "how big was it?"**: Kp and its G level, which is how storms are reported and compared, and Hp30 above 9 for the extremes.
- **For tonight's aurora**: NOAA's 3-day Kp forecast and view line in the afternoon, Hp30 and Bz after dark. See [how to tell whether the aurora will be visible tonight](/earth-around/blog/will-the-aurora-be-visible-tonight/).

## Where does Earth Around fit?

[Earth Around](/earth-around/) keeps Kp as the headline, with its G level, and shows Hp30 next to it with an arrow for its trend. Pull the Earth panel up to its third size for the Hp30 chart over 1, 3 or 7 days and the Kp bar chart with NOAA's 3-day forecast as faded bars; tap either chart and the 3D scene moves to that moment. The data come live from GFZ and NOAA, and the age of each reading is shown. Background on the scales: [what Kp and the NOAA G, R and S scales mean](/earth-around/blog/kp-index-and-noaa-g-scale/).

## Frequently asked questions

### Is Hp30 more accurate than Kp?

No. It measures the same disturbance with a shorter window, so it has better time resolution, not better accuracy. Kp remains the standard for reporting storms.

### Can Hp30 be higher than 9?

Yes. The Hpo indices are open-ended, so values above 9 occur in the most intense storms, where Kp stops at 9o.

### Why does Kp still show a storm when Hp30 is low?

Kp covers three hours and is set by the most disturbed moment in them. If a burst early in the block has ended, Hp30 drops at once, while Kp keeps the storm level until the block closes.

### Is there a G scale for Hp30?

No. NOAA's G scale is defined on Kp. Hp30 is scaled to resemble Kp, so 5 and above is storm-level disturbance in the same sense, but the official level comes from Kp.

## Sources

- Yamazaki et al., "Geomagnetic Activity Index Hpo", *Geophysical Research Letters*, 2022: [doi.org/10.1029/2022GL098860](https://doi.org/10.1029/2022GL098860)
- Matzka et al., "The Geomagnetic Kp Index and Derived Indices of Geomagnetic Activity", *Space Weather*, 2021: [doi.org/10.1029/2020SW002641](https://doi.org/10.1029/2020SW002641)
- GFZ Helmholtz Centre for Geosciences, Kp and Hpo index data and documentation: [kp.gfz.de](https://kp.gfz.de/en/)
- NOAA Space Weather Prediction Center, NOAA Space Weather Scales: [swpc.noaa.gov/noaa-scales-explanation](https://www.swpc.noaa.gov/noaa-scales-explanation)
