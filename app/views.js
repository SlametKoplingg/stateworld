// views.js — the five pages of stateworld. Each view renders into #app and
// wires its own controls. State lives in main.js and is passed in.

import { COUNTRIES, QUESTIONS, YEARS, countryByCode, questionById, valueAt, countOf100, popAt, interp, fmtInt, fmtPop, fmtGdp, fmtMoney } from './data.js';
import { buildPeopleGrid, buildMiniGrid } from './people.js';
import { lineChart, hbars } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function countryCard(c) {
  const pop = fmtPop(interp(c.pop, 2024));
  return `<a class="country-card" href="#/country/${c.code}">
    <span class="cc-code">${c.code}</span>
    <span class="cc-name">${esc(c.name)}</span>
    <span class="cc-region">${esc(c.region)}</span>
    <span class="cc-stats"><b>${pop}</b> people &middot; <b>$${fmtInt(c.gdppc)}</b> GDP per person &middot; <b>${c.life}</b> yrs life</span>
    <span class="cc-link">See as 100 people &rarr;</span>
  </a>`;
}

function miniStrip(country, year, onPick) {
  return `<div class="mini-strip">` + QUESTIONS.map((q) => {
    const n = countOf100(country, q, year);
    return `<button type="button" class="mini-card" data-question="${q.id}">
      <span class="mini-grid" data-mini="${q.id}"></span>
      <span class="mini-count"><b style="color:${q.accent}">${n}</b> of 100</span>
      <span class="mini-label">${esc(q.label.toLowerCase())}</span>
    </button>`;
  }).join('') + `</div>`;
}

function mountMinis(root, country, year, onPick) {
  root.querySelectorAll('[data-mini]').forEach((slot) => {
    const q = questionById(slot.dataset.mini);
    buildMiniGrid(slot, countOf100(country, q, year), q.accent, q.label + ' in ' + country.name);
  });
  if (onPick) {
    root.querySelectorAll('.mini-card').forEach((card) => {
      card.addEventListener('click', () => onPick(card.dataset.question));
    });
  }
}

function tabsHtml(activeId) {
  return `<div class="tabs" role="tablist">` + QUESTIONS.map((q) =>
    `<button type="button" role="tab" class="tab${q.id === activeId ? ' active' : ''}" data-q="${q.id}" aria-selected="${q.id === activeId}">${esc(q.label)}</button>`
  ).join('') + `</div>`;
}

function sliderHtml(year) {
  return `<div class="slider-row">
    <label for="year-slider">Year</label>
    <input id="year-slider" type="range" min="1990" max="2024" step="1" value="${year}" aria-label="Year">
    <output id="year-out" for="year-slider">${year}</output>
  </div>`;
}

