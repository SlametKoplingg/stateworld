// stateworld — real national statistics.
// Sources: World Bank World Development Indicators (accessed 28 Nov 2026) for
// population, GDP, life expectancy, urban share, age 65+, labour-force
// participation, tertiary attainment and internet use; UN World Population
// Prospects 2024 for median age; national home-ownership statistics
// (Wikipedia / HOFINET compilation) for the own/rent split, year as listed.
// Series anchors are 1990, 2000, 2010, 2020, 2024; values between anchors
// are linearly interpolated by valueAt().

export const YEARS = [1990, 2000, 2010, 2020, 2024];

export const QUESTIONS = [
  { id: 'urban', label: 'Live in cities', question: 'Who lives in cities?', accent: '#e8a91c', metric: 'urban', yearly: true,
    note: 'Urban population, % of total — World Bank, WDI' },
  { id: 'employed', label: 'In the workforce', question: 'Who is in the workforce?', accent: '#d96c3f', metric: 'lfpr', yearly: true,
    note: 'Labour-force participation, % of population 15+ — World Bank, WDI' },
  { id: 'over65', label: 'Over 65', question: 'Who is over 65?', accent: '#c0392b', metric: 'over65', yearly: true,
    note: 'Population ages 65 and above, % of total — World Bank, WDI' },
  { id: 'degree', label: 'Has a degree', question: 'Who has a university degree?', accent: '#f5e6c8', metric: 'degree', yearly: false,
    note: 'Bachelor\u2019s degree or higher, % of population 25+ — World Bank, WDI (latest year)' },
  { id: 'online', label: 'Online', question: 'Who is online?', accent: '#f2b705', metric: 'online', yearly: true,
    note: 'Individuals using the internet, % of population — World Bank, WDI' },
  { id: 'own', label: 'Owns a home', question: 'Who owns their home?', accent: '#b4651f', metric: 'own', yearly: false,
    note: 'Home-ownership rate — national statistics, year as listed per country' },
];

