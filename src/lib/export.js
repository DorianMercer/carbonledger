'use strict';
// Export report lines to CSV for auditors and disclosure filings.
function toCsv(lines) {
  const head = 'category,co2e_kg,pct';
  const body = lines.map((l) => [l.label, l.co2e_kg, l.pct].join(',')).join('\n');
  return head + '\n' + body + '\n';
}
module.exports = { toCsv };
