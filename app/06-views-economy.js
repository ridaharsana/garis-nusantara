// Economy view — output by sector and island, the growth series, and a
// working value/share toggle on the sector chart, plus trade and price cards.

import {
  GDP_BY_ISLAND,
  GDP_BY_SECTOR,
  GDP_GROWTH_SERIES,
  ECONOMY_FIGURES,
  TRADE_FIGURES,
} from './02-data-indicators.js';
import { renderBarChart, renderLineChart } from './03-charts.js';

const SECTOR_TOTAL_SHARE = 100;

function figureCard(figure) {
  return (
    `<article class="mini-card"><p class="kpi-label">${figure.label}</p>` +
    `<p class="mini-value">${figure.value}</p>` +
    (figure.note ? `<p>${figure.note}</p>` : '') +
    `<span class="src">Source: ${figure.source}</span></article>`
  );
}

export function renderEconomyView() {
  const growth = renderLineChart(GDP_GROWTH_SERIES, { title: 'GDP growth 2020 to 2024' });
  const islands = renderBarChart(GDP_BY_ISLAND, {
    title: 'Share of GDP by island group',
    colors: ['#c1272d', '#0e7a6d', '#43536e', '#d4694a', '#7fb3a8', '#8f1d22'],
  });
  const trade = TRADE_FIGURES.map(figureCard).join('');
  const economyCards = ECONOMY_FIGURES.map(figureCard).join('');
  return `
  <section class="masthead">
    <p class="kicker">Section · Economy</p>
    <h1>An economy of<br>Rp 22,139 trillion</h1>
    <p class="lede">Indonesia's gross domestic product grew 5.03% in 2024, with a trade surplus of
    US$31.04 billion. Manufacturing is the largest sector and Java produces 57.02% of output.
    The sector chart's toggle switches between share of GDP and approximate rupiah value.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>What the economy makes</h2>
  <span class="section-src">${GDP_BY_SECTOR.source}</span></div>
  <div class="chart-card">
    <h3>GDP by sector, 2024</h3>
    <p class="chart-sub" id="sector-chart-sub">Share of GDP, percent. The five largest sectors together make 63.90% of output.</p>
    <div class="controls" role="group" aria-label="Sector chart units">
      <label for="sector-mode">Show:</label>
      <select id="sector-mode">
        <option value="share" selected>Share of GDP (%)</option>
        <option value="value">Value (Rp trillion, ≈)</option>
      </select>
    </div>
    <div id="sector-chart">${renderBarChart(GDP_BY_SECTOR, { title: 'Share of GDP by sector', colors: ['#0e7a6d', '#c1272d', '#43536e', '#d4694a', '#7fb3a8'] })}</div>
    <span class="src">Source: ${GDP_BY_SECTOR.source}. Rupiah values are the sector share applied to total GDP of Rp 22,139 trillion, so they are approximate.</span>
  </div>

  <div class="two-col">
    <div class="chart-card">
      <h3>GDP by island, 2024</h3>
      <p class="chart-sub">Share of GDP, percent. Source: ${GDP_BY_ISLAND.source}</p>
      ${islands}
    </div>
    <div class="chart-card">
      <h3>GDP growth, 2020–2024</h3>
      <p class="chart-sub">Percent year on year. Source: ${GDP_GROWTH_SERIES.source}</p>
      ${growth}
    </div>
  </div>

  <div class="section-head trade-head"><span class="section-num">02</span><h2>Trade and prices</h2></div>
  <div class="card-grid" style="margin-bottom:12px">${trade}</div>
  <div class="card-grid">${economyCards}</div>
  <p class="meaning"><strong>What this means:</strong> exports earned US$31.04 billion more than imports cost in 2024,
  while inflation of 1.57% in December 2024 was the calmest price backdrop in years — growth near 5% with stable prices.</p>`;
}

export function bindEconomyView(root) {
  const select = root.querySelector('#sector-mode');
  const holder = root.querySelector('#sector-chart');
  const sub = root.querySelector('#sector-chart-sub');
  if (!select || !holder) return;
  select.addEventListener('change', () => {
    if (select.value === 'value') {
      const totalTrillion = 22139;
      const valued = {
        source: GDP_BY_SECTOR.source,
        items: GDP_BY_SECTOR.items.map((item) => ({
          label: item.label,
          value: Math.round((item.value / SECTOR_TOTAL_SHARE) * totalTrillion),
        })),
      };
      holder.innerHTML = renderBarChart(valued, {
        title: 'Sector value in rupiah trillion',
        colors: ['#0e7a6d', '#c1272d', '#43536e', '#d4694a', '#7fb3a8'],
      });
      if (sub) sub.textContent = 'Approximate value, Rp trillion (share of GDP applied to Rp 22,139 trillion total).';
    } else {
      holder.innerHTML = renderBarChart(GDP_BY_SECTOR, {
        title: 'Share of GDP by sector',
        colors: ['#0e7a6d', '#c1272d', '#43536e', '#d4694a', '#7fb3a8'],
      });
      if (sub) sub.textContent = 'Share of GDP, percent. The five largest sectors together make 63.90% of output.';
    }
  });
}
