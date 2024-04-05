'use strict';

// Build a reusable periodic report: total tCO2e, a breakdown line per category,
// and (when a target is supplied) the comparison with the reduction pathway.
const reports = require('../repos/reports');
const reportLines = require('../repos/report_lines');
const categories = require('../repos/source_categories');
const { totalForPeriod, byCategory } = require('./aggregation');

function buildReport(store, org, period, opts) {
  opts = opts || {};
  const totalKg = totalForPeriod(store, period.id);
  const report = reports.create(store, {
    org_id: org.id,
    period_id: period.id,
    title: org.name + ' - Scope 1 - ' + period.label,
    total_co2e_kg: totalKg,
    status: 'final',
  });
  const cats = byCategory(store, period.id);
  for (const categoryId of Object.keys(cats)) {
    const cat = categories.get(store, Number(categoryId));
    const kg = cats[categoryId];
    reportLines.create(store, {
      report_id: report.id,
      label: cat ? cat.name : 'Uncategorised',
      co2e_kg: kg,
      pct: totalKg ? Math.round((kg / totalKg) * 1000) / 10 : 0,
    });
  }
  return report;
}

function tonnes(kg) {
  return Math.round((kg / 1000) * 100) / 100;
}

module.exports = { buildReport, tonnes };
