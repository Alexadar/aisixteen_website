---
title: "Duct sizing: friction rate or velocity?"
description: Equal-friction duct sizing at 0.08 to 0.10 in. w.c. per 100 ft vs velocity limits, round and rectangular equivalent diameter, and a worked 1,000 cfm example.
date: 2026-12-08
answer: Size ducts by friction rate so the run fits the fan's available static pressure, then check velocity so it stays quiet. At 0.08 in. w.c. per 100 ft, 1,000 cfm needs a 14.5 in. round duct at about 870 fpm. In small ducts friction governs; above roughly 1,100 cfm at that rate, a 900 fpm velocity limit governs.
---

Friction rate and velocity are two limits on the same duct, not two competing methods. Friction rate protects the static-pressure budget. Velocity protects against noise. Size by one, check the other, and use whichever asks for the larger duct. The example below is one trunk at 1,000 cfm (472 L/s).

## What is equal-friction duct sizing?

Every section of the system is sized for the same pressure loss per unit length, commonly 0.08 to 0.10 in. w.c. per 100 ft (0.65 to 0.82 Pa/m) in low-pressure comfort systems. Given the airflow in a section and the design friction rate, the friction chart gives one round diameter.

For round galvanised steel duct carrying standard air, the friction chart is closely matched by a curve fit that is widely used in duct calculators:

**Δp per 100 ft = 0.109136 × cfm^1.9 ÷ d^5.02**, with d in inches and Δp in in. w.c.

Solved for diameter: **d = (0.109136 × cfm^1.9 ÷ friction rate)^(1/5.02)**.

The exponent on diameter is about 5, so going from 14 in. to 12 in. more than doubles the friction at the same airflow.

## Where does the friction rate come from?

Not from habit. It comes from the static pressure the fan has left over for the ductwork:

**Friction rate = available static pressure × 100 ÷ total effective length**

Available static pressure is the fan's external static at design airflow minus the coil, filter, grilles, registers and dampers. Total effective length is the measured length of the longest supply run plus the longest return run, plus the equivalent length of every fitting in them.

Example: 0.20 in. w.c. available and 250 ft total effective length gives 0.20 × 100 ÷ 250 = 0.08 in. w.c. per 100 ft. With the same 0.20 in. w.c. and 400 ft, the rate is 0.05 and every duct is larger.

## When does velocity govern instead of friction?

When the equal-friction size produces a velocity that is too loud for the space. Velocity is **V = cfm ÷ area in ft²**. At a constant friction rate, velocity climbs with airflow:

| Airflow (cfm) | Round size at 0.08 in. w.c./100 ft | Velocity (fpm) |
|---|---|---|
| 100 | 6.1 in. | 500 |
| 200 | 7.9 in. | 590 |
| 400 | 10.3 in. | 700 |
| 1,000 | 14.5 in. | 870 |
| 2,000 | 18.9 in. | 1,030 |

So in branches friction governs and velocity stays low. In trunks velocity eventually passes the limit, and the trunk has to be larger than the friction rate alone requires. At 0.08 in. w.c. per 100 ft the crossover with a 900 fpm limit is a little above 1,100 cfm.

The limit depends on the duct's job and what is on the other side of the wall. ACCA Manual D gives residential limits, commonly cited as 900 fpm maximum for rigid supply trunks and 700 fpm for return trunks; confirm against the edition your jurisdiction uses. Commercial work sets velocity from the room's noise criterion: lower over quiet occupied spaces, higher in shafts and mechanical rooms.

The reverse view, fixing velocity first, shows what it costs in static for 1,000 cfm in round duct:

| Velocity (fpm) | Round size | Friction (in. w.c./100 ft) |
|---|---|---|
| 700 | 16.2 in. | 0.047 |
| 900 | 14.3 in. | 0.088 |
| 1,200 | 12.4 in. | 0.18 |
| 1,500 | 11.1 in. | 0.32 |

## Worked example: what size duct for 1,000 cfm?

Supply trunk, 1,000 cfm, design friction rate 0.08 in. w.c. per 100 ft, velocity limit 900 fpm.

