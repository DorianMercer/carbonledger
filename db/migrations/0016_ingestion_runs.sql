CREATE TABLE ingestion_runs (
  id BIGSERIAL PRIMARY KEY,
  connector_id BIGINT NOT NULL REFERENCES data_connectors(id),
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'running',
  rows_in INT NOT NULL DEFAULT 0,
  rows_ok INT NOT NULL DEFAULT 0,
  rows_dup INT NOT NULL DEFAULT 0
);
