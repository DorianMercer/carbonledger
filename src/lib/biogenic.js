'use strict';
// Split biogenic CO2 (reported separately under the GHG Protocol) from the total.
function splitBiogenic(totalKg, biogenicFraction) {
  const bio = totalKg * (biogenicFraction || 0);
  return { fossil_kg: totalKg - bio, biogenic_kg: bio };
}
module.exports = { splitBiogenic };
