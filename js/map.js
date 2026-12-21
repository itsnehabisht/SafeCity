// ════════════════════════════════════════
//  js/map.js
//  Leaflet map, markers, heatmap sab yahan
// ════════════════════════════════════════

let map;
let markers = [];
let heatLayer;

// ── Map initialize karo ──
function initMap() {
  map = L.map('map').setView([29.2183, 79.5130], 14); // Haldwani, Uttarakhand

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
}

// ── Map render karo filtered data ke saath ──
function renderMap(filteredData) {
  // Purane markers hata do
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  // Purana heatmap hata do
  if (heatLayer) map.removeLayer(heatLayer);

  // Naya heatmap banao
  const heatPoints = filteredData.map(c => [c.lat, c.lng, c.severity / 10]);
  heatLayer = L.heatLayer(heatPoints, {
    radius: 35,
    blur: 25,
    maxZoom: 14,
    gradient: {
      0.2: '#00e5ff',
      0.5: '#ffaa00',
      0.8: '#ff6b35',
      1.0: '#ff3d71'
    }
  }).addTo(map);

  // Circle markers add karo har crime ke liye
  filteredData.forEach(c => {
    const color = typeColors[c.type] || '#ffffff';

    const circle = L.circleMarker([c.lat, c.lng], {
      radius:      6 + c.severity * 0.5,
      fillColor:   color,
      color:       color,
      fillOpacity: 0.85,
      opacity:     0.95,
      weight:      1.5,
    });

    // Popup content
    circle.bindPopup(`
      <div class="popup-title">⚠ ${c.type.toUpperCase()} INCIDENT</div>
      <div class="popup-row">
        <span class="popup-key">Zone</span>
        <span class="popup-val">${c.zone}</span>
      </div>
      <div class="popup-row">
        <span class="popup-key">Time</span>
        <span class="popup-val">${c.time.toUpperCase()}</span>
      </div>
      <div class="popup-row">
        <span class="popup-key">Date</span>
        <span class="popup-val">${c.date}</span>
      </div>
      <div class="popup-row">
        <span class="popup-key">Severity</span>
        <span class="popup-val">${c.severity}/10</span>
      </div>
      <div class="popup-row" style="border:none">
        <span class="popup-key">Details</span>
        <span class="popup-val" style="color:#c8d8f0">${c.desc}</span>
      </div>
    `);

    circle.addTo(map);
    markers.push(circle);
  });
}

// ── Kisi zone pe map zoom karo ──
function focusZone(zoneName) {
  const crime = crimeData.find(c => c.zone === zoneName);
  if (crime) map.setView([crime.lat, crime.lng], 14);
}

// ── Kisi incident pe map zoom karo ──
function focusIncident(lat, lng) {
  map.setView([lat, lng], 15);
}
