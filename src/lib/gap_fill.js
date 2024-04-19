'use strict';
// Gap-fill a missing month with the trailing average of known months.
function fill(values) {
  const known = values.filter((v) => v != null);
  const avg = known.length ? known.reduce((a, b) => a + b, 0) / known.length : 0;
  return values.map((v) => (v == null ? Math.round(avg * 100) / 100 : v));
}
module.exports = { fill };
