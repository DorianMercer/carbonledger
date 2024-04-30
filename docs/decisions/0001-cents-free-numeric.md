# 0001 - Numeric CO2e, kilograms internally

## Status
Accepted

## Decision
Emissions are stored in kilograms CO2e as numerics; tonnes are a presentation
concern (`reporting.tonnes`).

## Consequences
No precision loss across roll-ups; one rounding point at display.
