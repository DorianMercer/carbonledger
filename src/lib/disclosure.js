'use strict';
// Map an internal report to a disclosure-framework row (GHG Protocol / CDP).
function toGhgProtocol(report, lines) {
  return {
    scope: 1,
    reporting_period: report.title,
    gross_tco2e: Math.round((report.total_co2e_kg / 1000) * 100) / 100,
    categories: lines.map((l) => ({ name: l.label, tco2e: Math.round((l.co2e_kg / 1000) * 100) / 100 })),
  };
}
function toCdp(report) {
  return { C6_1: Math.round((report.total_co2e_kg / 1000) * 100) / 100 };
}
module.exports = { toGhgProtocol, toCdp };
