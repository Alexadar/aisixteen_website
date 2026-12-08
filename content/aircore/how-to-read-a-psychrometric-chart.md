---
title: How do you read a psychrometric chart?
description: The axes, saturation curve and five line families of a psychrometric chart, a worked 84 °F db / 60 °F wb example, and why the chart changes with elevation.
date: 2026-12-08
answer: A psychrometric chart plots dry-bulb temperature along the bottom and humidity ratio up the right side. Any two known properties, such as dry bulb and wet bulb, cross at one point, and every other property is read at that point. Air at 84 °F dry bulb and 60 °F wet bulb at sea level is at about 22% relative humidity with a 42 °F dew point.
---

A psychrometric chart is a graph of moist air at one barometric pressure. Each point on it is one air state. Find the point from the two properties you measured, then read the rest from the lines through it.

![AirCore psychrometric screen with air-state inputs beside a psychrometric chart](/aircore/screenshot-960.webp "AirCore: the air state as numbers and as a point on the chart.")

## What are the axes of a psychrometric chart?

- **Horizontal axis: dry-bulb temperature**, in °F. It is what an ordinary thermometer reads. Lines of constant dry bulb run straight up from the axis (on ASHRAE charts they lean very slightly).
- **Vertical axis, on the right: humidity ratio**, the mass of water vapour per mass of dry air, in lb/lb or grains per lb (7,000 grains = 1 lb). Lines of constant humidity ratio are horizontal.

Moving left or right at one height is sensible heating or cooling: temperature changes, moisture does not. Moving up or down is humidifying or dehumidifying.

## What is the saturation curve?

The curved upper-left edge is the saturation line, 100% relative humidity. Air on that curve holds all the vapour it can at that temperature. On the saturation curve, dry bulb, wet bulb and dew point are the same number, which is why its temperature scale is used to read both wet bulb and dew point.

## What do the other lines on the chart mean?

| Line family | How it runs | Units (IP) | Used for |
|---|---|---|---|
| Relative humidity | Curves shaped like the saturation line, below it | % | Comfort, mould risk |
| Wet bulb | Straight, sloping down to the right | °F | Psychrometer readings, cooling towers, evaporative cooling |
| Enthalpy | Straight, sloping down to the right, nearly parallel to wet bulb; scale on a slanted ruler at upper left | Btu/lb of dry air | Total coil load |
| Specific volume | Straight, steep, sloping down to the right | ft³/lb of dry air | Converting cfm to mass flow |
| Dew point | The horizontal humidity-ratio line, read where it meets the saturation curve | °F | Condensation, coil surface temperature |

## How do you find an air state from two known values?

1. Find the line for the first known property.
2. Find the line for the second.
3. Mark where they cross. That point is the air state.
4. Read every other property from the line of each family through the point, interpolating between printed lines.

The two properties must be independent. Dew point and humidity ratio do not work as a pair at a fixed pressure, because both lie on the same horizontal line and never cross.

## How do you read dew point and wet bulb from the chart?

**Dew point:** from the state point, go horizontally left to the saturation curve. The temperature there is the dew point.

**Wet bulb:** from the state point, follow the sloping wet-bulb line up and to the left to the saturation curve, and read the temperature there.

## Worked example: what is the air state at 84 °F dry bulb and 60 °F wet bulb?

Sea level, 14.696 psia. On the chart: go up from 84 °F (28.9 °C) on the bottom axis, and down to the right along the 60 °F (15.6 °C) wet-bulb line from the saturation curve. They cross just above the 20% relative-humidity curve.

The same point from the ASHRAE Fundamentals relations, so the readings can be checked:

