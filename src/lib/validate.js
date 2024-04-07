'use strict';
// Activity-data quality checks flagged during ingestion review.
function issues(record) {
  const out = [];
  if (!(Number(record.quantity) > 0)) out.push('non_positive_quantity');
  if (!record.source_id) out.push('missing_source');
  if (!record.period_id) out.push('missing_period');
  return out;
}
module.exports = { issues };
