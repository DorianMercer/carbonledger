'use strict';
// Emissions intensity: tCO2e per unit of output or revenue.
function intensity(co2eKg, denominator) {
  if (!denominator) return 0;
  return Math.round((co2eKg / 1000 / denominator) * 1000) / 1000;
}
module.exports = { intensity };
