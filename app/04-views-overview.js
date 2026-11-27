// Overview view — the atlas cover: headline figures, the two headline
// trends (growth and poverty) side by side, sector and island charts,
// and cards linking to every other section.

import {
  HEADLINE_KPIS,
  GDP_GROWTH_SERIES,
  POVERTY_SERIES,
  GDP_BY_SECTOR,
  GDP_BY_ISLAND,
} from './02-data-indicators.js';
import { renderLineChart, renderBarChart } from './03-charts.js';

function kpiCard(kpi) {
  return (
    `<article class="kpi-card"><p class="kpi-label">${kpi.label}</p>` +
    `<p class="kpi-value">${kpi.value}</p><p class="kpi-note">${kpi.note}</p>` +
    `<span class="src">Source: ${kpi.source}</span></article>`
  );
}

export function renderOverviewView() {
  const kpis = HEADLINE_KPIS.map(kpiCard).join('');
  const growth = renderLineChart(GDP_GROWTH_SERIES, { title: 'GDP growth 2020 to 2024' });
  const poverty = renderLineChart(POVERTY_SERIES, { title: 'Poverty rate, September 2020 to 2024' });
  const sectors = renderBarChart(GDP_BY_SECTOR, {
    title: 'Share of GDP by sector',
    colors: ['#0e7a6d', '#c1272d', '#43536e', '#d4694a', '#7fb3a8'],
  });
  const islands = renderBarChart(GDP_BY_ISLAND, {
    title: 'Share of GDP by island group',
    colors: ['#c1272d', '#0e7a6d', '#43536e', '#d4694a', '#7fb3a8', '#8f1d22'],
  });
  return `
  <section class="masthead">
    <p class="kicker">A statistical atlas of Indonesia · 2024 edition</p>
    <h1>Indonesia, measured<br>from Sabang to Merauke</h1>
    <p class="lede">281.6 million people, 38 provinces, one economy growing at 5.03%.
    This atlas gathers the country's official figures — population, output, poverty and work —
    each printed with its source and year, so every number can be traced.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>The country in six figures</h2>
  <span class="section-src">BPS – Statistics Indonesia</span></div>
  <div class="kpi-band">${kpis}</div>

  <div class="section-head"><span class="section-num">02</span><h2>Two trends, and the shape of the economy</h2></div>
  <div class="two-col">
    <div class="chart-card">
      <h3>GDP growth, 2020–2024</h3>
      <p class="chart-sub">Percent year on year. Source: ${GDP_GROWTH_SERIES.source}</p>
      ${growth}
    </div>
    <div class="chart-card">
      <h3>Poverty rate, Sep 2020–2024</h3>
      <p class="chart-sub">Percent of population, September rounds — falling every year since 2020. Source: ${POVERTY_SERIES.source}</p>
      ${poverty}
    </div>
  </div>
  <div class="two-col">
    <div class="chart-card">
      <h3>GDP by sector, 2024</h3>
      <p class="chart-sub">Share of GDP, percent. Source: ${GDP_BY_SECTOR.source}</p>
      ${sectors}
    </div>
    <div class="chart-card">
      <h3>GDP by island, 2024</h3>
      <p class="chart-sub">Share of GDP, percent. Java alone produces more than half. Source: ${GDP_BY_ISLAND.source}</p>
      ${islands}
    </div>
  </div>

  <div class="section-head"><span class="section-num">03</span><h2>Explore the atlas</h2></div>
  <div class="explore-grid">
    <a class="explore-card" href="#/people"><h3>People</h3>
      <p>281.6 million residents, a tile map of all 38 provinces, the twelve largest provinces and the age structure.</p>
      <span class="go">Open People →</span></a>
    <a class="explore-card" href="#/economy"><h3>Economy</h3>
      <p>Rp 22,139 trillion of output: sectors, islands, foreign trade, inflation and income per person.</p>
      <span class="go">Open Economy →</span></a>
    <a class="explore-card" href="#/wellbeing"><h3>Wellbeing</h3>
      <p>Poverty down to 8.57%, unemployment at 4.91%, an HDI of 75.02 and four in five people online.</p>
      <span class="go">Open Wellbeing →</span></a>
    <a class="explore-card" href="#/provinces"><h3>Provinces A–Z</h3>
      <p>Search and sort all 38 provinces by name, population band and island region.</p>
      <span class="go">Open Provinces A–Z →</span></a>
    <a class="explore-card" href="#/about"><h3>Sources &amp; Method</h3>
      <p>Every release behind these figures, how the charts are drawn and why some numbers are rounded.</p>
      <span class="go">Open Sources &amp; Method →</span></a>
    <a class="explore-card" href="#/people"><h3>The tile map</h3>
      <p>One square per province, coloured by how many people live there. Select any tile to read its band and rank.</p>
      <span class="go">Open the tile map →</span></a>
  </div>`;
}
