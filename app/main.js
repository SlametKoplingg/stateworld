// main.js — router and shared state for stateworld.
// Hash routes: #/ (home), #/country/ID, #/compare, #/rankings, #/about.

import { renderHome, renderCountry, renderCompare, renderRankings, renderAbout } from './views.js';

export const state = {
  country: 'ID',
  question: 'urban',
  year: 2024,
  a: 'ID',
  b: 'US',
  rankMetric: 'pop',
  rankDir: -1,
};

const app = document.getElementById('app');

function go(hash) {
  if (location.hash === hash) {
    route();
  } else {
    location.hash = hash;
  }
}

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  const page = parts[0] || '';
  document.querySelectorAll('.nav-link').forEach((a) => {
    const target = a.getAttribute('href');
    a.classList.toggle('active', target === '#/' + page || (page === '' && target === '#/'));
  });
  if (page === 'country' && parts[1]) {
    state.country = parts[1].toUpperCase();
    renderCountry(app, state, go);
  } else if (page === 'compare') {
    renderCompare(app, state, go);
  } else if (page === 'rankings') {
    renderRankings(app, state, go);
  } else if (page === 'about') {
    renderAbout(app, state, go);
  } else {
    renderHome(app, state, go);
  }
  window.scrollTo({ top: 0 });
}

window.addEventListener('hashchange', route);
route();
