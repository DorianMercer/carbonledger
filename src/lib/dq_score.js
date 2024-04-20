'use strict';
// A simple data-quality score for a period from coverage and duplicate rate.
function score(coveragePct, dupRate) {
  const s = coveragePct - dupRate * 100;
  return Math.max(0, Math.min(100, Math.round(s)));
}
module.exports = { score };
