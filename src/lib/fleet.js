'use strict';
// Mobile combustion from distance when fuel volume is not metered:
// litres = distance_km / economy_km_per_l, then priced by the fuel factor.
function fuelFromDistance(distanceKm, economyKmPerL) {
  if (economyKmPerL <= 0) throw new Error('economy must be positive');
  return distanceKm / economyKmPerL;
}
module.exports = { fuelFromDistance };
