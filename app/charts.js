// charts.js — small hand-rolled charts (no library): an SVG line chart for
// a series over time, and horizontal bars for comparing countries.

// Line chart: years[] and values[] of equal length. Returns SVG markup.
export function lineChart({ years, values, label, accent = '#e8a91c', format }) {
  const W = 640, H = 220, PL = 46, PR = 14, PT = 16, PB = 30;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => PL + (i * (W - PL - PR)) / (years.length - 1);
  const y = (v) => PT + (1 - (v - min) / span) * (H - PT - PB);
  const pts = values.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
  const area = `${PL},${H - PB} ${pts} ${x(values.length - 1).toFixed(1)},${H - PB}`;
  const dots = values.map((v, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.5" fill="${accent}" stroke="#161006" stroke-width="2"/>`).join('');
  const xlabels = years.map((yr, i) =>
    `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="chart-axis">${yr}</text>`).join('');
  const ylabels = [min, min + span / 2, max].map((v) =>
    `<text x="${PL - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" class="chart-axis">${format(v)}</text>`).join('');
  const gridlines = [min, min + span / 2, max].map((v) =>
    `<line x1="${PL}" y1="${y(v).toFixed(1)}" x2="${W - PR}" y2="${y(v).toFixed(1)}" class="chart-grid"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" class="chart-svg">
    ${gridlines}
    <polygon points="${area}" fill="${accent}" fill-opacity="0.14"/>
    <polyline points="${pts}" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${ylabels}${xlabels}
  </svg>`;
}

// Horizontal bars: items [{label, value, display, accent}]. Max sets the scale.
export function hbars(items, max) {
  return `<div class="bars">` + items.map((it) => {
    const pct = Math.max(1.5, (it.value / max) * 100);
    return `<div class="bar-row">
      <span class="bar-label">${it.label}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${it.accent || '#e8a91c'}"></span></span>
      <span class="bar-value">${it.display}</span>
    </div>`;
  }).join('') + `</div>`;
}
