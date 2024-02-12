CREATE TABLE facilities (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT
);
