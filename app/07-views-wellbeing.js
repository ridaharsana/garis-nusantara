// Wellbeing view — poverty, work, development and connectivity, each
// figure with its source and a one-line explanation of what it means.

import { POVERTY_SERIES, WELLBEING_FIGURES } from './02-data-indicators.js';
import { renderBarChart, renderLineChart } from './03-charts.js';

function pick(label) {
  return WELLBEING_FIGURES.find((figure) => figure.label === label);
}

function card(figure, blurb) {
  return (
    `<article class="mini-card"><p class="kpi-label">${figure.label}</p>` +
    `<p class="mini-value">${figure.value}</p><p>${blurb}</p>` +
    (figure.note ? `<p>${figure.note}</p>` : '') +
    `<span class="src">Source: ${figure.source}</span></article>`
  );
}

export function renderWellbeingView() {
  const povertyChart = renderLineChart(POVERTY_SERIES, {
    title: 'Poverty rate 2020 to 2024',
    color: '#0e7a6d',
  });
  const urbanRural = renderBarChart(
    {
      source: 'BPS, Sep 2024',
      items: [
        { label: 'Urban poverty', value: 6.66 },
        { label: 'Rural poverty', value: 11.34 },
        { label: 'National poverty', value: 8.57 },
      ],
    },
    { title: 'Poverty by place of residence', colors: ['#0e7a6d', '#c1272d', '#43536e'] },
  );
  return `
  <section class="masthead">
    <p class="kicker">Section · Wellbeing</p>
    <h1>Fewer poor, more<br>people online</h1>
    <p class="lede">Poverty fell to 8.57% in September 2024 — 24.06 million people, the lowest share in this
    five-year series. Work is plentiful but not universal: unemployment stood at 4.91% in August 2024,
    and rural poverty remains close to double the urban rate.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>Poverty is falling</h2>
  <span class="section-src">${POVERTY_SERIES.source}</span></div>
  <div class="two-col">
    <div class="chart-card">
      <h3>Poverty rate, September 2020–2024</h3>
      <p class="chart-sub">Percent of the population below the poverty line.</p>
      ${povertyChart}
    </div>
    <div class="chart-card">
      <h3>Urban against rural, Sep 2024</h3>
      <p class="chart-sub">Percent of residents in poverty, by place of residence. Source: BPS, Sep 2024</p>
      ${urbanRural}
    </div>
  </div>
  <p class="meaning"><strong>What this means:</strong> the poverty line was Rp 595,242 per person per month in September 2024;
  a household is counted poor when its spending falls below that line. The fall from 10.19% in 2020 to 8.57% in 2024
  is real progress, concentrated in towns and cities.</p>

  <div class="section-head"><span class="section-num">02</span><h2>Work and development</h2></div>
  <div class="card-grid" style="margin-bottom:12px">
    ${card(pick('Labour force'), 'Everyone aged 15 and over who is working or looking for work.')}
    ${card(pick('Employed'), 'People in work in the August 2024 survey week — open unemployment was 4.91%.')}
    ${card(pick('Poverty line'), 'The monthly spending threshold below which a person is counted as poor.')}
  </div>
  <div class="card-grid">
    ${card(pick('Human Development Index'), 'Health, schooling and living standards in one score, out of 100.')}
    ${card(pick('Life expectancy at birth'), 'How long a newborn is expected to live at 2024 mortality rates.')}
    ${card(pick('Internet users'), 'Share of the population online — the base for digital public services.')}
  </div>`;
}
