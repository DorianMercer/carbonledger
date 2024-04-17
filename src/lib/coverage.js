'use strict';
// Data coverage: share of sources that reported activity in a period.
function coverage(totalSources, reportingSources) {
  if (totalSources <= 0) return 0;
  return Math.round((reportingSources / totalSources) * 1000) / 10;
}
module.exports = { coverage };
