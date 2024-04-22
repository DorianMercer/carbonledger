'use strict';
// EXPERIMENT: auto-lock a period the moment any activity arrives. This blocked
// late corrections and broke recalculation; reverted.
const periods = require('../repos/reporting_periods');
function autoLock(store, periodId) {
  return periods.update(store, periodId, { status: 'locked' });
}
module.exports = { autoLock };
