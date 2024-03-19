CREATE TABLE activity_data (
  id BIGSERIAL PRIMARY KEY,
  source_id BIGINT NOT NULL REFERENCES emission_sources(id),
  period_id BIGINT NOT NULL REFERENCES reporting_periods(id),
  fuel_id BIGINT REFERENCES fuels(id),
  quantity NUMERIC NOT NULL,
  unit TEXT NOT NULL,
  recorded_at DATE NOT NULL,
  ingestion_run_id BIGINT REFERENCES ingestion_runs(id)
);
