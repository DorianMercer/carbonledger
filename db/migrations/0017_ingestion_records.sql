CREATE TABLE ingestion_records (
  id BIGSERIAL PRIMARY KEY,
  run_id BIGINT NOT NULL REFERENCES ingestion_runs(id),
  raw JSONB NOT NULL,
  normalized JSONB,
  status TEXT NOT NULL DEFAULT 'ok',
  fingerprint TEXT
);
