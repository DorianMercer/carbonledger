CREATE TABLE meters (
  id BIGSERIAL PRIMARY KEY,
  source_id BIGINT NOT NULL REFERENCES emission_sources(id),
  serial TEXT NOT NULL,
  unit TEXT NOT NULL
);
