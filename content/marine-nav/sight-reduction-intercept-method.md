---
title: How does sight reduction work? From sextant altitude to intercept
description: The altitude-intercept method step by step, from sextant corrections through LHA, Hc and Zn to the plotted intercept, with a Vega sight and a Sun sight worked.
date: 2026-12-08
answer: Sight reduction compares the altitude you observed (Ho) with the altitude you would have observed at an assumed position (Hc). The difference in minutes of arc is the intercept in nautical miles, plotted toward the body if Ho is greater. For a Vega sight worked here, Ho 34°34.1′ against Hc 34°27.9′ gives an intercept of 6.2 nautical miles toward, on azimuth 064.8°.
---

Sight reduction turns one sextant altitude into one line of position. You correct the sextant reading to an observed altitude, compute the altitude and azimuth the body would have from an assumed position, and plot the difference between the two as a distance along the azimuth. This is the altitude-intercept method, also called Marcq St Hilaire.

![Marine Nav sight reduction result: computed altitude, azimuth, the intercept marked AWAY, and the fix from lines of position](/marinenav/ios/screenshot_02.webp "Marine Nav: Hc, Zn and the intercept, with the fix from two or more lines below.")

## What is the altitude-intercept method?

Everyone who sees a body at the same altitude at the same instant stands on one circle centered on the point directly beneath it. Near your position, a short piece of that circle is effectively a straight line at right angles to the body's bearing.

The method finds that line in four steps:

1. Correct the sextant altitude Hs to the observed altitude Ho.
2. Choose an assumed position (AP) and compute the altitude Hc and azimuth Zn the body would have from there.
3. Take the intercept: Ho − Hc, in minutes of arc. One minute is one nautical mile.
4. Plot from the AP along Zn, TOWARD the body if Ho is greater than Hc and AWAY if it is less. Draw the line of position at right angles through that point.

Bowditch (American Practical Navigator, NGA Pub. 9) is the standard reference for the method.

## What corrections turn Hs into Ho, and in what order?

Apply them in this order.

- **Index error.** If the error is on the arc, subtract it. If it is off the arc, add it.
- **Dip.** The visible horizon lies below the true horizontal because your eye is above the sea. Dip is about 1.76′ × √(height of eye in meters), and it is always subtracted. Hs with index error and dip applied is the apparent altitude, ha.
- **Refraction.** The atmosphere bends light and raises the body's apparent position. The correction is always subtracted and is taken for the apparent altitude.
- **Semi-diameter and parallax, for the Sun.** You observe a limb, not the center. For the lower limb add the semi-diameter, and for the upper limb subtract it. Add the Sun's small parallax. Stars and planets are reduced here as points, with no semi-diameter.

The result is Ho.

## How do you get LHA from GHA?

The almanac gives the body's Greenwich hour angle (GHA) and declination for the time of the sight. The local hour angle is measured westward from your meridian:

- LHA = GHA + east longitude
- LHA = GHA − west longitude

Add or subtract 360° to bring the result between 0° and 360°. An LHA greater than 180° means the body is east of your meridian and still rising.

## How are Hc and Zn computed?

With latitude L, declination d and LHA, the computed altitude comes from one formula:

sin Hc = sin L sin d + cos L cos d cos LHA

Treat declination of the opposite name to latitude as negative.

For the azimuth angle Z, use:

cos Z = (sin d − sin L sin Hc) / (cos L cos Hc)

In north latitude, Zn = Z when LHA is greater than 180°, and Zn = 360° − Z when it is less.

Direct computation removes the need for a whole-degree LHA or latitude, so the assumed position can be any convenient point near the DR.

## How does a complete sight work out?

Two sights from a yacht south of Nantucket follow. Height of eye is 9 ft and index error is 1.5′ on the arc. Both use the assumed position 38°20.0′N 070°15.0′W.

- **Vega** at 00:50 UTC on 16 June 2027, in evening twilight. That is still the evening of 15 June by the ship's clock.
- **Sun, lower limb** at 12:30 UTC on 16 June 2027.

**Dip.** 9 ft is 2.74 m. √2.74 is 1.66, and 1.76′ × 1.66 = 2.9′.

