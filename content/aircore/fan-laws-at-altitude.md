---
title: How do the fan laws work at altitude?
description: The three fan laws with their density terms, what a fan does at 5,280 ft compared with sea level, and a worked example speeding a fan up from 1,150 to 1,400 rpm.
date: 2026-12-08
answer: For one fan in one system, airflow varies with rpm, static pressure with rpm squared and power with rpm cubed. Pressure and power also vary directly with air density; airflow in cfm does not. At 5,280 ft the density ratio is 0.82, so a fan at the same rpm moves the same cfm with 18% less mass flow, static pressure and power.
---

The fan laws predict how a fan behaves when its speed or the air density changes, as long as the fan and the duct system stay the same. This guide states them with the density terms, shows what changes at 5,280 ft (1,609 m), and works one speed change from 1,150 to 1,400 rpm.

## What are the three fan laws?

For the same fan (same wheel diameter) on the same system, with subscript 1 for the known condition and 2 for the new one:

| Law | Equation | In words |
|---|---|---|
| 1. Airflow | Q₂ = Q₁ × (N₂ ÷ N₁) | cfm is proportional to rpm |
| 2. Pressure | P₂ = P₁ × (N₂ ÷ N₁)² × (ρ₂ ÷ ρ₁) | static, velocity and total pressure go with rpm squared and with density |
| 3. Power | W₂ = W₁ × (N₂ ÷ N₁)³ × (ρ₂ ÷ ρ₁) | brake horsepower goes with rpm cubed and with density |

Q is airflow in cfm, N is speed in rpm, P is pressure in in. w.c., W is brake horsepower and ρ is air density in lb/ft³.

Density does not appear in the first law. A fan is a constant-volume machine: at a given speed on a given system it moves the same cubic feet per minute whether the air is dense or thin.

## What changes for a fan at 5,280 ft?

Barometric pressure from the ASHRAE standard atmosphere is p = 14.696 × (1 − 6.8754 × 10⁻⁶ × Z)^5.2559. At Z = 5,280 ft that is 12.10 psia. At the same temperature, density is proportional to pressure, so the density ratio is 12.10 ÷ 14.696 = **0.823**, and standard air at 0.075 lb/ft³ becomes 0.0618 lb/ft³.

At the same rpm on the same ductwork:

| Quantity | Change at 5,280 ft | Why |
|---|---|---|
| Airflow (cfm) | none | first law has no density term |
| Mass flow (lb/h) | × 0.823 | mass = cfm × density |
| Static pressure | × 0.823 | second law |
| Brake horsepower | × 0.823 | third law |

The system does not fight this. Duct and coil pressure losses at a given cfm also fall in proportion to density, so the fan curve and the system curve drop together and still cross at the same cfm.

| Elevation (ft) | Pressure (psia) | Density ratio |
|---|---|---|
| 0 | 14.70 | 1.000 |
| 2,500 | 13.42 | 0.913 |
| 5,000 | 12.23 | 0.832 |
| 5,280 | 12.10 | 0.823 |
| 7,500 | 11.13 | 0.757 |
| 10,000 | 10.11 | 0.688 |

A fan that reads correctly on a flow hood can still deliver 18% less heating or cooling than a sea-level design expects. The air-side heat factors that go with this are in [altitude correction for HVAC air calculations](/aircore/blog/altitude-correction-for-hvac-air-calculations/).

## Worked example: what happens from 1,150 to 1,400 rpm?

A supply fan is measured at **1,150 rpm, 4,000 cfm, 1.20 in. w.c. static pressure and 1.50 bhp** in standard air. The sheave is changed to give 1,400 rpm. Nothing else in the system changes.

Speed ratio: 1,400 ÷ 1,150 = **1.2174**. Squared: 1.4820. Cubed: 1.8042.

- **Airflow:** 4,000 × 1.2174 = **4,870 cfm**
- **Static pressure:** 1.20 × 1.4820 = **1.78 in. w.c.**
- **Power:** 1.50 × 1.8042 = **2.71 bhp**

A 22% speed increase costs 80% more power. A 2 hp motor that carried 1.50 bhp is overloaded at 2.71 bhp.

