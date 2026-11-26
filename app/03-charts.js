// Chart builders for GARIS NUSANTARA.
// Each function returns an inline SVG (or HTML grid) string built purely
// from the data it is given — no images, no network, no libraries.

import { POPULATION_BANDS } from './01-data-provinces.js';

const BAND_FILLS = ['#8f1d22', '#c1272d', '#d4694a', '#0e7a6d', '#7fb3a8', '#cfd8ce'];

export function bandFill(bandId) {
  const index = POPULATION_BANDS.findIndex((band) => band.id === bandId);
  return BAND_FILLS[index === -1 ? BAND_FILLS.length - 1 : index];
}

function escapeText(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function renderLineChart(series, options = {}) {
  const width = 640;
  const height = 175;
  const padLeft = 46;
  const padRight = 16;
  const padTop = 12;
  const padBottom = 26;
  const values = series.points.map((point) => point.value);
  const rawMin = Math.min(0, ...values);
  const rawMax = Math.max(...values);
  const span = rawMax - rawMin || 1;
  const min = rawMin - span * 0.12;
  const max = rawMax + span * 0.18;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const xFor = (i) => padLeft + (plotW * i) / (series.points.length - 1);
  const yFor = (v) => padTop + plotH - ((v - min) / (max - min)) * plotH;
  const zeroY = yFor(0);
  const linePath = series.points
    .map((point, i) => `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(1)},${yFor(point.value).toFixed(1)}`)
    .join(' ');
  const dots = series.points
    .map(
      (point, i) =>
        `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(point.value).toFixed(1)}" r="4.5" fill="#c1272d" stroke="#faf6ee" stroke-width="1.5"/>` +
        `<text x="${xFor(i).toFixed(1)}" y="${(yFor(point.value) - 10).toFixed(1)}" text-anchor="middle" class="chart-value">${point.value.toFixed(2)}</text>` +
        `<text x="${xFor(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" class="chart-label">${point.year}</text>`,
    )
    .join('');
  const color = options.color ?? '#c1272d';
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart-svg" aria-label="${escapeText(options.title ?? 'Line chart')}">` +
    `<line x1="${padLeft}" y1="${zeroY.toFixed(1)}" x2="${width - padRight}" y2="${zeroY.toFixed(1)}" stroke="#16233a" stroke-width="1" opacity="0.45"/>` +
    `<path d="${linePath}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
    dots +
    `</svg>`
  );
}

export function renderBarChart(data, options = {}) {
  const rowH = 28;
  const labelW = 218;
  const valueW = 74;
  const width = 640;
  const height = data.items.length * rowH + 8;
  const max = Math.max(...data.items.map((item) => item.value));
  const barArea = width - labelW - valueW;
  const rows = data.items
    .map((item, i) => {
      const y = i * rowH + 4;
      const barW = Math.max(2, (item.value / max) * barArea);
      const fill = options.colors ? options.colors[i % options.colors.length] : '#0e7a6d';
      return (
        `<text x="0" y="${y + 15}" class="chart-label chart-label-left">${escapeText(item.label)}</text>` +
        `<rect x="${labelW}" y="${y + 3}" width="${barW.toFixed(1)}" height="15" fill="${fill}"/>` +
        `<text x="${(labelW + barW + 7).toFixed(1)}" y="${y + 15}" class="chart-value">${item.value.toFixed(2)}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart-svg" aria-label="${escapeText(options.title ?? 'Bar chart')}">${rows}</svg>`;
}

export function renderTileGridMap(provinces) {
  const tiles = provinces
    .map(
      (province) =>
        `<button type="button" class="tile" data-province="${escapeText(province.name)}" ` +
        `style="grid-column:${province.x};grid-row:${province.y};background:${bandFill(province.band)};color:${province.band === 'from2to5' || province.band === 'under2' ? '#16233a' : '#ffffff'}" ` +
        `title="${escapeText(province.name)} — ${escapeText(province.region)}">` +
        `<span class="tile-name">${escapeText(shortTileName(province.name))}</span></button>`,
    )
    .join('');
  const legend = POPULATION_BANDS.map(
    (band) =>
      `<span class="legend-item"><span class="legend-swatch" style="background:${bandFill(band.id)}"></span>${escapeText(band.label)}</span>`,
  ).join('');
  return `<div class="tile-grid" role="group" aria-label="Tile grid map of the 38 provinces">${tiles}</div><div class="tile-legend">${legend}</div>`;
}

function shortTileName(name) {
  const shorts = {
    'North Sumatra': 'N. Sumatra',
    'South Sumatra': 'S. Sumatra',
    'West Sumatra': 'W. Sumatra',
    'North Sulawesi': 'N. Sulawesi',
    'South Sulawesi': 'S. Sulawesi',
    'Central Sulawesi': 'C. Sulawesi',
    'West Sulawesi': 'W. Sulawesi',
    'Southeast Sulawesi': 'SE Sulawesi',
    'West Kalimantan': 'W. Kalimantan',
    'East Kalimantan': 'E. Kalimantan',
    'Central Kalimantan': 'C. Kalimantan',
    'South Kalimantan': 'S. Kalimantan',
    'North Kalimantan': 'N. Kalimantan',
    'West Nusa Tenggara': 'W. Nusa Tenggara',
    'East Nusa Tenggara': 'E. Nusa Tenggara',
    'North Maluku': 'N. Maluku',
    'Southwest Papua': 'SW Papua',
    'Highland Papua': 'Highland Papua',
    'Central Papua': 'C. Papua',
    'Bangka Belitung': 'Bangka Belitung',
    'Riau Islands': 'Riau Islands',
  };
  return shorts[name] ?? name;
}
