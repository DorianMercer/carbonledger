CREATE TABLE data_connectors (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  config JSONB,
  active BOOLEAN NOT NULL DEFAULT true
);