1. Saturation pressure of water at the 60 °F wet bulb (Hyland–Wexler): 0.2563 psia.
2. Saturation humidity ratio at the wet bulb: Ws = 0.621945 × 0.2563 ÷ (14.696 − 0.2563) = 0.01104 lb/lb.
3. Humidity ratio: W = [(1093 − 0.556 × 60) × 0.01104 − 0.240 × (84 − 60)] ÷ (1093 + 0.444 × 84 − 60) = (11.70 − 5.76) ÷ 1070.3 = **0.00555 lb/lb**, or 38.8 gr/lb.
4. Vapour pressure: pw = 14.696 × 0.00555 ÷ (0.621945 + 0.00555) = 0.1300 psia.
5. Relative humidity: saturation pressure at 84 °F is 0.5776 psia, so RH = 0.1300 ÷ 0.5776 = **22.5%**.
6. Dew point: the temperature at which the saturation pressure equals 0.1300 psia, **41.7 °F**.
7. Enthalpy: h = 0.240 × 84 + 0.00555 × (1061 + 0.444 × 84) = 20.16 + 6.10 = **26.26 Btu/lb**.
8. Specific volume: v = 0.370486 × (84 + 459.67) × (1 + 1.607858 × 0.00555) ÷ 14.696 = **13.83 ft³/lb**.

Note the enthalpy: saturated air at 60 °F has about 26.4 Btu/lb, and the state point on the same wet-bulb line has 26.26. That small gap is the enthalpy deviation some charts print as a correction.

## Why does the psychrometric chart change with elevation?

Because the chart is drawn for one barometric pressure. Humidity ratio depends on the ratio of vapour pressure to total pressure, so when total pressure drops, every line except dry bulb moves. Barometric pressure from the standard atmosphere is p = 14.696 × (1 − 6.8754 × 10⁻⁶ × Z)^5.2559, which gives 12.10 psia at 5,280 ft (1,609 m).

The same instrument readings, 84 °F dry bulb and 60 °F wet bulb, worked through the same eight steps at each pressure:

| Property | Sea level (14.696 psia) | 5,280 ft (12.10 psia) |
|---|---|---|
| Humidity ratio | 38.8 gr/lb | 55.6 gr/lb |
| Relative humidity | 22.5% | 26.4% |
| Dew point | 41.7 °F | 45.9 °F |
| Enthalpy | 26.26 Btu/lb | 28.89 Btu/lb |
| Specific volume | 13.83 ft³/lb | 16.86 ft³/lb |

Plotting Denver readings on a sea-level chart understates moisture by about 30% and specific volume by about 18%. ASHRAE publishes separate charts for 5,000 ft and 7,500 ft; otherwise use the equations with the site pressure. The effect on the 1.08 and 4.5 factors is covered in [altitude correction for HVAC air calculations](/aircore/blog/altitude-correction-for-hvac-air-calculations/), and the effect on fans in [fan laws at altitude](/aircore/blog/fan-laws-at-altitude/).

## Where does AirCore fit?

[AirCore: HVAC Calculator](/aircore/) solves the same problem numerically. You enter any two of dry bulb, wet bulb, dew point, relative humidity, humidity ratio, enthalpy or specific volume, and it solves the rest and places the point on a psychrometric chart; dragging the point changes the values. Site elevation is set in the toolbar and the state is computed at that pressure.

## Frequently asked questions

### Which two properties are easiest to measure in the field?

Dry bulb and wet bulb with a psychrometer, or dry bulb and relative humidity with an electronic hygrometer.

### Is dew point the same as wet bulb?

No. They are equal only at saturation. At 84 °F dry bulb and 60 °F wet bulb the dew point is 41.7 °F, more than 18 °F below the wet bulb.

### What is the difference between humidity ratio and relative humidity?

Humidity ratio is the amount of water in the air, per pound of dry air. Relative humidity is how close the air is to saturation at its present temperature. Heating air lowers its relative humidity and leaves its humidity ratio unchanged.

### Can I use a sea-level chart at 2,500 ft?

For rough work, yes. Pressure there is about 9% below sea level, and the errors are correspondingly smaller than the 5,280 ft column above. For coil selection, or at higher sites, use the site pressure.

## Sources

- ASHRAE, *Handbook: Fundamentals*, chapter 1, Psychrometrics (Hyland–Wexler saturation pressure, humidity ratio from wet bulb, enthalpy, specific volume, standard atmosphere, psychrometric charts for sea level, 5,000 ft and 7,500 ft).
- CoolProp, humid-air properties (HAPropsSI), an open reference implementation: [coolprop.org](http://www.coolprop.org/fluid_properties/HumidAir.html)
