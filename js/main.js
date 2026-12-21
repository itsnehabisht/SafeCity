// ════════════════════════════════════════
//  js/main.js
//  App ka entry point — sab yahan start hota hai
// ════════════════════════════════════════

// Current filter state
let currentFilter = 'all';
let currentTime   = 'all';

// ── Filtered data nikalo (saare filters apply karo) ──
function getFilteredData() {
  let data = crimeData.filter(c => {
    const typeMatch = currentFilter === 'all' || c.type === currentFilter;
    const timeMatch = currentTime   === 'all' || c.time === currentTime;
    const searchMatch = !searchQuery || 
      c.zone.toLowerCase().includes(searchQuery) || 
      c.type.toLowerCase().includes(searchQuery) ||
      c.desc.toLowerCase().includes(searchQuery);
    return typeMatch && timeMatch && searchMatch;
  });

  // Date filter bhi apply karo
  data = getDateFiltered(data);
  return data;
}

// ── Crime type filter button click ──
function filterCrime(type, btn) {
  // Sare buttons se active class hatao
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  currentFilter = type;
  applyFilters();
}

// ── Time filter button click ──
function timeFilter(time, btn) {
  document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  currentTime = time;
  applyFilters();
}

// ── Filters apply karo aur sab re-render karo ──
function applyFilters() {
  const filtered = getFilteredData();
  renderMap(filtered);
  updateStats(filtered);
}

// ════════════════════════════════════════
//  APP START — Sab initialize karo
// ════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // 1. Map init
  initMap();

  // 2. Map render (poora data)
  renderMap(crimeData);

  // 3. Left panel
  renderZones();

  // 4. Right panel charts
  renderBarChart();
  renderPieChart();
  renderIncidents();

  // 5. Stats
  updateStats(crimeData);

  // 6. Safety meter (60 = moderate city score)
  renderSafetyMeter(60);

  // 7. Live counter
  startLiveCounter();
});
