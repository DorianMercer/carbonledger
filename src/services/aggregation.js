'use strict';

const entries = require('../repos/emission_entries');
const periods = require('../repos/reporting_periods');

function totalForPeriod(store, periodId) {
  return entries.byPeriod(store, periodId).reduce((a, e) => a + Number(e.co2e_kg), 0);
}

function byCategory(store, periodId) {
  const out = {};
  for (const e of entries.byPeriod(store, periodId)) {
    out[e.category_id] = (out[e.category_id] || 0) + Number(e.co2e_kg);
  }
  return out;
}

// Trend of total emissions across an organisation's periods (chronological).
function trend(store, orgId) {
  return periods
    .byOrg(store, orgId)
    .sort((a, b) => (a.starts < b.starts ? -1 : 1))
    .map((p) => ({ label: p.label, co2e_kg: totalForPeriod(store, p.id) }));
}

module.exports = { totalForPeriod, byCategory, trend };
