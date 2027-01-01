---
title: What is slack water, and how do you time a tidal gate?
description: Slack water is not high or low water. How to read current predictions and time a tidal gate, with Hell Gate and Pollock Rip worked examples.
date: 2026-12-08
answer: Slack water is the moment a tidal current falls to zero as it reverses between flood and ebb. It is not the same event as high or low water, and the two can be far apart in time. To time a tidal gate, use the current predictions for the gate itself, not the tide table of a nearby port. At Hell Gate, New York, on 15 January 2027 the stream near the surface is slack at 09:08 EST and is flooding at 3.40 knots by 11:45.
---

Slack water is the instant the tidal stream stops before it reverses. It belongs to the current, not to the water level, so it does not have to coincide with high or low water. To time a tidal gate, take the slack and maximum times from the current predictions for that exact station, in that station's time zone.

![Marine Nav currents screen for the Golden Gate Bridge: speed now, ebbing set, and the day's slack and maximum times](/marinenav/ios/screenshot_03.webp "Marine Nav: tidal current along the station's major axis, with slack and maximum times.")

## Is slack water the same as high or low water?

No. High and low water are events in the height of the tide. Slack water is an event in the horizontal flow. In a simple basin the two might coincide, but in straits, river mouths and channels that join two bodies of water, the stream can keep running long after the level has started to fall or rise.

A tide table tells you how much water is under the keel. It does not tell you when the stream turns. For that you need tidal current predictions, which NOAA publishes separately, station by station.

The stand of the tide is a third thing. It is the short period near high or low water when the height is not changing. It is not slack water either.

## What do flood, ebb, set and maximum current mean in a current table?

A current station is described by two directions and a sequence of events.

- **Flood and ebb set.** NOAA gives a mean flood direction and a mean ebb direction, in degrees true, as the direction the water flows toward. At Hell Gate (NOAA NYH1924, 6 ft below the surface) the flood sets 045 T and the ebb 241 T. At Pollock Rip Channel, Butler Hole (NOAA ACT1616), the flood sets 037 T and the ebb 226 T.
- **Slack.** The time the speed along that axis passes through zero.
- **Maximum flood and maximum ebb.** The time and speed of the strongest flow in each direction.

The two sets are not exact reciprocals. The reciprocal of 045 T is 225 T, and Hell Gate ebbs toward 241 T, a 16° difference. The reciprocal of 037 T is 217 T, and Pollock Rip ebbs toward 226 T, a 9° difference. Lay off the stream using the published set for each direction, not a single line and its reverse.

## Why does the stream turn at different times in different places?

The turn depends on local geometry: the shape and depth of the channel, and the timing of the tide at each end of it. Where a channel connects two bodies of water with different tidal timing, the stream is driven by the difference in level between the ends, not by the level at either one.

So each station has its own schedule, and slack at one place says little about slack a few miles away. The duration of flood and ebb is not symmetrical either. On 20 January 2027 at Pollock Rip, the flood that begins at 00:26 lasts until 06:51, which is 6 h 25 m. The ebb that follows ends at 12:49, after 5 h 58 m. The next flood runs to 19:42, a full 6 h 53 m.

## How do you plan a passage through a tidal gate?

Start from the gate's own current predictions for the day. These are NOAA's predictions for Hell Gate, East River, on 15 January 2027, in Eastern Standard Time. NOAA publishes this station at three depths; these are the figures nearest the surface, at 6 ft. At 32 ft the same flood peaks at 2.52 kn, so check which depth a table is for.

| Time (EST) | Event | Speed | Set |
|---|---|---|---|
| 02:34 | Slack, ebb begins | 0 | |
| 05:22 | Maximum ebb | 4.47 kn | 241 T |
| 09:08 | Slack, flood begins | 0 | |
| 11:45 | Maximum flood | 3.40 kn | 045 T |
| 15:01 | Slack, ebb begins | 0 | |
| 17:49 | Maximum ebb | 4.38 kn | 241 T |
| 21:34 | Slack | 0 | |

A boat bound toward 045 T wants the flood. If she is at the gate for the 09:08 slack, she has a fair stream until 15:01, a window of 5 h 53 m, with the strongest push of 3.40 kn at 11:45.

A boat bound toward 241 T wants the ebb. Her daylight choice is the 15:01 slack, which gives a fair stream until 21:34 and a peak of 4.38 kn at 17:49.

Consider what a late arrival costs. A boat bound toward 045 T that reaches the gate at 05:54, half an hour after maximum ebb, meets 4.29 kn setting 241 T. The stream has eased only 0.18 kn from its 4.47 kn peak in that half hour. The next slack is at 09:08, 3 h 14 m away. She can wait, or punch a foul stream that takes 4.29 kn off her speed over the ground.

Then check the next gate separately. At Pollock Rip on 20 January 2027 the stream turns to ebb at 06:51 and reaches its 1.66 kn maximum at 09:37, 2 h 46 m later. That schedule comes from that station alone.

## How wide is the window around slack?

There is no universal figure. It depends on how much stream the boat and the conditions can tolerate, and on how fast the stream builds at that station.

The predictions show the build. At Hell Gate the morning ebb goes from zero at 02:34 to 4.47 kn at 05:22. That is 2 h 48 m, an average build of about 1.6 kn per hour. The change is quickest near slack and slowest near the maximum, as the 05:54 figure shows. Slack at a strong gate is therefore brief.

Maximum does not sit midway between slacks. The 05:22 maximum ebb comes 2 h 48 m after the preceding slack and 3 h 46 m before the next. Read the actual times and do not interpolate from a rule.

## Why must the times be in the station's time zone?

A gate is timed in minutes, and an hour's error puts you in a strong stream instead of slack. Three habits prevent it.

- Read predictions in the station's own zone and confirm the label. The figures above are EST.
- If your device or watch is set to a different zone, convert before comparing.
- On the days when daylight saving time begins or ends, check whether the table is in standard or daylight time, and whether your clock agrees.

## Where does Marine Nav fit?

[Marine Nav: Tides & Currents](/marine-nav/) computes tide and tidal-current predictions on the device from NOAA's published harmonic constants, with no connection needed, and its results are validated against NOAA's own predictions, including the Hell Gate and Pollock Rip figures above. Times are shown in the station's own time zone and labelled. Currents are given along the station's major axis, with flood and ebb sets taken from NOAA's mean directions. Slack and maximum times come with a countdown to the next event, such as "next slack 09:08 in 3 h 14 m" at 05:54 in the example. The predictions are astronomical tide only, with no wind or surge. It is an aid to planning, not a substitute for official tables, charts or prudent seamanship.

## Frequently asked questions

### Can I estimate slack from the time of high water?

Not reliably. The offset between high or low water and slack is different at every station. Use the current predictions for the gate itself.

### Do current predictions include wind and river flow?

No. Predictions from harmonic constants are the astronomical tide only. Strong wind, surge or heavy runoff can shift both the time of slack and the speed of the stream.

### How precise are published current predictions?

NOAA prints current tables to the minute and to 0.1 kn. The two-decimal speeds quoted here are as computed. Treat the second decimal as arithmetic, not as observed precision.

## Sources

- [NOAA CO-OPS Tides and Currents](https://tidesandcurrents.noaa.gov/)
- [NOAA Tidal Current Predictions](https://tidesandcurrents.noaa.gov/noaacurrents/)
- [Bowditch, American Practical Navigator (NGA Pub. 9)](https://msi.nga.mil/Publications/APN)
