---
title: How do you convert a true course to magnetic?
description: The true-to-magnetic rule, variation versus deviation, why chart roses go stale, and worked WMM2025 examples for San Francisco, Boston and the agonic line.
date: 2026-12-08
answer: To convert a true course to magnetic, subtract easterly variation and add westerly variation. At the Golden Gate the World Magnetic Model 2025 gives 12.82° E for 15 January 2027, so 235 T becomes 222.2 M. Variation changes with place and with time, so take it from a current model or a recently corrected chart, then apply the vessel's own deviation to get a compass course.
---

To go from true to magnetic, subtract easterly variation and add westerly variation: "east is least, west is best." Going from magnetic back to true, reverse the signs. The arithmetic is trivial. The work is in using a variation that is correct for your position and for the present year.

![Marine Nav declination screen at San Francisco showing 12.84 degrees east variation from WMM2025](/marinenav/ios/screenshot_04.webp "Marine Nav: magnetic variation from the World Magnetic Model 2025, computed on the device.")

## What is the difference between variation and deviation?

**Variation** is the angle between true north and magnetic north at a given place and date. It is a property of the Earth's field and is the same for every vessel there. Geomagnetic sources call it **declination**, which is the same quantity under another name.

**Deviation** is the error of a particular compass caused by the vessel's own iron and electrical equipment. It changes with the vessel's heading and is read from that vessel's deviation card.

The order of working is fixed. Apply variation to a true course to get magnetic. Apply deviation to the magnetic course to get the compass course. No chart or model can supply deviation.

## What is the rule for true to magnetic?

Going from true to magnetic:

- Easterly variation: subtract.
- Westerly variation: add.

Going from magnetic to true, do the opposite.

Many sources sign variation with east positive and west negative. With that convention the rule becomes one line: magnetic = true − variation. A westerly value is negative, so subtracting it adds.

If the result is below 000 or above 360, add or subtract 360.

## How does it work with real numbers?

These values are from the World Magnetic Model 2025 for 15 January 2027.

| Place | Position | Variation | True | Magnetic |
|---|---|---|---|---|
| Golden Gate, San Francisco | 37°48.7′N 122°28.7′W | 12.82° E | 235 T | 222.2 M |
| Boston Harbor | 42°21.5′N 071°03.0′W | 13.91° W | 095 T | 108.9 M |
| Off Louisiana | 29°18.0′N 092°33.6′W | 0.00° | any | same |

**Golden Gate.** The ebb's set there is 235 T. Variation is 12.82° E, so subtract: 235 − 12.8 = 222.2 M. A helmsman stemming that ebb on a steering compass is working with 222, not 235.

**Boston Harbor.** Variation is 13.91° W, so add: 95 + 13.9 = 108.9 M. With the signed form, variation is −13.91°, and 95 − (−13.91) gives the same figure.

The two harbors are on opposite sides of the zero line. Applying the wrong sign at either one puts the course wrong by twice the variation. At Boston that is 27.8°.

## Why do chart compass roses go stale?

The Earth's field changes slowly and continuously. This is called secular change. A compass rose prints the variation for a stated year together with an annual rate of change. The printed variation is correct only for that year, and the rate is itself a forecast made when the chart was compiled.

Applying the annual change across many years extends a prediction beyond what it was meant to cover. An old chart, or a chart image that has not been updated, can therefore carry a variation that no longer matches the field.

The remedy is a current geomagnetic model evaluated for today's date and your actual position. Use the compass rose as a cross-check.

## What is the World Magnetic Model?

The World Magnetic Model (WMM) is the standard model of the Earth's main magnetic field for navigation. It is produced jointly by NOAA's National Centers for Environmental Information and the British Geological Survey. The current edition, WMM2025, is valid from 2025 to 2030, after which a new edition replaces it.

For a latitude, longitude and date the model returns the full field, not only variation. For the Golden Gate position on 15 January 2027 it gives:

- Variation 12.82° E.
- Inclination (dip of the field below horizontal) 61.05°.
- Horizontal intensity H 22,895 nT.
- Total field 47,304 nT.

These are consistent with each other. H is the total field multiplied by the cosine of the inclination. 47,304 nT × cos 61.05° comes to about 22,900 nT, which agrees with the model's 22,895 nT within the rounding of the inclination.

H is the component that matters to a steering compass, because it is the horizontal part of the field that swings the card.

## What is the agonic line?

The agonic line is the line along which variation is zero, so true and magnetic north agree. One such line crosses the Gulf coast of the United States.

At 29°18.0′N 092°33.6′W, off Louisiana, WMM2025 gives a variation of 0.00° for 15 January 2027. More exactly it is −0.002°, which is two thousandths of a degree west. Move 0.1° of longitude east and the variation is 0.06° W.

Variation is westerly east of the line and easterly west of it, which is why Boston adds and San Francisco subtracts. The line moves with secular change, so its position on an older chart is also out of date.

## Where does the compass stop being reliable?

Near the magnetic poles the field points steeply downward and its horizontal component becomes weak. The compass card has little to align it and the heading wanders.

The WMM documentation defines two zones by horizontal intensity:

- **Blackout zone:** H below 2,000 nT. The compass should not be relied on.
- **Caution zone:** H below 6,000 nT. The compass may be inaccurate and needs care.

For comparison, the Golden Gate's H of 22,895 nT is far above both thresholds.

## Where does Marine Nav fit?

[Marine Nav: Tides & Currents](/marine-nav/) has the World Magnetic Model 2025 built in and works without a connection. For a position and date it gives magnetic declination (variation) with inclination and field strength, converts a true heading to magnetic, and warns near the poles where the compass is unreliable. The figures in this article are WMM2025 values that the app reproduces. It also carries declination on its watch app. It does not know your vessel's deviation, which still comes from your own deviation card. It is an aid to planning, not a substitute for official tables, charts or prudent seamanship.

## Frequently asked questions

### Is magnetic declination the same as variation?

Yes. Navigators and charts say variation. Geomagnetic models and land navigators say declination. It is the same angle between true and magnetic north.

### Which do I apply first, variation or deviation?

Going from true to compass, apply variation first to get magnetic, then deviation for the heading you will steer. Going from compass to true, reverse the order: deviation first, then variation.

### How long is WMM2025 valid?

WMM2025 is valid from 2025 to 2030. After that a new edition replaces it, and software or tables based on the old one should be updated.

## Sources

- [NOAA NCEI World Magnetic Model](https://www.ncei.noaa.gov/products/world-magnetic-model)
- [Bowditch, American Practical Navigator (NGA Pub. 9)](https://msi.nga.mil/Publications/APN)
