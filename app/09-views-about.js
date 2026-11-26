// About view — sources and method: every release behind the figures,
// how the charts are drawn, and the atlas's rounding rules.

import { SOURCE_LIST } from './02-data-indicators.js';

export function renderAboutView() {
  const sources = SOURCE_LIST.map(
    (source) => `<li><strong>${source.name}</strong><br><span class="covers">Covers: ${source.covers}</span></li>`,
  ).join('');
  return `
  <section class="masthead">
    <p class="kicker">Section · Sources &amp; Method</p>
    <h1>Where every<br>number comes from</h1>
    <p class="lede">An atlas is only as good as its sources. Every figure in GARIS NUSANTARA is printed
    with its source and year on the page where it appears; this page lists the releases behind them
    and explains the choices made in drawing the charts.</p>
  </section>

  <div class="section-head"><span class="section-num">01</span><h2>The sources</h2></div>
  <ol class="source-list">${sources}</ol>

  <div class="section-head"><span class="section-num">02</span><h2>How to read the charts</h2></div>
  <div class="prose">
    <h3>Line charts</h3>
    <p>Growth and poverty are drawn as line charts over the years 2020–2024. Each point is labelled with its
    value, and the horizontal axis line marks zero where a series crosses it, as GDP growth did in 2020.</p>
    <h3>Bar charts</h3>
    <p>Sector, island and age shares are drawn as horizontal bars so long names stay readable. Values are
    percentages of the whole named in the chart's subtitle; the five largest sectors sum to 63.90% of GDP,
    and the island shares sum to 100%.</p>
    <h3>The tile map</h3>
    <p>The province map is a tile grid: one square per province, placed roughly where the province lies and
    coloured by population band. A tile grid gives Papua's six provinces the same visual weight as Java's —
    a geographic map would shrink the small provinces to invisibility.</p>
  </div>

  <div class="section-head"><span class="section-num">03</span><h2>Rounding and honesty rules</h2></div>
  <div class="prose">
    <p>Province populations are BPS mid-2024 estimates rounded to one decimal of a million. The atlas prints a
    point value only for the twelve largest provinces and for Jakarta's 10.56 million capital figure; other
    provinces are grouped into bands (over 40 million down to under 2 million) rather than given invented precision.</p>
    <p>Figures marked ≈ are approximations: Papua's 4.3 million (pre-reorganisation figures vary between releases),
    the rupiah sector values on the Economy page (sector shares applied to the GDP total), GDP per capita in
    US dollars, and the World Bank age-structure shares.</p>
    <p>GARIS NUSANTARA is an independent atlas. It is not published by BPS or any government body, and it uses
    no official logo or branding; the figures are BPS's, the presentation is ours.</p>
  </div>`;
}
