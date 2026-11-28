// Provinces view — all 38 provinces in one searchable, sortable table,
// with a two-province comparison panel and a CSV download of the table.
// Search filters by name or region; sort reorders by name, by population
// band (largest first or smallest first) or by island region.

import {
  PROVINCES,
  PROVINCE_SOURCE,
  bandLabel,
  bandRank,
} from './01-data-provinces.js';

function rowFor(province) {
  const popCell =
    province.pop === null
      ? bandLabel(province.band)
      : `${province.approx ? '≈ ' : ''}${province.pop.toFixed(1)} million (${bandLabel(province.band).toLowerCase()})`;
  return `<tr><td>${province.name}</td><td>${province.region}</td><td>${popCell}</td></tr>`;
}

function sortedProvinces(mode) {
  const list = PROVINCES.slice();
  if (mode === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  if (mode === 'band-desc') list.sort((a, b) => bandRank(a.band) - bandRank(b.band) || a.name.localeCompare(b.name));
  if (mode === 'band-asc') list.sort((a, b) => bandRank(b.band) - bandRank(a.band) || a.name.localeCompare(b.name));
  if (mode === 'region') list.sort((a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name));
  return list;
}

function rankAmongLargest(province) {
  if (province.pop === null) return null;
  const withValues = PROVINCES.filter((p) => p.pop !== null).sort((a, b) => b.pop - a.pop);
  const at = withValues.findIndex((p) => p.name === province.name);
  return at === -1 ? null : at + 1;
}

function compareCard(province) {
  const rank = rankAmongLargest(province);
  const popLine =
    province.pop === null
      ? bandLabel(province.band)
      : `${province.approx ? '≈ ' : ''}${province.pop.toFixed(1)} million (${bandLabel(province.band).toLowerCase()})`;
  const rankLine =
    rank === null
      ? 'Band only — no rounded value in the verified list'
      : rank <= 12
        ? `Rank ${rank} of the twelve largest`
        : 'Outside the twelve largest';
  return `<article class="kpi-card"><p class="kpi-label">${province.region}</p>` +
    `<p class="kpi-value" style="font-size:27px">${province.name}</p>` +
    `<p class="kpi-note">${popLine}</p><p class="kpi-note">${rankLine}</p>` +
    `<span class="src">Source: ${PROVINCE_SOURCE}</span></article>`;
}

function compareVerdict(a, b) {
  if (a.name === b.name) return 'Pick two different provinces to compare them.';
  if (a.pop !== null && b.pop !== null) {
    const bigger = a.pop >= b.pop ? a : b;
    const smaller = bigger === a ? b : a;
    const ratio = (bigger.pop / smaller.pop).toFixed(1);
    return `${bigger.name} has ≈ ${ratio}× the population of ${smaller.name} (${bigger.pop.toFixed(1)} million against ${smaller.pop.toFixed(1)} million, BPS mid-2024 rounded).`;
  }
  if (bandRank(a.band) !== bandRank(b.band)) {
    const higher = bandRank(a.band) < bandRank(b.band) ? a : b;
    const lower = higher === a ? b : a;
    return `${higher.name} sits in a higher population band (${bandLabel(higher.band).toLowerCase()}) than ${lower.name} (${bandLabel(lower.band).toLowerCase()}).`;
  }
  return `${a.name} and ${b.name} sit in the same population band (${bandLabel(a.band).toLowerCase()}).`;
}

function provinceOptions(selectedName) {
  return PROVINCES.slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => `<option value="${p.name}"${p.name === selectedName ? ' selected' : ''}>${p.name}</option>`)
    .join('');
}

