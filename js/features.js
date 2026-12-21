// ════════════════════════════════════════
//  js/features.js
//  Search, Date Filter, Export, Alert, Mode Toggle
// ════════════════════════════════════════

// ── Dark / Light Mode Toggle ──
let isLightMode = false;

function toggleMode() {
  isLightMode = !isLightMode;
  document.body.classList.toggle('light-mode', isLightMode);
  document.getElementById('modeToggle').textContent = isLightMode ? '🌙' : '☀️';
}

// ── Search by Zone or Crime Type ──
let searchQuery = '';

function handleSearch(val) {
  searchQuery = val.toLowerCase().trim();
  applyFilters();

  // Agar zone match hua to map zoom karo
  if (searchQuery.length > 2) {
    const match = crimeData.find(c =>
      c.zone.toLowerCase().includes(searchQuery) ||
      c.type.toLowerCase().includes(searchQuery)
    );
    if (match) map.setView([match.lat, match.lng], 14);
  }
}

// ── Date Filter ──
function getDateFiltered(data) {
  const from = document.getElementById('dateFrom').value;
  const to   = document.getElementById('dateTo').value;

  if (!from && !to) return data;

  return data.filter(c => {
    const d = c.date;
    const afterFrom = !from || d >= from;
    const beforeTo  = !to   || d <= to;
    return afterFrom && beforeTo;
  });
}

// ── Area Safety Alert System ──
function checkAreaSafety() {
  const input  = document.getElementById('alertZone').value.toLowerCase().trim();
  const result = document.getElementById('alertResult');

  if (!input) {
    result.style.display = 'block';
    result.className = 'alert-result alert-unknown';
    result.innerHTML = '⚠️ Pehle area ka naam daalo!';
    return;
  }

  // Count crimes in this zone
  const matching = crimeData.filter(c => c.zone.toLowerCase().includes(input));

  result.style.display = 'block';

  if (matching.length === 0) {
    result.className = 'alert-result alert-unknown';
    result.innerHTML = `❓ "${input}" ka data nahi mila<br><small>Zones: Bhotia Parao, Mukhani, etc.</small>`;
    return;
  }

  const avgSeverity = matching.reduce((a, c) => a + c.severity, 0) / matching.length;
  const zone = matching[0].zone;

  if (avgSeverity >= 7 || matching.length >= 4) {
    result.className = 'alert-result alert-danger';
    result.innerHTML = `🔴 HIGH RISK ZONE<br><b>${zone}</b><br>${matching.length} incidents · Avg severity ${avgSeverity.toFixed(1)}/10<br><small>Raat ko akele mat jaao!</small>`;
    map.setView([matching[0].lat, matching[0].lng], 14);
  } else if (avgSeverity >= 5 || matching.length >= 2) {
    result.className = 'alert-result alert-warn';
    result.innerHTML = `🟡 MODERATE RISK<br><b>${zone}</b><br>${matching.length} incidents · Avg severity ${avgSeverity.toFixed(1)}/10<br><small>Sawdhani barteen.</small>`;
    map.setView([matching[0].lat, matching[0].lng], 14);
  } else {
    result.className = 'alert-result alert-safe';
    result.innerHTML = `🟢 RELATIVELY SAFE<br><b>${zone}</b><br>${matching.length} incidents · Avg severity ${avgSeverity.toFixed(1)}/10<br><small>Phir bhi sawdhani zaruri hai.</small>`;
    map.setView([matching[0].lat, matching[0].lng], 14);
  }
}

// ── Export CSV ──
function exportCSV() {
  const headers = ['ID', 'Zone', 'Type', 'Time', 'Date', 'Severity', 'Description', 'Latitude', 'Longitude'];
  const rows = crimeData.map(c => [
    c.id, c.zone, c.type, c.time, c.date, c.severity, `"${c.desc}"`, c.lat, c.lng
  ]);

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href     = url;
  a.download = 'safecity_haldwani_crime_data.csv';
  a.click();
  URL.revokeObjectURL(url);
}

// ── Export JSON ──
function exportJSON() {
  const json = JSON.stringify(crimeData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href     = url;
  a.download = 'safecity_haldwani_crime_data.json';
  a.click();
  URL.revokeObjectURL(url);
}
