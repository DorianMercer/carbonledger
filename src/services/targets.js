'use strict';

const targets = require('../repos/targets');
const { totalForPeriod } = require('./aggregation');

// Linear pathway: the allowed emissions for a year between base and target.
function targetForYear(target, year) {
  const span = target.target_year - target.base_year || 1;
  const frac = Math.max(0, Math.min(1, (year - target.base_year) / span));
  const reduction = (Number(target.reduction_pct) / 100) * frac;
  return Number(target.baseline_co2e_kg) * (1 - reduction);
}

// How a period's emissions compare with the target pathway for its year.
function progress(store, targetId, periodId, year) {
  const target = targets.get(store, targetId);
  if (!target) throw new Error('unknown target');
  const allowed = targetForYear(target, year);
  const actual = totalForPeriod(store, periodId);
  return {
    allowed_co2e_kg: allowed,
    actual_co2e_kg: actual,
    on_track: actual <= allowed,
    variance_pct: allowed ? Math.round(((actual - allowed) / allowed) * 1000) / 10 : 0,
  };
}

module.exports = { targetForYear, progress };