export function renderProvincesView() {
  const rows = sortedProvinces('name').map(rowFor).join('');
  return `
  <section class="masthead">
    <p class="kicker">Section · Provinces A–Z</p>
    <h1>All 38 provinces,<br>one table</h1>
    <p class="lede">Indonesia has had 38 provinces since the Papua region was reorganised in 2022.
    The twelve largest carry rounded population values; the rest are grouped into population bands,
    so no figure claims more precision than its source. Search by province or region, and sort the table.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>Search and sort the provinces</h2>
  <span class="section-src">${PROVINCE_SOURCE}</span></div>
  <div class="controls">
    <label for="province-search">Search</label>
    <input type="search" id="province-search" placeholder="Try: Java, Papua, Sumatra…" autocomplete="off">
    <label for="province-sort">Sort by</label>
    <select id="province-sort">
      <option value="name" selected>Name (A–Z)</option>
      <option value="band-desc">Population band (largest first)</option>
      <option value="band-asc">Population band (smallest first)</option>
      <option value="region">Island region</option>
    </select>
    <span class="result-count" id="province-count">38 of 38 provinces shown</span>
    <button type="button" id="province-csv" class="csv-button">Download this table (CSV)</button>
  </div>
  <table class="data-table">
    <thead><tr><th>Province</th><th>Island region</th><th>Population</th></tr></thead>
    <tbody id="province-rows">${rows}</tbody>
  </table>
  <p class="meaning" style="margin-top:14px"><strong>How to read this table:</strong> population values in millions are BPS mid-2024
  estimates, rounded to one decimal. Band-only provinces are shown by band because the atlas prints a precise
  value only where the brief's verified list carries one — see <a href="#/about">Sources &amp; Method</a>.</p>

  <div class="section-head"><span class="section-num">02</span><h2>Compare two provinces</h2>
  <span class="section-src">${PROVINCE_SOURCE}</span></div>
  <div class="controls">
    <label for="compare-a">First province</label>
    <select id="compare-a">${provinceOptions('West Java')}</select>
    <label for="compare-b">Second province</label>
    <select id="compare-b">${provinceOptions('Papua')}</select>
  </div>
  <div class="two-col" id="compare-panel"></div>
  <p class="meaning" id="compare-verdict" style="margin-top:12px"></p>`;
}

export function bindProvincesView(root) {
  const search = root.querySelector('#province-search');
  const sort = root.querySelector('#province-sort');
  const body = root.querySelector('#province-rows');
  const count = root.querySelector('#province-count');
  if (!search || !sort || !body || !count) return;

  function refresh() {
    const term = search.value.trim().toLowerCase();
    const filtered = sortedProvinces(sort.value).filter(
      (province) =>
        province.name.toLowerCase().includes(term) || province.region.toLowerCase().includes(term),
    );
    body.innerHTML =
      filtered.length === 0
        ? '<tr><td colspan="3">No province matches that search. Try a shorter term, such as “Java” or “Papua”.</td></tr>'
        : filtered.map(rowFor).join('');
    count.textContent = `${filtered.length} of 38 provinces shown`;
  }

  search.addEventListener('input', refresh);
  sort.addEventListener('change', refresh);

  const csvButton = root.querySelector('#province-csv');
  if (csvButton) {
    csvButton.addEventListener('click', () => {
      const lines = ['Province,Island region,Population band,Population (million, BPS mid-2024 rounded)'];
      for (const province of sortedProvinces('name')) {
        const pop = province.pop === null ? '' : province.pop.toFixed(1);
        lines.push(`"${province.name}","${province.region}","${bandLabel(province.band)}","${pop}"`);
      }
      const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'garis-nusantara-provinces.csv';
      link.click();
      URL.revokeObjectURL(url);
    });
  }

  const compareA = root.querySelector('#compare-a');
  const compareB = root.querySelector('#compare-b');
  const panel = root.querySelector('#compare-panel');
  const verdict = root.querySelector('#compare-verdict');
  if (compareA && compareB && panel && verdict) {
    function drawCompare() {
      const a = PROVINCES.find((p) => p.name === compareA.value);
      const b = PROVINCES.find((p) => p.name === compareB.value);
      if (!a || !b) return;
      panel.innerHTML = compareCard(a) + compareCard(b);
      verdict.textContent = compareVerdict(a, b);
    }
    compareA.addEventListener('change', drawCompare);
    compareB.addEventListener('change', drawCompare);
    drawCompare();
  }
}
