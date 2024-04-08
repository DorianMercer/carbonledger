'use strict';
// A small built-in emission-factor library (kg per unit) for common fuels,
// from public sources; seeded into the database on setup.
const LIBRARY = {
  natural_gas: { unit: 'm3', co2: 1.9, ch4: 0.0001, n2o: 0.00001, source: 'DEFRA 2024' },
  diesel: { unit: 'L', co2: 2.51, ch4: 0.0001, n2o: 0.00002, source: 'DEFRA 2024' },
  petrol: { unit: 'L', co2: 2.18, ch4: 0.0002, n2o: 0.00003, source: 'DEFRA 2024' },
  lpg: { unit: 'L', co2: 1.56, ch4: 0.0001, n2o: 0.00001, source: 'DEFRA 2024' },
};
function lookup(code) {
  return LIBRARY[code] || null;
}
function codes() {
  return Object.keys(LIBRARY);
}
module.exports = { LIBRARY, lookup, codes };