export function renderHome(app, state, go) {
  const idn = countryByCode('ID');
  const q = questionById('urban');
  const n = countOf100(idn, q, 2024);
  const top5 = [...COUNTRIES].sort((a, b) => interp(b.pop, 2024) - interp(a.pop, 2024)).slice(0, 5);
  app.innerHTML = `
  <section class="hero">
    <p class="kicker">National statistics &middot; one hundred people at a time</p>
    <h1>Every country<br>is <span class="gold">100 people.</span></h1>
    <p class="lede">Pick a country. Pick a question. The same one hundred figures answer it —
    drag the years and watch a nation move, age and urbanise in front of you.</p>
    <p class="hero-sentence">In Indonesia in 2024, <b>${n} of 100 people</b> live in cities.</p>
    ${miniStrip(idn, 2024)}
    <p class="hero-note">Indonesia, 2024 — six questions, same 100 people. Tap a card to open it.</p>
    <div class="hero-cta"><a class="btn" href="#/country/ID">Open Indonesia as 100 people</a>
    <a class="btn ghost" href="#/compare">Compare two countries</a></div>
  </section>
  <section class="section">
    <h2>Pick a country</h2>
    <p class="section-sub">Eight countries, real figures, every number sourced and dated.</p>
    <div class="country-grid">${COUNTRIES.map(countryCard).join('')}</div>
  </section>
  <section class="section how">
    <h2>How the 100 people work</h2>
    <div class="how-grid">
      <div class="how-step"><span class="how-num">1</span><h3>Pick a country</h3><p>Indonesia, the United States, China, India, Japan, Germany, Brazil or Nigeria.</p></div>
      <div class="how-step"><span class="how-num">2</span><h3>Pick a question</h3><p>Who lives in cities? Who works? Who is over 65? Who has a degree? Who is online? Who owns a home?</p></div>
      <div class="how-step"><span class="how-num">3</span><h3>Drag the years</h3><p>Slide from 1990 to 2024. The figures migrate — cities grow, the country ages, the internet arrives.</p></div>
    </div>
  </section>
  <section class="section">
    <h2>Biggest countries, 2024</h2>
    ${hbars(top5.map((c) => ({ label: c.name, value: interp(c.pop, 2024), display: fmtPop(interp(c.pop, 2024)) + ' people' })), interp(top5[0].pop, 2024))}
    <p class="more-link"><a href="#/rankings">See the full rankings &rarr;</a></p>
  </section>`;
  mountMinis(app, idn, 2024, (qid) => { state.question = qid; state.country = 'ID'; go('#/country/ID'); });
}

function bigSentence(country, question, year) {
  const n = countOf100(country, question, year);
  const pct = valueAt(country, question, year);
  const verb = { urban: 'live in cities', employed: 'are in the workforce', over65: 'are over 65', degree: 'have a university degree', online: 'are online', own: 'own their home' }[question.id];
  const yr = question.yearly ? ` in ${year}` : ` (${question.id === 'degree' ? country.degree.year : country.own.year}, latest)`;
  return { n, pct, text: `In ${country.name}${yr}, <b>${n} of 100 people</b> ${verb}.` };
}

function detailText(country, question, year, cluster) {
  const pct = valueAt(country, question, year);
  const pop = popAt(country, year);
  const people = Math.round((pct / 100) * pop);
  const other = Math.round(((100 - pct) / 100) * pop);
  const yr = question.yearly ? year : (question.id === 'degree' ? country.degree.year : country.own.year);
  if (cluster === 'in') {
    return `<b>${countOf100(country, question, year)} of 100</b> — about <b>${fmtPop(people)} people</b> (${pct.toFixed(1)}% of ${fmtPop(pop)} in ${yr}). ${question.note}.`;
  }
  return `<b>${100 - countOf100(country, question, year)} of 100</b> — about <b>${fmtPop(other)} people</b> (${(100 - pct).toFixed(1)}% of ${fmtPop(pop)} in ${yr}). ${question.note}.`;
}

