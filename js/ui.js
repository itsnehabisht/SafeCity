// ════════════════════════════════════════
//  js/ui.js
//  Zones, Incidents, Safety Meter, Stats
// ════════════════════════════════════════

// ── Top Hotspot Zones List ──
function renderZones() {
  const zoneCounts = {};
  crimeData.forEach(c => {
    zoneCounts[c.zone] = (zoneCounts[c.zone] || 0) + 1;
  });

  // Sort by crime count (highest first)
  const sorted = Object.entries(zoneCounts).sort((a, b) => b[1] - a[1]);
  const maxCount = sorted[0][1];

  const list = document.getElementById('zoneList');
  list.innerHTML = '';

  sorted.forEach(([name, count]) => {
    const risk = zoneRisk[name] || 'low';
    const pct  = Math.round((count / maxCount) * 100);

    const div = document.createElement('div');
    div.className = 'zone-item';
    div.innerHTML = `
      <div style="flex:1">
        <div class="zone-name">${name}</div>
        <div class="zone-bar bar-${risk}" style="width:${pct}%"></div>
      </div>
      <div class="zone-count risk-${risk}">${count}</div>
    `;
    div.onclick = () => focusZone(name);
    list.appendChild(div);
  });
}

// ── Recent Incidents List ──
function renderIncidents() {
  const list = document.getElementById('incidentList');
  list.innerHTML = '';

  // Latest 6 incidents dikhao
  const recent = [...crimeData].sort((a, b) => b.id - a.id).slice(0, 6);
  const timeAgo = ['2m ago', '8m ago', '15m ago', '32m ago', '1h ago', '2h ago'];

  recent.forEach((c, i) => {
    const color = typeColors[c.type] || '#fff';

    const div = document.createElement('div');
    div.className = 'incident-item';
    div.style.borderLeftColor = color;
    div.innerHTML = `
      <div class="inc-top">
        <div class="inc-type" style="color:${color}">${c.type}</div>
        <div class="inc-time">${timeAgo[i]}</div>
      </div>
      <div class="inc-loc">📍 ${c.zone} · ${c.time}</div>
    `;
    div.onclick = () => focusIncident(c.lat, c.lng);
    list.appendChild(div);
  });
}

// ── Header Stats Update ──
function updateStats(filteredData) {
  const total    = filteredData.length;
  const highRisk = filteredData.filter(c => c.severity >= 7).length;
  document.getElementById('totalCrimes').textContent = total;
  document.getElementById('highZones').textContent   = highRisk;
}

// ── Safety Score Meter ──
function renderSafetyMeter(score) {
  // score = 0 to 100
  const circumference = 2 * Math.PI * 40; // r=40
  const filled = (score / 100) * circumference;

  const fill  = document.getElementById('meterFill');
  const val   = document.getElementById('meterVal');
  const sub   = document.querySelector('.meter-sublabel');

  fill.setAttribute('stroke-dasharray', `${filled} ${circumference}`);
  val.textContent = score;

  if (score >= 70) {
    fill.setAttribute('stroke', '#39ff14');
    val.style.color = '#39ff14';
    sub.style.color = '#39ff14';
    sub.textContent = 'SAFE';
  } else if (score >= 40) {
    fill.setAttribute('stroke', '#ffaa00');
    val.style.color = '#ffaa00';
    sub.style.color = '#ffaa00';
    sub.textContent = 'MODERATE';
  } else {
    fill.setAttribute('stroke', '#ff3d71');
    val.style.color = '#ff3d71';
    sub.style.color = '#ff3d71';
    sub.textContent = 'DANGER';
  }
}

// ── Live counter simulate karo (har 30 sec mein +1) ──
function startLiveCounter() {
  setInterval(() => {
    const el = document.getElementById('todayCount');
    el.textContent = parseInt(el.textContent) + 1;
  }, 30000);
}