export const COUNTRIES = [
  {
    code: 'ID', name: 'Indonesia', region: 'Southeast Asia', capital: 'Jakarta', currency: 'Rupiah (IDR)',
    blurb: 'The world\u2019s fourth most populous country — an archipelago of more than 17,000 islands.',
    pop: [183501098, 216077790, 246305322, 274814866, 283487931],
    gdp: 1396301788462, gdppc: 4925, life: 71.3, medianAge: 30.1, fertility: 2.12,
    urban: [30.59, 41.99, 49.85, 56.28, 58.75],
    over65: [4.04, 5.01, 5.88, 6.61, 7.29],
    online: [0, 0.93, 10.92, 53.73, 72.78],
    lfpr: [66.36, 67.76, 66.58, 67.4, 67.93],
    degree: { value: 9.33, year: 2023 }, own: { value: 84.0, year: 2019 },
  },
  {
    code: 'US', name: 'United States', region: 'North America', capital: 'Washington, D.C.', currency: 'US dollar (USD)',
    blurb: 'The world\u2019s largest economy — 340 million people across 50 states.',
    pop: [249623000, 282162411, 309378227, 331578104, 340003797],
    gdp: 29298013000000, gdppc: 86170, life: 78.9, medianAge: 38.3, fertility: 1.63,
    urban: [75.27, 79.07, 80.7, 80.0, 80.12],
    over65: [12.31, 12.19, 12.84, 16.07, 17.93],
    online: [0.79, 43.08, 71.69, 90.34, 94.69],
    lfpr: [65.29, 66.15, 63.73, 61.56, 61.96],
    degree: { value: 39.06, year: 2024 }, own: { value: 65.7, year: 2024 },
  },
  {
    code: 'CN', name: 'China', region: 'East Asia', capital: 'Beijing', currency: 'Yuan (CNY)',
    blurb: 'The world\u2019s second largest economy — and the country that urbanised fastest since 1990.',
    pop: [1135185000, 1262645000, 1337705000, 1411100000, 1408975000],
    gdp: 18729668435848, gdppc: 13293, life: 78.0, medianAge: 39.6, fertility: 1.01,
    urban: [26.2, 36.43, 49.23, 63.52, 65.89],
    over65: [5.35, 7.02, 8.66, 12.65, 14.67],
    online: [0, 1.78, 34.3, 70.05, 92.0],
    lfpr: [79.17, 74.19, 70.96, 65.72, 64.91],
    degree: { value: 7.68, year: 2020 }, own: { value: 96.0, year: 2022 },
  },
  {
    code: 'IN', name: 'India', region: 'South Asia', capital: 'New Delhi', currency: 'Rupee (INR)',
    blurb: 'The world\u2019s most populous country since 2023 — and its youngest big economy.',
    pop: [864972221, 1057922733, 1243481564, 1402617695, 1450935791],
    gdp: 3760813470501, gdppc: 2592, life: 72.2, medianAge: 28.4, fertility: 1.96,
    urban: [25.58, 27.65, 30.9, 34.13, 35.38],
    over65: [4.04, 4.41, 4.94, 6.42, 7.15],
    online: [0, 0.53, 7.5, 43.41, 64.94],
    lfpr: [57.94, 60.08, 54.77, 51.55, 55.64],
    degree: { value: 14.88, year: 2023 }, own: { value: 86.6, year: 2011 },
  },
  {
    code: 'JP', name: 'Japan', region: 'East Asia', capital: 'Tokyo', currency: 'Yen (JPY)',
    blurb: 'The world\u2019s oldest big population — nearly 3 in 10 people are over 65.',
    pop: [123478000, 126843000, 128070000, 126261000, 123975371],
    gdp: 4190008188359, gdppc: 33797, life: 84.0, medianAge: 49.4, fertility: 1.15,
    urban: [77.34, 78.61, 90.62, 91.78, 92.19],
    over65: [12.16, 17.44, 23.1, 28.92, 29.78],
    online: [0.02, 29.99, 78.21, 90.22, 85.54],
    lfpr: [63.39, 62.44, 59.58, 61.95, 63.3],
    degree: { value: 25.54, year: 2020 }, own: { value: 55.0, year: 2021 },
  },
  {
    code: 'DE', name: 'Germany', region: 'Western Europe', capital: 'Berlin', currency: 'Euro (EUR)',
    blurb: 'Europe\u2019s largest economy — and one of the few rich countries where most people rent.',
    pop: [79433029, 82211508, 81776930, 83160871, 83516593],
    gdp: 4685592577805, gdppc: 56104, life: 80.8, medianAge: 45.3, fertility: 1.36,
    urban: [80.01, 80.09, 80.31, 81.47, 82.02],
    over65: [14.87, 16.46, 20.57, 21.84, 23.2],
    online: [0.13, 30.22, 82.0, 89.81, 93.5],
    lfpr: [58.17, 57.99, 59.31, 60.48, 60.92],
    degree: { value: 30.53, year: 2023 }, own: { value: 47.6, year: 2023 },
  },
  {
    code: 'BR', name: 'Brazil', region: 'South America', capital: 'Bras\u00edlia', currency: 'Real (BRL)',
    blurb: 'South America\u2019s giant — 9 in 10 Brazilians now live in cities.',
    pop: [149143223, 174018282, 193701929, 208660842, 211998573],
    gdp: 2185821610689, gdppc: 10311, life: 76.0, medianAge: 34.4, fertility: 1.61,
    urban: [74.87, 81.15, 84.34, 86.91, 87.9],
    over65: [4.12, 5.15, 6.67, 9.6, 11.05],
    online: [0, 2.87, 40.65, 81.34, 84.46],
    lfpr: [64.68, 65.81, 66.15, 60.48, 63.34],
    degree: { value: 17.19, year: 2024 }, own: { value: 70.8, year: 2022 },
  },
  {
    code: 'NG', name: 'Nigeria', region: 'West Africa', capital: 'Abuja', currency: 'Naira (NGN)',
    blurb: 'Africa\u2019s most populous country — and its youngest: half the people are under 18.',
    pop: [97120925, 126382494, 166642886, 213996181, 232679478],
    gdp: 252261880140, gdppc: 1084, life: 54.6, medianAge: 17.9, fertility: 4.38,
    urban: [35.19, 43.28, 51.68, 59.77, 62.98],
    over65: [3.14, 3.04, 3.01, 2.98, 3.05],
    online: [0, 0.06, 11.5, 31.89, 41.21],
    lfpr: [81.79, 83.37, 81.28, 79.31, 82.57],
    degree: { value: 10.57, year: 2024 }, own: { value: 25.0, year: 2019 },
  },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}

export function questionById(id) {
  return QUESTIONS.find((q) => q.id === id) || QUESTIONS[0];
}

// Linear interpolation of a 5-anchor series at any year 1990-2024.
export function interp(series, year) {
  const y = Math.max(1990, Math.min(2024, year));
  for (let i = 0; i < YEARS.length - 1; i++) {
    if (y >= YEARS[i] && y <= YEARS[i + 1]) {
      const t = (y - YEARS[i]) / (YEARS[i + 1] - YEARS[i]);
      return series[i] + (series[i + 1] - series[i]) * t;
    }
  }
  return series[series.length - 1];
}

// Percent value (0-100) of a question for a country in a year.
export function valueAt(country, question, year) {
  if (question.id === 'degree') return country.degree.value;
  if (question.id === 'own') return country.own.value;
  return interp(country[question.metric], year);
}

// Population (people) of a country in a year.
export function popAt(country, year) {
  return Math.round(interp(country.pop, year));
}

// How many of the 100 figures are "in" for this question/year (rounded).
export function countOf100(country, question, year) {
  return Math.max(0, Math.min(100, Math.round(valueAt(country, question, year))));
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPop(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  return fmtInt(n);
}

export function fmtGdp(n) {
  if (n >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
  return '$' + (n / 1e9).toFixed(0) + 'B';
}

export function fmtMoney(n) {
  return '$' + fmtInt(n);
}