export function renderCountry(app, state, go) {
  const c = countryByCode(state.country);
  const q = questionById(state.question);
  const year = state.year;
  const s = bigSentence(c, q, year);
  const popNow = interp(c.pop, 2024);
  app.innerHTML = `
  <section class="page-head">
    <p class="crumb"><a href="#/">Countries</a> / ${esc(c.name)}</p>
    <h1>${esc(c.name)} <span class="code-chip">${c.code}</span></h1>
    <p class="lede">${esc(c.blurb)}</p>
    <p class="meta-line">${esc(c.region)} &middot; Capital ${esc(c.capital)} &middot; ${esc(c.currency)}</p>
  </section>
  <section class="section weapon">
    <p class="kicker">The country as 100 people</p>
    <p class="big-sentence" id="big-sentence">${s.text}</p>
    ${tabsHtml(q.id)}
    ${sliderHtml(year)}
    <p class="slider-note" id="slider-note">${q.yearly ? 'Drag the years — the figures migrate as the country changes.' : 'This question shows the latest available figure; it does not move with the slider.'}</p>
    <div class="grid-wrap">
      <div id="big-grid"></div>
      <div class="legend">
        <p><span class="dot" id="legend-dot"></span><span id="legend-in">${s.n} in &middot; ${q.label.toLowerCase()}</span></p>
        <p><span class="dot dim"></span><span id="legend-out">${100 - s.n} everyone else</span></p>
        <p class="legend-hint">Tap any figure to see what its group means in real people.</p>
      </div>
    </div>
    <p class="detail" id="detail">${detailText(c, q, year, 'in')}</p>
  </section>
  <section class="section">
    <h2>${esc(c.name)} in numbers</h2>
    <div class="stat-grid">
      <div class="stat"><span class="stat-num">${fmtPop(popNow)}</span><span class="stat-label">People, 2024</span><span class="stat-src">World Bank, 2024</span></div>
      <div class="stat"><span class="stat-num">${fmtGdp(c.gdp)}</span><span class="stat-label">GDP, 2024</span><span class="stat-src">World Bank, 2024</span></div>
      <div class="stat"><span class="stat-num">${fmtMoney(c.gdppc)}</span><span class="stat-label">GDP per person, 2024</span><span class="stat-src">World Bank, 2024</span></div>
      <div class="stat"><span class="stat-num">${c.life} yrs</span><span class="stat-label">Life expectancy, 2024</span><span class="stat-src">World Bank, 2024</span></div>
      <div class="stat"><span class="stat-num">${c.medianAge} yrs</span><span class="stat-label">Median age, 2024</span><span class="stat-src">UN World Population Prospects 2024</span></div>
      <div class="stat"><span class="stat-num">${c.fertility}</span><span class="stat-label">Children per woman, 2024</span><span class="stat-src">World Bank, 2024</span></div>
    </div>
  </section>
  <section class="section">
    <h2>Population, 1990&ndash;2024</h2>
    ${lineChart({ years: YEARS, values: c.pop, label: 'Population of ' + c.name + ' 1990 to 2024', format: (v) => fmtPop(v) })}
    <p class="chart-note">${esc(c.name)} grew from ${fmtPop(c.pop[0])} people in 1990 to ${fmtPop(c.pop[4])} in 2024.</p>
  </section>
  <section class="section">
    <h2>All six questions at a glance</h2>
    <p class="section-sub">The same 100 people, ${year} — tap any card to ask that question.</p>
    ${miniStrip(c, year)}
  </section>
  <p class="more-link"><a href="#/compare">Compare ${esc(c.name)} with another country &rarr;</a></p>`;

  const grid = buildPeopleGrid(app.querySelector('#big-grid'), { size: 'large' });
  const dot = app.querySelector('#legend-dot');
  const refresh = () => {
    const qq = questionById(state.question);
    const ss = bigSentence(c, qq, state.year);
    app.querySelector('#big-sentence').innerHTML = ss.text;
    dot.style.background = qq.accent;
    app.querySelector('#legend-in').textContent = `${ss.n} in · ${qq.label.toLowerCase()}`;
    app.querySelector('#legend-out').textContent = `${100 - ss.n} everyone else`;
    app.querySelector('#slider-note').textContent = qq.yearly
      ? 'Drag the years — the figures migrate as the country changes.'
      : 'This question shows the latest available figure; it does not move with the slider.';
    app.querySelector('#detail').innerHTML = detailText(c, qq, state.year, 'in');
    grid.update(ss.n, qq.accent, null);
  };
  grid.update(s.n, q.accent, null);
  dot.style.background = q.accent;
  grid.onClick((cluster) => {
    app.querySelector('#detail').innerHTML = detailText(c, questionById(state.question), state.year, cluster);
  });
  app.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.question = tab.dataset.q;
      app.querySelectorAll('.tab').forEach((t) => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      refresh();
    });
  });
  const slider = app.querySelector('#year-slider');
  slider.addEventListener('input', () => {
    state.year = Number(slider.value);
    app.querySelector('#year-out').textContent = String(state.year);
    refresh();
  });
  mountMinis(app, c, year, (qid) => { state.question = qid; refresh(); window.scrollTo({ top: 0 }); });
}

