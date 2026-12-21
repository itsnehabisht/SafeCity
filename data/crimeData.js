// ════════════════════════════════════════
//  data/crimeData.js
//  Haldwani City, Uttarakhand — Crime Data
//  (Realistic sample data for project)
// ════════════════════════════════════════

const crimeData = [
  // ── Bhotia Parao (busy market area — high crime) ──
  { id:1,  lat:29.2183, lng:79.5130, type:'theft',     zone:'Bhotia Parao',     time:'evening', severity:8, date:'2024-01-15', desc:'Mobile snatching near sabzi mandi' },
  { id:2,  lat:29.2190, lng:79.5145, type:'robbery',   zone:'Bhotia Parao',     time:'night',   severity:9, date:'2024-01-20', desc:'Chain snatching from woman' },
  { id:3,  lat:29.2175, lng:79.5120, type:'theft',     zone:'Bhotia Parao',     time:'evening', severity:6, date:'2024-02-03', desc:'Wallet stolen in crowd' },
  { id:4,  lat:29.2195, lng:79.5155, type:'assault',   zone:'Bhotia Parao',     time:'night',   severity:7, date:'2024-02-14', desc:'Fight outside dukan' },

  // ── Haldwani Bus Stand (very high footfall) ──
  { id:5,  lat:29.2210, lng:79.5200, type:'theft',     zone:'Bus Stand Area',   time:'morning', severity:7, date:'2024-01-18', desc:'Bag lifted from passenger' },
  { id:6,  lat:29.2225, lng:79.5215, type:'robbery',   zone:'Bus Stand Area',   time:'night',   severity:8, date:'2024-01-25', desc:'Auto driver robbed at knifepoint' },
  { id:7,  lat:29.2205, lng:79.5190, type:'fraud',     zone:'Bus Stand Area',   time:'morning', severity:5, date:'2024-02-08', desc:'Fake ticket seller caught' },
  { id:8,  lat:29.2230, lng:79.5220, type:'theft',     zone:'Bus Stand Area',   time:'evening', severity:6, date:'2024-03-01', desc:'Luggage stolen from waiting area' },

  // ── Kaladungi Road ──
  { id:9,  lat:29.2050, lng:79.5080, type:'assault',   zone:'Kaladungi Road',   time:'night',   severity:8, date:'2024-01-22', desc:'Road rage incident near petrol pump' },
  { id:10, lat:29.2065, lng:79.5095, type:'robbery',   zone:'Kaladungi Road',   time:'night',   severity:9, date:'2024-02-10', desc:'Bike riders loot pedestrian' },
  { id:11, lat:29.2040, lng:79.5070, type:'vandalism', zone:'Kaladungi Road',   time:'night',   severity:4, date:'2024-02-20', desc:'Shop shutters broken' },

  // ── Mukhani ──
  { id:12, lat:29.2350, lng:79.5300, type:'theft',     zone:'Mukhani',          time:'morning', severity:5, date:'2024-01-30', desc:'Bike theft from parking' },
  { id:13, lat:29.2360, lng:79.5315, type:'fraud',     zone:'Mukhani',          time:'morning', severity:4, date:'2024-02-15', desc:'Online UPI fraud reported' },
  { id:14, lat:29.2345, lng:79.5290, type:'assault',   zone:'Mukhani',          time:'evening', severity:5, date:'2024-03-05', desc:'Street brawl near colony' },

  // ── Railway Station Area ──
  { id:15, lat:29.2155, lng:79.5250, type:'theft',     zone:'Railway Station',  time:'night',   severity:7, date:'2024-01-12', desc:'Phone stolen on platform' },
  { id:16, lat:29.2160, lng:79.5265, type:'robbery',   zone:'Railway Station',  time:'evening', severity:7, date:'2024-02-05', desc:'Suitcase snatched near exit' },
  { id:17, lat:29.2148, lng:79.5240, type:'fraud',     zone:'Railway Station',  time:'morning', severity:3, date:'2024-02-28', desc:'Fake porter took money and fled' },

  // ── Indira Nagar ──
  { id:18, lat:29.2280, lng:79.5050, type:'vandalism', zone:'Indira Nagar',     time:'night',   severity:3, date:'2024-01-28', desc:'Car windows smashed' },
  { id:19, lat:29.2295, lng:79.5065, type:'theft',     zone:'Indira Nagar',     time:'evening', severity:4, date:'2024-02-18', desc:'Cycle stolen from outside house' },
  { id:20, lat:29.2270, lng:79.5040, type:'fraud',     zone:'Indira Nagar',     time:'morning', severity:4, date:'2024-03-10', desc:'Fake insurance agent scam' },

  // ── Gaujajali ──
  { id:21, lat:29.2420, lng:79.5180, type:'assault',   zone:'Gaujajali',        time:'night',   severity:6, date:'2024-02-22', desc:'Dispute turned violent' },
  { id:22, lat:29.2435, lng:79.5195, type:'theft',     zone:'Gaujajali',        time:'evening', severity:4, date:'2024-03-08', desc:'Jewellery stolen from house' },

  // ── Transport Nagar ──
  { id:23, lat:29.2100, lng:79.5350, type:'robbery',   zone:'Transport Nagar',  time:'night',   severity:8, date:'2024-02-02', desc:'Truck driver looted near highway' },
  { id:24, lat:29.2115, lng:79.5365, type:'vandalism', zone:'Transport Nagar',  time:'night',   severity:5, date:'2024-02-25', desc:'Warehouse break-in attempt' },
  { id:25, lat:29.2090, lng:79.5340, type:'assault',   zone:'Transport Nagar',  time:'night',   severity:7, date:'2024-03-15', desc:'Fight between truck drivers' },
];

// Crime type → color mapping
const typeColors = {
  theft:     '#ffaa00',
  robbery:   '#ff3d71',
  assault:   '#ff6b35',
  vandalism: '#a855f7',
  fraud:     '#00e5ff',
};

// Zone → risk level mapping (Haldwani areas)
const zoneRisk = {
  'Bhotia Parao':    'high',
  'Bus Stand Area':  'high',
  'Kaladungi Road':  'high',
  'Railway Station': 'med',
  'Transport Nagar': 'med',
  'Mukhani':         'med',
  'Indira Nagar':    'low',
  'Gaujajali':       'low',
};

// Monthly data for bar chart (Jan-Dec)
const monthlyData = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  values: [38, 45, 52, 41, 35, 29, 33, 48, 55, 43, 37, 31],
};
