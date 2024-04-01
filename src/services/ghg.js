'use strict';

// The GHG calculation engine. Direct (Scope 1) emissions are activity data
// multiplied by an emission factor, with CH4 and N2O converted to CO2-equivalent
// via the chosen GWP set:
//   tCO2e = qty * (EF_co2 + EF_ch4 * GWP_ch4 + EF_n2o * GWP_n2o) / 1000
const { factorFor, gwp } = require('./factors');
const refrigerants = require('../repos/refrigerants');

function combustionCo2eKg(quantity, factor, gwpSet) {
  const perUnit =
    Number(factor.co2_kg_per_unit) +
    Number(factor.ch4_kg_per_unit) * Number(gwpSet.ch4) +
    Number(factor.n2o_kg_per_unit) * Number(gwpSet.n2o);
  return quantity * perUnit;
}

// Stationary or mobile combustion: fuel quantity x factor.
function combustion(store, quantity, fuelId, categoryCode, gwpName) {
  const factor = factorFor(store, fuelId, categoryCode);
  return combustionCo2eKg(quantity, factor, gwp(store, gwpName));
}

// Fugitive emissions: refrigerant leaked (kg) x its GWP.
function fugitive(store, leakedKg, refrigerantCode) {
  const r = refrigerants.byCode(store, refrigerantCode);
  if (!r) throw new Error('unknown refrigerant: ' + refrigerantCode);
  return leakedKg * Number(r.gwp);
}

module.exports = { combustionCo2eKg, combustion, fugitive };
