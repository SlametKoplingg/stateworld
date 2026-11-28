// people.js — "The Country as 100 People".
// A whole nation compressed into exactly 100 small human figures. Every
// statistic is the same 100 people, recoloured and regrouped: the first N
// figures are "in" (accent colour), the rest are dim. When N changes, the
// figures flip in a staggered wave, so you can watch people migrate between
// clusters — rural shrinking, cities growing, the country ageing.
// A figure is pure CSS: a round head (::before) over a shoulder body (::after).

export function buildPeopleGrid(container, options = {}) {
  const size = options.size || 'large';
  container.classList.add('people-grid');
  if (size === 'mini') container.classList.add('mini');
  if (size === 'small') container.classList.add('small');
  container.innerHTML = '';
  const figs = [];
  for (let i = 0; i < 100; i++) {
    const f = document.createElement('button');
    f.type = 'button';
    f.className = 'person out';
    f.setAttribute('aria-label', 'person ' + (i + 1) + ' of 100');
    f.dataset.index = String(i);
    container.appendChild(f);
    figs.push(f);
  }
  return {
    // Recolour the grid for a new count. `accent` is the in-group colour.
    // `diff` is an optional Set of indices that differ from another country.
    update(count, accent, diff) {
      container.style.setProperty('--accent', accent);
      for (let i = 0; i < 100; i++) {
        const f = figs[i];
        const isIn = i < count;
        const wasIn = f.classList.contains('in');
        f.classList.toggle('in', isIn);
        f.classList.toggle('out', !isIn);
        // Staggered wave: figures nearest the boundary flip first.
        // (--d is read by the ::before/::after transitions in style.css.)
        const d = Math.min(320, Math.abs(i - count) * 7);
        f.style.setProperty('--d', d + 'ms');
        if (isIn !== wasIn) f.classList.add('flip');
        f.classList.toggle('diff', !!(diff && diff.has(i)));
      }
      // Clear the pop animation after it runs.
      window.setTimeout(() => {
        for (const f of figs) f.classList.remove('flip');
      }, 700);
    },
    // Which cluster (in/out) a figure belongs to, for click handling.
    clusterOf(index) {
      return index < 100 && figs[index].classList.contains('in') ? 'in' : 'out';
    },
    onClick(handler) {
      container.addEventListener('click', (ev) => {
        const f = ev.target.closest('.person');
        if (!f) return;
        handler(this.clusterOf(Number(f.dataset.index)), Number(f.dataset.index));
      });
    },
  };
}

// A compact read-only strip grid for the home hero: one per question.
export function buildMiniGrid(container, count, accent, label) {
  const grid = buildPeopleGrid(container, { size: 'mini' });
  grid.update(count, accent, null);
  for (const f of container.querySelectorAll('.person')) {
    f.style.setProperty('--d', '0ms');
    f.tabIndex = -1;
  }
  container.setAttribute('role', 'img');
  container.setAttribute('aria-label', label + ': ' + count + ' of 100 people');
  return grid;
}
