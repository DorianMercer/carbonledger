'use strict';
// Generate monthly or quarterly reporting periods for a year.
function monthsOf(year) {
  const out = [];
  for (let m = 1; m <= 12; m++) {
    const mm = String(m).padStart(2, '0');
    out.push({ label: year + '-' + mm, kind: 'month', starts: year + '-' + mm + '-01' });
  }
  return out;
}
function quartersOf(year) {
  return [1, 2, 3, 4].map((q) => ({ label: year + '-Q' + q, kind: 'quarter' }));
}
function isInPeriod(date, period) {
  return date >= period.starts && date <= period.ends;
}
module.exports = { monthsOf, quartersOf, isInPeriod };
