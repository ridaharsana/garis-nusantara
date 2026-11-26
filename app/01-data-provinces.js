// Province data for GARIS NUSANTARA.
// Population figures are BPS (Statistics Indonesia) mid-2024 estimates.
// The twelve largest provinces carry rounded point values in millions;
// every province carries a population band so no small-province figure is
// presented as more precise than the source warrants. Tile coordinates
// (x, y) place each province on the atlas tile grid, west to east.

export const POPULATION_BANDS = [
  { id: 'over40', label: 'Over 40 million', short: '>40m' },
  { id: 'from20to40', label: '20–40 million', short: '20–40m' },
  { id: 'from10to20', label: '10–20 million', short: '10–20m' },
  { id: 'from5to10', label: '5–10 million', short: '5–10m' },
  { id: 'from2to5', label: '2–5 million', short: '2–5m' },
  { id: 'under2', label: 'Under 2 million', short: '<2m' },
];

export const PROVINCE_SOURCE = 'BPS – Statistics Indonesia, mid-2024 estimates';

export const PROVINCES = [
  { name: 'Aceh', region: 'Sumatra', band: 'from5to10', pop: 5.5, x: 1, y: 2 },
  { name: 'North Sumatra', region: 'Sumatra', band: 'from10to20', pop: 15.6, x: 2, y: 3 },
  { name: 'West Sumatra', region: 'Sumatra', band: 'from5to10', pop: 5.8, x: 2, y: 4 },
  { name: 'Riau', region: 'Sumatra', band: 'from5to10', pop: 6.7, x: 3, y: 4 },
  { name: 'Riau Islands', region: 'Sumatra', band: 'from2to5', pop: null, x: 4, y: 3 },
  { name: 'Jambi', region: 'Sumatra', band: 'from2to5', pop: null, x: 3, y: 5 },
  { name: 'South Sumatra', region: 'Sumatra', band: 'from5to10', pop: 8.8, x: 4, y: 5 },
  { name: 'Bangka Belitung', region: 'Sumatra', band: 'under2', pop: null, x: 5, y: 4 },
  { name: 'Bengkulu', region: 'Sumatra', band: 'from2to5', pop: null, x: 2, y: 5 },
  { name: 'Lampung', region: 'Sumatra', band: 'from5to10', pop: 9.4, x: 4, y: 6 },
  { name: 'Banten', region: 'Java', band: 'from10to20', pop: 12.4, x: 5, y: 6 },
  { name: 'Jakarta', region: 'Java', band: 'from10to20', pop: 10.6, x: 6, y: 6 },
  { name: 'West Java', region: 'Java', band: 'over40', pop: 49.9, x: 7, y: 6 },
  { name: 'Central Java', region: 'Java', band: 'from20to40', pop: 37.9, x: 8, y: 6 },
  { name: 'Yogyakarta', region: 'Java', band: 'from2to5', pop: null, x: 8, y: 7 },
  { name: 'East Java', region: 'Java', band: 'over40', pop: 41.8, x: 9, y: 6 },
  { name: 'West Kalimantan', region: 'Kalimantan', band: 'from5to10', pop: null, x: 5, y: 2 },
  { name: 'Central Kalimantan', region: 'Kalimantan', band: 'from2to5', pop: null, x: 6, y: 3 },
  { name: 'South Kalimantan', region: 'Kalimantan', band: 'from2to5', pop: null, x: 7, y: 4 },
  { name: 'East Kalimantan', region: 'Kalimantan', band: 'from2to5', pop: 3.9, x: 7, y: 2 },
  { name: 'North Kalimantan', region: 'Kalimantan', band: 'under2', pop: null, x: 8, y: 1 },
  { name: 'North Sulawesi', region: 'Sulawesi', band: 'from2to5', pop: 2.7, x: 10, y: 2 },
  { name: 'Gorontalo', region: 'Sulawesi', band: 'under2', pop: null, x: 9, y: 2 },
  { name: 'Central Sulawesi', region: 'Sulawesi', band: 'from2to5', pop: null, x: 10, y: 3 },
  { name: 'West Sulawesi', region: 'Sulawesi', band: 'under2', pop: null, x: 9, y: 4 },
  { name: 'South Sulawesi', region: 'Sulawesi', band: 'from5to10', pop: 9.5, x: 10, y: 4 },
  { name: 'Southeast Sulawesi', region: 'Sulawesi', band: 'from2to5', pop: null, x: 11, y: 4 },
  { name: 'Bali', region: 'Bali–Nusa Tenggara', band: 'from2to5', pop: 4.3, x: 10, y: 6 },
  { name: 'West Nusa Tenggara', region: 'Bali–Nusa Tenggara', band: 'from5to10', pop: null, x: 11, y: 6 },
  { name: 'East Nusa Tenggara', region: 'Bali–Nusa Tenggara', band: 'from5to10', pop: null, x: 12, y: 6 },
  { name: 'Maluku', region: 'Maluku', band: 'under2', pop: null, x: 12, y: 3 },
  { name: 'North Maluku', region: 'Maluku', band: 'under2', pop: null, x: 12, y: 2 },
  { name: 'Southwest Papua', region: 'Papua', band: 'under2', pop: null, x: 13, y: 3 },
  { name: 'West Papua', region: 'Papua', band: 'under2', pop: null, x: 13, y: 2 },
  { name: 'Papua', region: 'Papua', band: 'from2to5', pop: 4.3, approx: true, x: 14, y: 2 },
  { name: 'Central Papua', region: 'Papua', band: 'under2', pop: null, x: 14, y: 3 },
  { name: 'Highland Papua', region: 'Papua', band: 'under2', pop: null, x: 14, y: 4 },
  { name: 'South Papua', region: 'Papua', band: 'under2', pop: null, x: 15, y: 4 },
];

export function bandLabel(bandId) {
  const found = POPULATION_BANDS.find((band) => band.id === bandId);
  return found ? found.label : bandId;
}

export function bandRank(bandId) {
  return POPULATION_BANDS.findIndex((band) => band.id === bandId);
}

export function provincesByPopulation() {
  return PROVINCES.filter((province) => province.pop !== null)
    .slice()
    .sort((a, b) => b.pop - a.pop);
}

export function regionList() {
  const seen = [];
  for (const province of PROVINCES) {
    if (!seen.includes(province.region)) seen.push(province.region);
  }
  return seen;
}
