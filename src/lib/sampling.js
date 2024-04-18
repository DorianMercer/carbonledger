'use strict';
// Extrapolate a period estimate from a sample of metered days.
function extrapolate(sampleSum, sampleDays, periodDays) {
  if (sampleDays <= 0) return 0;
  return (sampleSum / sampleDays) * periodDays;
}
module.exports = { extrapolate };