function compareGrids(app, state) {
  const a = countryByCode(state.a), b = countryByCode(state.b);
  const q = questionById(state.question);
  const na = countOf100(a, q, state.year), nb = countOf100(b, q, state.year);
  const diff = new Set();
  for (let i = 0; i < 100; i++) if ((i < na) !== (i < nb)) diff.add(i);
  return { a, b, q, na, nb, diff };
}

export function renderCompare(app, state, go) {
  const { a, b, q, na, nb, diff } = compareGrids(app, state);
  const opts = (sel) => COUNTRIES.map((c) => `<option value="${c.code}"${c.code === sel ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
  const rows = [
    ['People, 2024', fmtPop(interp(a.pop, 2024)), fmtPop(interp(b.pop, 2024)), interp(a.pop, 2024), interp(b.pop, 2024)],
    ['GDP, 2024', fmtGdp(a.gdp), fmtGdp(b.gdp), a.gdp, b.gdp],
    ['GDP per person', fmtMoney(a.gdppc), fmtMoney(b.gdppc), a.gdppc, b.gdppc],
    ['Life expectancy', a.life + ' yrs', b.life + ' yrs', a.life, b.life],
    ['Live in cities', interp(a.urban, 2024).toFixed(1) + '%', interp(b.urban, 2024).toFixed(1) + '%', interp(a.urban, 2024), interp(b.urban, 2024)],
    ['Over 65', interp(a.over65, 2024).toFixed(1) + '%', interp(b.over65, 2024).toFixed(1) + '%', interp(a.over65, 2024), interp(b.over65, 2024)],
    ['University degree', a.degree.value + '% (' + a.degree.year + ')', b.degree.value + '% (' + b.degree.year + ')', a.degree.value, b.degree.value],
    ['Online', interp(a.online, 2024).toFixed(1) + '%', interp(b.online, 2024).toFixed(1) + '%', interp(a.online, 2024), interp(b.online, 2024)],
    ['Own a home', a.own.value + '% (' + a.own.year + ')', b.own.value + '% (' + b.own.year + ')', a.own.value, b.own.value],
  ];
  app.innerHTML = `
  <section class="page-head">
    <p class="crumb"><a href="#/">Home</a> / Compare</p>
    <h1>Two countries,<br>100 people <span class="gold">each.</span></h1>
    <p class="lede">The same question, asked of two nations side by side. Turn on the diff overlay to see exactly which figures change.</p>
  </section>
  <section class="section">
    <div class="compare-pickers">
      <label>Country A <select id="pick-a">${opts(state.a)}</select></label>
      <button type="button" id="swap" class="btn ghost" aria-label="Swap countries">&#8646; Swap</button>
      <label>Country B <select id="pick-b">${opts(state.b)}</select></label>
    </div>
    ${tabsHtml(q.id)}
    ${sliderHtml(state.year)}
    <label class="diff-toggle"><input type="checkbox" id="diff-check" checked> Highlight the figures that differ</label>
    <p class="big-sentence" id="diff-sentence">${diff.size} of 100 people differ between ${esc(a.name)} and ${esc(b.name)} on “${esc(q.label.toLowerCase())}”.</p>
    <div class="compare-grids">
      <div class="compare-col"><h3>${esc(a.name)}</h3><p class="compare-count"><b>${na}</b> of 100 ${q.label.toLowerCase()}</p><div id="grid-a"></div></div>
      <div class="compare-col"><h3>${esc(b.name)}</h3><p class="compare-count"><b>${nb}</b> of 100 ${q.label.toLowerCase()}</p><div id="grid-b"></div></div>
    </div>
    <p class="detail">${q.note}.</p>
  </section>
  <section class="section">
    <h2>Side by side, 2024</h2>
    <table class="cmp-table">
      <thead><tr><th></th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="${r[3] >= r[4] ? 'winner' : ''}">${r[1]}</td><td class="${r[4] > r[3] ? 'winner' : ''}">${r[2]}</td></tr>`).join('')}</tbody>
    </table>
    <p class="chart-note">Bold marks the larger value. Sources: World Bank WDI 2024; median age UN WPP 2024; home ownership national statistics.</p>
  </section>`;
  const ga = buildPeopleGrid(app.querySelector('#grid-a'), { size: 'small' });
  const gb = buildPeopleGrid(app.querySelector('#grid-b'), { size: 'small' });
  let showDiff = true;
  const paint = () => {
    const cur = compareGrids(app, state);
    ga.update(cur.na, cur.q.accent, showDiff ? cur.diff : null);
    gb.update(cur.nb, cur.q.accent, showDiff ? cur.diff : null);
    app.querySelector('#diff-sentence').textContent = `${cur.diff.size} of 100 people differ between ${cur.a.name} and ${cur.b.name} on “${cur.q.label.toLowerCase()}”.`;
  };
  paint();
  const rerender = () => go('#/compare');
  app.querySelector('#pick-a').addEventListener('change', (e) => { state.a = e.target.value; if (state.a === state.b) state.b = state.a === 'ID' ? 'US' : 'ID'; rerender(); });
  app.querySelector('#pick-b').addEventListener('change', (e) => { state.b = e.target.value; if (state.b === state.a) state.a = state.b === 'ID' ? 'US' : 'ID'; rerender(); });
  app.querySelector('#swap').addEventListener('click', () => { const t = state.a; state.a = state.b; state.b = t; rerender(); });
  app.querySelector('#diff-check').addEventListener('change', (e) => { showDiff = e.target.checked; paint(); });
  app.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => { state.question = tab.dataset.q; rerender(); });
  });
  app.querySelector('#year-slider').addEventListener('input', (e) => {
    state.year = Number(e.target.value);
    app.querySelector('#year-out').textContent = String(state.year);
    paint();
  });
}

