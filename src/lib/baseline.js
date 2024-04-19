'use strict';
// Sum a base-year's period totals into a single baseline figure.
function baseline(periodTotals) {
  return periodTotals.reduce((a, b) => a + b, 0);
}
module.exports = { baseline };