Now put the same fan and ductwork at 5,280 ft, density ratio 0.823. Mass flow is cfm × density × 60:

| Condition | cfm | Static (in. w.c.) | bhp | Mass flow (lb/h) |
|---|---|---|---|---|
| Sea level, 1,150 rpm | 4,000 | 1.20 | 1.50 | 18,000 |
| Sea level, 1,400 rpm | 4,870 | 1.78 | 2.71 | 21,910 |
| 5,280 ft, 1,150 rpm | 4,000 | 0.99 | 1.24 | 14,820 |
| 5,280 ft, 1,400 rpm | 4,870 | 1.46 | 2.23 | 18,040 |

The working for the last row: static = 1.20 × 1.4820 × 0.823 = 1.46 in. w.c.; power = 1.50 × 1.8042 × 0.823 = 2.23 bhp; mass flow = 4,870 × 0.0618 × 60 = 18,040 lb/h.

The first and last rows carry the same mass of air. Restoring sea-level mass flow needs the cfm raised by 1 ÷ 0.823 = 1.2145, and 1,150 × 1.2145 = 1,397 rpm. So at 5,280 ft this fan must turn about 1,400 rpm to carry the heat it carried at 1,150 rpm at sea level, and doing so takes 1.46 in. w.c. and 2.23 bhp instead of 1.20 in. w.c. and 1.50 bhp. Holding mass flow constant at altitude multiplies rpm by 1 ÷ ratio, static pressure by 1 ÷ ratio, and power by 1 ÷ ratio squared.

## How do you use a sea-level fan table at altitude?

Manufacturer fan tables and curves are published for standard air, 0.075 lb/ft³. To select for a site at elevation:

1. Keep the required cfm as it is. This should already be the altitude-corrected airflow.
2. Divide the required actual static pressure by the density ratio. For 1.20 in. w.c. actual at 5,280 ft, enter the table at 1.20 ÷ 0.823 = 1.46 in. w.c.
3. Read rpm and bhp at that point. The rpm is the real rpm.
4. Multiply the table bhp by the density ratio to get the real bhp at the site.

Power rises with density, so size the motor for the coldest air the fan will handle.

## When do the fan laws not apply?

- When the system changes: a damper moves, a filter loads, a VAV box closes. The laws follow one system curve only.
- When comparing different fans, or the same model in a different wheel diameter. That needs the diameter terms, which are left out here.
- When the new speed is beyond the fan's rated maximum rpm.

## Where does AirCore fit?

[AirCore: HVAC Calculator](/aircore/) includes the fan laws as one of its tools. Site elevation is set in the toolbar of every screen and its numbers are corrected to it, so the density ratio above does not have to be carried by hand. AirCore does not hold manufacturer fan curves; the starting point is a measured or catalogue condition that you enter.

Related: [duct sizing by friction rate or velocity](/aircore/blog/duct-sizing-friction-rate-vs-velocity/) and [how to read a psychrometric chart](/aircore/blog/how-to-read-a-psychrometric-chart/).

## Frequently asked questions

### Does a fan move less cfm at altitude?

No. At the same rpm on the same system it moves the same cfm. It moves fewer pounds of air, so it carries less heat.

### How much does fan horsepower rise if I increase rpm by 10%?

By 33%, because 1.10³ = 1.331. Static pressure rises 21% and airflow 10%.

### Do I need a bigger motor at altitude?

At the same rpm, no: the fan draws less power in thin air. If the fan is sped up to restore mass flow, yes, possibly: power rises by 1 ÷ density ratio squared, about 48% at 5,280 ft.

### Does temperature change fan performance the same way?

Yes. Density is what matters, whatever the cause. Use the ratio of actual density to 0.075 lb/ft³; for dry air that is (p ÷ 14.696) × (530 ÷ (t + 460)) with t in °F.

## Sources

- ASHRAE, *Handbook: HVAC Systems and Equipment*, chapter 21, Fans (fan laws, effect of air density, system effect).
- ASHRAE, *Handbook: Fundamentals*, chapter 1, Psychrometrics (standard atmosphere equation, density of standard air).
- AMCA Publication 201, *Fans and Systems* (fan performance at non-standard density).