1. **Exact diameter:** d = (0.109136 × 1,000^1.9 ÷ 0.08)^(1/5.02) = **14.5 in.** (At 0.10 the answer is 13.9 in.)
2. **Velocity at 14.5 in.:** area = π × (14.5 ÷ 12)² ÷ 4 = 1.15 ft², so V = 1,000 ÷ 1.15 = **about 870 fpm**. Under the limit.
3. **Pick a standard size:**

| Round size | Area (ft²) | Velocity (fpm) | Friction (in. w.c./100 ft) | Velocity pressure (in. w.c.) |
|---|---|---|---|---|
| 12 in. | 0.785 | 1,273 | 0.209 | 0.101 |
| 14 in. | 1.069 | 935 | 0.097 | 0.055 |
| 16 in. | 1.396 | 716 | 0.049 | 0.032 |

Velocity pressure is (V ÷ 4005)² for standard air.

The 14 in. duct is over both limits: 0.097 against 0.08, and 935 fpm against 900. **The 16 in. duct satisfies both.** With a design rate of 0.10 and a trunk in a mechanical space, 14 in. would be acceptable.

## How do you convert round duct to rectangular?

With the equivalent diameter, which is the round size that has the same friction loss at the same airflow, not the same area:

**De = 1.30 × (a × b)^0.625 ÷ (a + b)^0.25**, with sides a and b in inches.

Rectangular options near the 14.5 in. target for 1,000 cfm:

| Size (in.) | Aspect ratio | Equivalent diameter | Friction (in. w.c./100 ft) | Velocity on actual area (fpm) |
|---|---|---|---|---|
| 14 × 12 | 1.2 | 14.2 in. | 0.091 | 857 |
| 18 × 10 | 1.8 | 14.5 in. | 0.081 | 800 |
| 24 × 8 | 3.0 | 14.6 in. | 0.078 | 750 |

Two things to notice. A rectangular duct always needs more area than the round duct it matches: 24 × 8 is 1.33 ft² against 1.15 ft² for 14.5 in. round. And matching by area fails: 16 × 10 has 160 in², slightly more than a 14 in. round duct's 154 in², yet its equivalent diameter is 13.7 in. and its friction is 0.106 in. w.c. per 100 ft, worse than the round 14. Flatter ducts also use more sheet metal, so keep the aspect ratio low where the space allows.

## Does elevation change duct friction?

Yes. The friction chart is drawn for standard air at 0.075 lb/ft³. Thinner air loses less pressure at the same cfm, roughly in proportion to density, but it also carries less heat per cfm, so the design airflow itself goes up. See [altitude correction for HVAC air calculations](/aircore/blog/altitude-correction-for-hvac-air-calculations/) for the density ratio, and [fan laws at altitude](/aircore/blog/fan-laws-at-altitude/) for what the fan does with it.

## Where does AirCore fit?

[AirCore: HVAC Calculator](/aircore/) sizes duct from a friction rate, at the site elevation set in its toolbar, in imperial or metric units. AirCore has no fitting library, so the total effective length and the available static pressure are yours to work out.

## Frequently asked questions

### What friction rate should I use for residential ductwork?

The one your static budget gives: available static pressure × 100 ÷ total effective length. A figure such as 0.10 is a result, not a default.

### Is 0.10 in. w.c. per 100 ft too high?

Only if the system is long or the fan is weak. At 0.10 with 300 ft of total effective length the ducts consume 0.30 in. w.c., which the blower must have left after the coil and filter.

### What is the maximum velocity in a supply duct?

It depends on noise. Residential rigid supply trunks are commonly held to 900 fpm.

### Why is my flex duct larger than the chart says?

The curve fit and chart here are for galvanised steel. Flexible duct is rougher, and much worse if it is not pulled tight, so it needs its own friction data.

## Sources

- ASHRAE, *Handbook: Fundamentals*, chapter 21, Duct Design (friction chart, equivalent diameter of rectangular duct, equal-friction and static-regain methods).
- ACCA, *Manual D: Residential Duct Systems* (available static pressure, total effective length, friction rate, velocity limits).
- SMACNA, *HVAC Systems: Duct Design* (duct sizing procedures, aspect ratio).
