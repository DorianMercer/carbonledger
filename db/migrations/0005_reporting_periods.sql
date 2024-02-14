CREATE TABLE reporting_periods (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  label TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'month',
  starts DATE NOT NULL,
  ends DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'open'
);
