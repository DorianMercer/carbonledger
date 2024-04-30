# Emission-factor policy

Factors are refreshed annually from DEFRA (UK) and EPA (US); IPCC AR5 GWPs are the
default. Every factor records a `source_ref` and the publication year. When a factor
changes, affected open periods are recalculated; locked periods keep the factor used
at the time, recorded on each `calculation` row.
