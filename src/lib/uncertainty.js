'use strict';
// A coarse uncertainty band per category (IPCC tiers): wider for fugitive/process.
const BANDS = { stationary_combustion: 0.05, mobile_combustion: 0.05, fugitive: 0.3, process: 0.2 };
function band(categoryCode) { return BANDS[categoryCode] == null ? 0.1 : BANDS[categoryCode]; }
module.exports = { BANDS, band };