const RANK_METRICS = [
  { id: 'pop', label: 'Population', get: (c) => interp(c.pop, 2024), fmt: (v) => fmtPop(v) + ' people' },
  { id: 'gdp', label: 'GDP', get: (c) => c.gdp, fmt: (v) => fmtGdp(v) },
  { id: 'gdppc', label: 'GDP per person', get: (c) => c.gdppc, fmt: (v) => fmtMoney(v) },
  { id: 'life', label: 'Life expectancy', get: (c) => c.life, fmt: (v) => v.toFixed(1) + ' years' },
  { id: 'urban', label: 'Live in cities', get: (c) => interp(c.urban, 2024), fmt: (v) => v.toFixed(1) + '%' },
  { id: 'over65', label: 'Over 65', get: (c) => interp(c.over65, 2024), fmt: (v) => v.toFixed(1) + '%' },
  { id: 'degree', label: 'University degree', get: (c) => c.degree.value, fmt: (v) => v.toFixed(1) + '%' },
  { id: 'online', label: 'Online', get: (c) => interp(c.online, 2024), fmt: (v) => v.toFixed(1) + '%' },
];

export function renderRankings(app, state, go) {
  const m = RANK_METRICS.find((x) => x.id === state.rankMetric) || RANK_METRICS[0];
  const rows = [...COUNTRIES].sort((a, b) => (m.get(b) - m.get(a)) * state.rankDir);
  const max = Math.max(...COUNTRIES.map((c) => m.get(c)));
  app.innerHTML = `
  <section class="page-head">
    <p class="crumb"><a href="#/">Home</a> / Rankings</p>
    <h1>Rankings, <span class="gold">2024.</span></h1>
    <p class="lede">Eight countries, ranked by the indicator you choose. Tap a country to see it as 100 people.</p>
  </section>
  <section class="section">
    <div class="tabs" role="tablist">${RANK_METRICS.map((x) =>
      `<button type="button" role="tab" class="tab${x.id === m.id ? ' active' : ''}" data-m="${x.id}">${x.label}</button>`).join('')}</div>
    <table class="rank-table">
      <thead><tr><th>#</th><th>Country</th><th><button type="button" id="sort-dir" class="sort-btn">${esc(m.label)} ${state.rankDir === 1 ? '&#8593;' : '&#8595;'}</button></th><th></th></tr></thead>
      <tbody>${rows.map((c, i) => {
        const v = m.get(c);
        return `<tr><td class="rank-num">${i + 1}</td>
        <td><a href="#/country/${c.code}">${esc(c.name)}</a></td>
        <td class="rank-val">${m.fmt(v)}</td>
        <td class="rank-bar"><span style="width:${(v / max * 100).toFixed(1)}%"></span></td></tr>`;
      }).join('')}</tbody>
    </table>
    <p class="chart-note">Figures for 2024 (degree and home ownership: latest available year). Sources: World Bank WDI; UN WPP 2024; national statistics.</p>
  </section>`;
  app.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => { state.rankMetric = tab.dataset.m; go('#/rankings'); });
  });
  app.querySelector('#sort-dir').addEventListener('click', () => { state.rankDir = -state.rankDir; go('#/rankings'); });
}