| Step | Vega | Sun, lower limb |
|---|---|---|
| Hs | 34°40.0′ | 34°56.4′ |
| Index error (on the arc) | −1.5′ | −1.5′ |
| Dip | −2.9′ | −2.9′ |
| ha | 34°35.6′ | 34°52.0′ |
| Refraction | −1.4′ | −1.4′ |
| Semi-diameter | none | +15.7′ |
| Parallax | none | +0.1′ |
| **Ho** | **34°34.1′** | **35°06.4′** |
| GHA | 357°06.1′ | 7°19.7′ |
| Declination | 38°48.5′ N | 23°20.9′ N |
| LHA | 286.9° | 297.1° |
| Hc | 34°27.9′ | 35°00.3′ |
| Zn | 064.8° | 086.4° |
| **Intercept** | **6.2 nm TOWARD** | **6.1 nm TOWARD** |

**A note on rounding.** For Vega the tabulated corrections, each rounded to 0.1′, sum to 34°34.2′. The reduction is carried unrounded and gives Ho 34°34.1′. A tenth of a minute of this kind is normal when checking any hand reduction against a computed one.

**LHA.** The longitude is west, so subtract. For Vega, 357°06.1′ − 70°15.0′ = 286°51.1′, or 286.9°. For the Sun, 7°19.7′ − 70°15.0′ is negative, so add 360°: 297°04.7′, or 297.1°. Both exceed 180°, so both bodies are east of the meridian and Zn = Z.

**Hc for Vega.** With L 38°20.0′, d 38°48.5′ and LHA 286.9°, sin L sin d is 0.3887 and cos L cos d cos LHA is 0.1772. The sum is 0.5659, the sine of 34°27.9′.

**Intercept.** For Vega, 34°34.1′ − 34°27.9′ = 6.2′, and Ho is greater, so 6.2 nm TOWARD. For the Sun, 35°06.4′ − 35°00.3′ = 6.1′, so 6.1 nm TOWARD.

## How do you plot the line of position?

For the Vega sight:

1. Mark the assumed position, 38°20.0′N 070°15.0′W.
2. Draw a line from it on 064.8° T.
3. Measure 6.2 nm along that line, toward the body.
4. Draw the line of position through that point at right angles to the azimuth.

The yacht was somewhere on that line at the time of the sight. One line is not a fix.

The two sights above do not make a fix as they stand. They are 11 h 40 m apart, so the earlier line would have to be advanced for the run between them. Their azimuths also differ by only 21.6°, which is a narrow cut. For a fix, a navigator wants bodies well spread in azimuth, taken close together in time or advanced to a common time.

## Where does Marine Nav fit?

[Marine Nav: Tides & Currents](/marine-nav/) includes a sight reduction worksheet that follows the sequence above. You enter Hs, index error on or off the arc, height of eye, the body and the limb. It applies dip, refraction, semi-diameter and parallax and shows Ho. GHA and declination come from a built-in almanac for 2024 to 2036 (Sun, Moon, Venus, Mars, Jupiter, Saturn, 57 stars and Polaris), or you type them from your printed almanac. You enter the assumed position. It returns LHA, Hc, Zn and the intercept, labelled TOWARD or AWAY. It reproduces both sights worked here. Its watch app can mark the time of a sight. From two or more lines it works out a fix, with a running fix for your course and speed. It is an aid to planning, not a substitute for official tables, charts or prudent seamanship.

## Frequently asked questions

### Does the assumed position have to be my DR position?

No. Any position near enough for the line of position to be treated as straight will do. With direct computation there is no need to pick a position that yields whole degrees, as the precomputed tables require.

### Which way do I plot the intercept?

Along the azimuth Zn from the assumed position. Plot toward the body when Ho is greater than Hc, and away from it, on the reciprocal, when Ho is less.

### Why is the Sun's correction so much larger than a star's?

Because you measure the Sun's limb, not its center. In the example the lower-limb semi-diameter adds 15.7′, where the Vega sight has only index error, dip and refraction to apply.

## Sources

- [Bowditch, American Practical Navigator (NGA Pub. 9)](https://msi.nga.mil/Publications/APN)
- [U.S. Naval Observatory, Astronomical Applications](https://aa.usno.navy.mil/)
