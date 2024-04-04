'use strict';

// Parsers for scraped source data. Deliberately dependency-free so connectors
// can run anywhere. CSV handles quoted fields; the HTML table parser extracts
// the first <table>'s rows for utility-bill / portal scrapes.
function parseCsv(text) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n').filter((l) => l.length);
  if (!lines.length) return [];
  const header = splitCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = splitCsvLine(line);
    const row = {};
    header.forEach((h, i) => { row[h.trim()] = (cells[i] || '').trim(); });
    return row;
  });
}

function splitCsvLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

function parseHtmlTable(html) {
  const rows = [];
  const tableMatch = /<table[\s\S]*?<\/table>/i.exec(String(html));
  if (!tableMatch) return rows;
  const trs = tableMatch[0].match(/<tr[\s\S]*?<\/tr>/gi) || [];
  const matrix = trs.map((tr) =>
    (tr.match(/<t[dh][\s\S]*?<\/t[dh]>/gi) || []).map((c) => c.replace(/<[^>]+>/g, '').trim()));
  if (matrix.length < 2) return rows;
  const header = matrix[0];
  for (let i = 1; i < matrix.length; i++) {
    const row = {};
    header.forEach((h, j) => { row[h] = matrix[i][j] || ''; });
    rows.push(row);
  }
  return rows;
}

module.exports = { parseCsv, parseHtmlTable, splitCsvLine };
