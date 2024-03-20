CREATE TABLE calculations (
  id BIGSERIAL PRIMARY KEY,
  period_id BIGINT NOT NULL REFERENCES reporting_periods(id),
  source_id BIGINT NOT NULL REFERENCES emission_sources(id),
  fuel_id BIGINT REFERENCES fuels(id),
  activity_qty NUMERIC NOT NULL,
  co2e_kg NUMERIC NOT NULL,
  method TEXT NOT NULL
);
