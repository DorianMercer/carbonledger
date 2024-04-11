'use strict';
// Decide whether a period needs recalculation after a factor or data change.
function needsRecalc(period, lastCalcAt, lastChangeAt) {
  if (period.status === 'locked') return false;
  if (!lastCalcAt) return true;
  return new Date(lastChangeAt) > new Date(lastCalcAt);
}
module.exports = { needsRecalc };
