'use strict';
// Flag a reading that deviates from the trailing mean by more than `sigma`.
function isAnomalous(history, value, sigma) {
  if (history.length < 3) return false;
  const mean = history.reduce((a, b) => a + b, 0) / history.length;
  const variance = history.reduce((a, b) => a + (b - mean) ** 2, 0) / history.length;
  const sd = Math.sqrt(variance) || 1;
  return Math.abs(value - mean) > (sigma || 3) * sd;
}
module.exports = { isAnomalous };