export function renderAbout(app, state, go) {
  const idn = countryByCode('ID');
  app.innerHTML = `
  <section class="page-head">
    <p class="crumb"><a href="#/">Home</a> / About the data</p>
    <h1>How stateworld<br>counts <span class="gold">a country.</span></h1>
  </section>
  <section class="section">
    <h2>The 100-people idea</h2>
    <p class="body-text">Percentages are hard to feel. “58.8% urban” means little until you see it: 59 figures
    lit up out of 100, standing for 166 million real people. Every statistic on stateworld is the same
    100 figures, recoloured — so a country stops being a spreadsheet and becomes a crowd you can look at.</p>
    <div class="about-demo">
      <div id="demo-grid"></div>
      <p class="body-text">Indonesia, 2024 — 59 of 100 people live in cities. Drag the years on a country page and the lit figures migrate: cities grow, the crowd ages, the internet arrives.</p>
    </div>
  </section>
  <section class="section">
    <h2>Where the numbers come from</h2>
    <ul class="source-list">
      <li><b>World Bank, World Development Indicators</b> — population, GDP, GDP per person, life expectancy, urban share, age 65+, labour-force participation, tertiary attainment, internet use. Accessed 28 November 2026; figures are for 2024 unless a series ends earlier.</li>
      <li><b>United Nations, World Population Prospects 2024</b> — median age, 2024.</li>
      <li><b>National home-ownership statistics</b> (compiled via Wikipedia / HOFINET) — the own/rent split, latest year per country as listed on each figure.</li>
    </ul>
    <h2>How years in between are drawn</h2>
    <p class="body-text">The year slider moves between five anchor years — 1990, 2000, 2010, 2020, 2024 — and values between anchors are straight-line interpolations. Degree and home-ownership figures have no yearly series, so they always show the latest available year, labelled as such.</p>
    <h2>Rounding</h2>
    <p class="body-text">The grid rounds to whole people: 58.8% becomes 59 of 100. The exact percentage is always shown beside the grid, with the absolute number of people it stands for.</p>
    <h2>Countries covered</h2>
    <p class="body-text">Indonesia, the United States, China, India, Japan, Germany, Brazil and Nigeria — eight countries holding about half of humanity, chosen to span every stage of the demographic transition.</p>
  </section>`;
  const demo = buildPeopleGrid(app.querySelector('#demo-grid'), { size: 'small' });
  demo.update(59, '#e8a91c', null);
}
