// ════════════════════════════════════════
//  js/charts.js
//  Bar chart aur Pie chart yahan hain
// ════════════════════════════════════════

// ── Monthly Bar Chart ──
function renderBarChart() {
  const wrap = document.getElementById('barChart');
  wrap.innerHTML = '';

  const { labels, values } = monthlyData;
  const maxVal = Math.max(...values);

  values.forEach((v, i) => {
    const heightPx = Math.round((v / maxVal) * 110);
    const color = v > 60 ? '#ff3d71' : v > 50 ? '#ffaa00' : '#00e5ff';

    const col = document.createElement('div');
    col.className = 'bar-col';
    col.innerHTML = `
      <div class="bar-val" style="color:${color};font-size:9px">${v}</div>
      <div class="bar-fill" style="height:${heightPx}px; background:${color}; opacity:0.8;"></div>
      <div class="bar-label">${labels[i]}</div>
    `;
    wrap.appendChild(col);
  });
}

// ── Crime Type Pie Chart ──
function renderPieChart() {
  const canvas = document.getElementById('pieChart');
  const ctx = canvas.getContext('2d');

  const types  = Object.keys(typeColors);
  const colors = Object.values(typeColors);
  const counts = types.map(t => crimeData.filter(c => c.type === t).length);
  const total  = counts.reduce((a, b) => a + b, 0);

  ctx.clearRect(0, 0, 100, 100);

  // Draw slices
  let startAngle = -Math.PI / 2;
  counts.forEach((count, i) => {
    const slice = (count / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(50, 50);
    ctx.arc(50, 50, 44, startAngle, startAngle + slice);
    ctx.fillStyle = colors[i];
    ctx.fill();
    startAngle += slice;
  });

  // Donut hole (center blank)
  ctx.beginPath();
  ctx.arc(50, 50, 28, 0, 2 * Math.PI);
  ctx.fillStyle = '#0b1220';
  ctx.fill();

  // Legend render
  const legend = document.getElementById('pieLegend');
  legend.innerHTML = '';
  types.forEach((type, i) => {
    const pct = Math.round((counts[i] / total) * 100);
    const item = document.createElement('div');
    item.className = 'legend-item';
    item.innerHTML = `
      <div class="legend-dot" style="background:${colors[i]}"></div>
      <div>
        <div class="legend-name">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
        <div class="legend-pct">${pct}% · ${counts[i]}</div>
      </div>
    `;
    legend.appendChild(item);
  });
}
