// Provinces view — all 38 provinces in one searchable, sortable table.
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
  </div>
  <table class="data-table">
    <thead><tr><th>Province</th><th>Island region</th><th>Population</th></tr></thead>
    <tbody id="province-rows">${rows}</tbody>
  </table>
  <p class="meaning" style="margin-top:14px"><strong>How to read this table:</strong> population values in millions are BPS mid-2024
  estimates, rounded to one decimal. Band-only provinces are shown by band because the atlas prints a precise
  value only where the brief's verified list carries one — see <a href="#/about">Sources &amp; Method</a>.</p>`;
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
}
