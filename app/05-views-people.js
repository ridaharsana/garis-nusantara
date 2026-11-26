// People view — the 38-province tile map with a working tile selector,
// the twelve largest provinces, age structure and human development cards.

import {
  PROVINCES,
  PROVINCE_SOURCE,
  bandLabel,
  provincesByPopulation,
} from './01-data-provinces.js';
import { AGE_STRUCTURE, WELLBEING_FIGURES } from './02-data-indicators.js';
import { renderBarChart, renderTileGridMap } from './03-charts.js';

export function renderPeopleView() {
  const topRows = provincesByPopulation()
    .slice(0, 12)
    .map(
      (province, i) =>
        `<tr><td class="num">${i + 1}</td><td>${province.name}</td><td>${province.region}</td>` +
        `<td class="num">${province.approx ? '≈ ' : ''}${province.pop.toFixed(1)}</td></tr>`,
    )
    .join('');
  const ageChart = renderBarChart(AGE_STRUCTURE, {
    title: 'Age structure',
    colors: ['#d4694a', '#0e7a6d', '#43536e'],
  });
  const hdi = WELLBEING_FIGURES.find((figure) => figure.label === 'Human Development Index');
  const life = WELLBEING_FIGURES.find((figure) => figure.label === 'Life expectancy at birth');
  return `
  <section class="masthead">
    <p class="kicker">Section · People</p>
    <h1>281.6 million people,<br>38 provinces</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. Half of its people live in
    just three Javanese provinces; the tile map below gives every province one square, coloured by
    its population band. Select a tile to read the province's band and its rank among the twelve largest.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>The province tile map</h2>
  <span class="section-src">${PROVINCE_SOURCE}</span></div>
  <div class="chart-card tile-map-card">
    <h3>One tile per province, coloured by population</h3>
    <p class="chart-sub">Tiles sit roughly where the provinces lie, west to east. Select any tile for its detail panel.</p>
    ${renderTileGridMap(PROVINCES)}
    <div class="tile-detail" id="tile-detail">
      <h3 id="tile-detail-name">West Java</h3>
      <p id="tile-detail-text">Largest province — over 40 million people (49.9 million, rounded), rank 1 of the twelve largest, in Java. Source: ${PROVINCE_SOURCE}.</p>
    </div>
  </div>

  <div class="section-head"><span class="section-num">02</span><h2>The twelve largest provinces</h2>
  <span class="section-src">Population in millions, rounded · ${PROVINCE_SOURCE}</span></div>
  <table class="data-table">
    <thead><tr><th class="num">Rank</th><th>Province</th><th>Island region</th><th class="num">Population (m)</th></tr></thead>
    <tbody>${topRows}</tbody>
  </table>

  <div class="section-head"><span class="section-num">03</span><h2>A young, working-age country</h2></div>
  <div class="two-col">
    <div class="chart-card">
      <h3>Age structure, 2024</h3>
      <p class="chart-sub">Share of population by age group, percent (≈). Source: ${AGE_STRUCTURE.source}</p>
      ${ageChart}
    </div>
    <div>
      <article class="mini-card" style="margin-bottom:12px">
        <p class="kpi-label">Human Development Index</p>
        <p class="mini-value">${hdi.value}</p>
        <p>Indonesia's composite score for health, schooling and living standards.</p>
        <span class="src">Source: ${hdi.source}</span>
      </article>
      <article class="mini-card">
        <p class="kpi-label">Life expectancy at birth</p>
        <p class="mini-value">${life.value}</p>
        <p>The health component of the 2024 Human Development Index.</p>
        <span class="src">Source: ${life.source}</span>
      </article>
    </div>
  </div>`;
}

export function bindPeopleView(root) {
  const nameEl = root.querySelector('#tile-detail-name');
  const textEl = root.querySelector('#tile-detail-text');
  if (!nameEl || !textEl) return;
  const ranked = provincesByPopulation();
  root.querySelectorAll('.tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      root.querySelectorAll('.tile.selected').forEach((other) => other.classList.remove('selected'));
      tile.classList.add('selected');
      const province = PROVINCES.find((entry) => entry.name === tile.dataset.province);
      if (!province) return;
      const rankAt = ranked.findIndex((entry) => entry.name === province.name);
      const rankText =
        rankAt === -1 || rankAt >= 12
          ? 'outside the twelve largest provinces'
          : `rank ${rankAt + 1} of the twelve largest`;
      const popText =
        province.pop === null
          ? `Population band: ${bandLabel(province.band).toLowerCase()}`
          : `${province.approx ? '≈ ' : ''}${province.pop.toFixed(1)} million people (rounded) — ${bandLabel(province.band).toLowerCase()}`;
      nameEl.textContent = province.name;
      textEl.textContent = `${popText}, ${rankText}, in ${province.region}. Source: ${PROVINCE_SOURCE}.`;
    });
  });
}
