// National indicator series for GARIS NUSANTARA.
// Every figure below comes from the verified source list for this atlas:
// BPS (Statistics Indonesia) releases for 2024 unless a source line says
// otherwise. Views print the source and year next to each figure.

export const HEADLINE_KPIS = [
  { label: 'Population', value: '281.6 million', note: 'mid-2024', source: 'BPS, 2024' },
  { label: 'Gross domestic product', value: 'Rp 22,139 trillion', note: 'nominal, 2024', source: 'BPS, 2024' },
  { label: 'Economic growth', value: '5.03%', note: 'year on year, 2024', source: 'BPS, 2024' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', note: '≈ US$4,960, 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.57%', note: '24.06 million people, Sep 2024', source: 'BPS, Sep 2024' },
  { label: 'Open unemployment', value: '4.91%', note: 'Aug 2024', source: 'BPS Sakernas, Aug 2024' },
];

export const GDP_GROWTH_SERIES = {
  source: 'BPS – Statistics Indonesia, 2024',
  unit: '% year on year',
  points: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

export const GDP_BY_SECTOR = {
  source: 'BPS – Statistics Indonesia, 2024',
  unit: '% share of GDP',
  items: [
    { label: 'Manufacturing', value: 18.98 },
    { label: 'Trade', value: 13.07 },
    { label: 'Agriculture, forestry & fisheries', value: 12.61 },
    { label: 'Construction', value: 10.09 },
    { label: 'Mining', value: 9.15 },
  ],
};

export const GDP_BY_ISLAND = {
  source: 'BPS – Statistics Indonesia, 2024',
  unit: '% share of GDP',
  items: [
    { label: 'Java', value: 57.02 },
    { label: 'Sumatra', value: 22.12 },
    { label: 'Kalimantan', value: 8.24 },
    { label: 'Sulawesi', value: 7.12 },
    { label: 'Bali–Nusa Tenggara', value: 2.81 },
    { label: 'Maluku–Papua', value: 2.69 },
  ],
};

export const POVERTY_SERIES = {
  source: 'BPS – Statistics Indonesia, September rounds',
  unit: '% of population',
  points: [
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],
};

export const WELLBEING_FIGURES = [
  { label: 'Poverty — urban', value: '6.66%', source: 'BPS, Sep 2024' },
  { label: 'Poverty — rural', value: '11.34%', source: 'BPS, Sep 2024' },
  { label: 'Poverty line', value: 'Rp 595,242', note: 'per person per month', source: 'BPS, Sep 2024' },
  { label: 'Labour force', value: '152.11 million', source: 'BPS Sakernas, Aug 2024' },
  { label: 'Employed', value: '144.64 million', source: 'BPS Sakernas, Aug 2024' },
  { label: 'Human Development Index', value: '75.02', source: 'BPS, 2024' },
  { label: 'Life expectancy at birth', value: '74.15 years', source: 'BPS, HDI component 2024' },
  { label: 'Internet users', value: '79.5%', note: '≈ 221.6 million people', source: 'APJII, 2024' },
];

export const TRADE_FIGURES = [
  { label: 'Exports', value: 'US$264.70 billion', source: 'BPS, 2024' },
  { label: 'Imports', value: 'US$233.66 billion', source: 'BPS, 2024' },
  { label: 'Trade surplus', value: 'US$31.04 billion', source: 'BPS, 2024' },
];

export const ECONOMY_FIGURES = [
  { label: 'Inflation', value: '1.57%', note: 'year on year, Dec 2024', source: 'BPS, Dec 2024' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', note: '≈ US$4,960', source: 'BPS, 2024' },
  { label: 'Capital city population', value: '10.56 million', note: 'Jakarta province, estimate', source: 'BPS, 2024' },
];

export const AGE_STRUCTURE = {
  source: 'World Bank, 2024 (approximate)',
  unit: '% of population',
  items: [
    { label: 'Age 0–14', value: 24 },
    { label: 'Age 15–64', value: 69 },
    { label: 'Age 65 and over', value: 7 },
  ],
};

export const SOURCE_LIST = [
  { name: 'BPS – Statistics Indonesia, National Accounts 2024', covers: 'GDP, growth, sector and island shares, GDP per capita' },
  { name: 'BPS – Statistics Indonesia, Population estimates mid-2024', covers: 'Total population, province populations, Jakarta population' },
  { name: 'BPS – Statistics Indonesia, Poverty profile September 2024', covers: 'Poverty rate, urban and rural poverty, poverty line' },
  { name: 'BPS Sakernas, August 2024', covers: 'Open unemployment, labour force, employment' },
  { name: 'BPS – Statistics Indonesia, Human Development Index 2024', covers: 'HDI 75.02, life expectancy 74.15 years' },
  { name: 'BPS – Statistics Indonesia, Consumer prices December 2024', covers: 'Inflation 1.57% year on year' },
  { name: 'BPS – Statistics Indonesia, Foreign trade 2024', covers: 'Exports, imports and trade balance' },
  { name: 'World Bank, World Development Indicators 2024', covers: 'Age structure (approximate shares)' },
  { name: 'APJII (Indonesian Internet Service Providers Association), 2024 survey', covers: 'Internet penetration 79.5%' },
];
