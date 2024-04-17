'use strict';
// Consistent rounding helpers so every view agrees.
function toTonnes(kg, dp) { const f = Math.pow(10, dp == null ? 2 : dp); return Math.round((kg / 1000) * f) / f; }
function kg(tonnes) { return tonnes * 1000; }
module.exports = { toTonnes, kg };
