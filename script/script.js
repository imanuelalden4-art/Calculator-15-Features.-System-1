let chatHistory = [];
let isListening = false;
let currentFeature = '';
let isLearningMode = localStorage.getItem('jarvis_mode') === 'learning';
let usageStats = JSON.parse(localStorage.getItem('jarvis_usage') || '{}');
let favorites = JSON.parse(localStorage.getItem('jarvis_favorites') || '[]');
let calcHistory = JSON.parse(localStorage.getItem('jarvis_history') || '[]');
let statsChartInstance = null;
let usageChartInstance = null;
let threeScene = null, threeCamera = null, threeRenderer = null, threeControls = null, threeMesh = null, threeEdges = null, threeAnimId = null;
let fullscreenRenderer = null, fullscreenScene = null, fullscreenCamera = null, fullscreenControls = null, fullscreenAnimId = null;

// ==========================================
// ATOMIC STRUCTURE VARIABLES
// ==========================================
let atomScene = null, atomCamera = null, atomRenderer = null, atomAnimId = null;
let atomNucleus = null, atomShells = [], atomElectrons = [];

// ==========================================
// DATABASE LENGKAP 118 UNSUR
// ==========================================
const ELEMENT_DATABASE = {
    1: { symbol: 'H', name: 'Hydrogen', mass: '1.008', protons: 1, neutrons: 0 },
    2: { symbol: 'He', name: 'Helium', mass: '4.003', protons: 2, neutrons: 2 },
    3: { symbol: 'Li', name: 'Lithium', mass: '6.94', protons: 3, neutrons: 4 },
    4: { symbol: 'Be', name: 'Beryllium', mass: '9.012', protons: 4, neutrons: 5 },
    5: { symbol: 'B', name: 'Boron', mass: '10.81', protons: 5, neutrons: 6 },
    6: { symbol: 'C', name: 'Carbon', mass: '12.011', protons: 6, neutrons: 6 },
    7: { symbol: 'N', name: 'Nitrogen', mass: '14.007', protons: 7, neutrons: 7 },
    8: { symbol: 'O', name: 'Oxygen', mass: '15.999', protons: 8, neutrons: 8 },
    9: { symbol: 'F', name: 'Fluorine', mass: '18.998', protons: 9, neutrons: 10 },
    10: { symbol: 'Ne', name: 'Neon', mass: '20.18', protons: 10, neutrons: 10 },
    11: { symbol: 'Na', name: 'Sodium', mass: '22.99', protons: 11, neutrons: 12 },
    12: { symbol: 'Mg', name: 'Magnesium', mass: '24.305', protons: 12, neutrons: 12 },
    13: { symbol: 'Al', name: 'Aluminium', mass: '26.982', protons: 13, neutrons: 14 },
    14: { symbol: 'Si', name: 'Silicon', mass: '28.085', protons: 14, neutrons: 14 },
    15: { symbol: 'P', name: 'Phosphorus', mass: '30.974', protons: 15, neutrons: 16 },
    16: { symbol: 'S', name: 'Sulfur', mass: '32.06', protons: 16, neutrons: 16 },
    17: { symbol: 'Cl', name: 'Chlorine', mass: '35.45', protons: 17, neutrons: 18 },
    18: { symbol: 'Ar', name: 'Argon', mass: '39.948', protons: 18, neutrons: 22 },
    19: { symbol: 'K', name: 'Potassium', mass: '39.098', protons: 19, neutrons: 20 },
    20: { symbol: 'Ca', name: 'Calcium', mass: '40.078', protons: 20, neutrons: 20 },
    21: { symbol: 'Sc', name: 'Scandium', mass: '44.956', protons: 21, neutrons: 24 },
    22: { symbol: 'Ti', name: 'Titanium', mass: '47.867', protons: 22, neutrons: 26 },
    23: { symbol: 'V', name: 'Vanadium', mass: '50.942', protons: 23, neutrons: 28 },
    24: { symbol: 'Cr', name: 'Chromium', mass: '51.996', protons: 24, neutrons: 28 },
    25: { symbol: 'Mn', name: 'Manganese', mass: '54.938', protons: 25, neutrons: 30 },
    26: { symbol: 'Fe', name: 'Iron', mass: '55.845', protons: 26, neutrons: 30 },
    27: { symbol: 'Co', name: 'Cobalt', mass: '58.933', protons: 27, neutrons: 32 },
    28: { symbol: 'Ni', name: 'Nickel', mass: '58.693', protons: 28, neutrons: 31 },
    29: { symbol: 'Cu', name: 'Copper', mass: '63.546', protons: 29, neutrons: 35 },
    30: { symbol: 'Zn', name: 'Zinc', mass: '65.38', protons: 30, neutrons: 35 },
    31: { symbol: 'Ga', name: 'Gallium', mass: '69.723', protons: 31, neutrons: 39 },
    32: { symbol: 'Ge', name: 'Germanium', mass: '72.63', protons: 32, neutrons: 41 },
    33: { symbol: 'As', name: 'Arsenic', mass: '74.922', protons: 33, neutrons: 42 },
    34: { symbol: 'Se', name: 'Selenium', mass: '78.971', protons: 34, neutrons: 45 },
    35: { symbol: 'Br', name: 'Bromine', mass: '79.904', protons: 35, neutrons: 45 },
    36: { symbol: 'Kr', name: 'Krypton', mass: '83.798', protons: 36, neutrons: 48 },
    37: { symbol: 'Rb', name: 'Rubidium', mass: '85.468', protons: 37, neutrons: 48 },
    38: { symbol: 'Sr', name: 'Strontium', mass: '87.62', protons: 38, neutrons: 50 },
    39: { symbol: 'Y', name: 'Yttrium', mass: '88.906', protons: 39, neutrons: 50 },
    40: { symbol: 'Zr', name: 'Zirconium', mass: '91.224', protons: 40, neutrons: 51 },
    41: { symbol: 'Nb', name: 'Niobium', mass: '92.906', protons: 41, neutrons: 52 },
    42: { symbol: 'Mo', name: 'Molybdenum', mass: '95.95', protons: 42, neutrons: 54 },
    43: { symbol: 'Tc', name: 'Technetium', mass: '98', protons: 43, neutrons: 55 },
    44: { symbol: 'Ru', name: 'Ruthenium', mass: '101.07', protons: 44, neutrons: 57 },
    45: { symbol: 'Rh', name: 'Rhodium', mass: '102.91', protons: 45, neutrons: 58 },
    46: { symbol: 'Pd', name: 'Palladium', mass: '106.42', protons: 46, neutrons: 60 },
    47: { symbol: 'Ag', name: 'Silver', mass: '107.87', protons: 47, neutrons: 61 },
    48: { symbol: 'Cd', name: 'Cadmium', mass: '112.41', protons: 48, neutrons: 64 },
    49: { symbol: 'In', name: 'Indium', mass: '114.82', protons: 49, neutrons: 66 },
    50: { symbol: 'Sn', name: 'Tin', mass: '118.71', protons: 50, neutrons: 69 },
    51: { symbol: 'Sb', name: 'Antimony', mass: '121.76', protons: 51, neutrons: 71 },
    52: { symbol: 'Te', name: 'Tellurium', mass: '127.6', protons: 52, neutrons: 76 },
    53: { symbol: 'I', name: 'Iodine', mass: '126.9', protons: 53, neutrons: 74 },
    54: { symbol: 'Xe', name: 'Xenon', mass: '131.29', protons: 54, neutrons: 77 },
    55: { symbol: 'Cs', name: 'Cesium', mass: '132.91', protons: 55, neutrons: 78 },
    56: { symbol: 'Ba', name: 'Barium', mass: '137.33', protons: 56, neutrons: 81 },
    57: { symbol: 'La', name: 'Lanthanum', mass: '138.91', protons: 57, neutrons: 82 },
    58: { symbol: 'Ce', name: 'Cerium', mass: '140.12', protons: 58, neutrons: 82 },
    59: { symbol: 'Pr', name: 'Praseodymium', mass: '140.91', protons: 59, neutrons: 82 },
    60: { symbol: 'Nd', name: 'Neodymium', mass: '144.24', protons: 60, neutrons: 84 },
    61: { symbol: 'Pm', name: 'Promethium', mass: '145', protons: 61, neutrons: 84 },
    62: { symbol: 'Sm', name: 'Samarium', mass: '150.36', protons: 62, neutrons: 88 },
    63: { symbol: 'Eu', name: 'Europium', mass: '151.96', protons: 63, neutrons: 89 },
    64: { symbol: 'Gd', name: 'Gadolinium', mass: '157.25', protons: 64, neutrons: 93 },
    65: { symbol: 'Tb', name: 'Terbium', mass: '158.93', protons: 65, neutrons: 94 },
    66: { symbol: 'Dy', name: 'Dysprosium', mass: '162.5', protons: 66, neutrons: 96 },
    67: { symbol: 'Ho', name: 'Holmium', mass: '164.93', protons: 67, neutrons: 98 },
    68: { symbol: 'Er', name: 'Erbium', mass: '167.26', protons: 68, neutrons: 99 },
    69: { symbol: 'Tm', name: 'Thulium', mass: '168.93', protons: 69, neutrons: 100 },
    70: { symbol: 'Yb', name: 'Ytterbium', mass: '173.05', protons: 70, neutrons: 103 },
    71: { symbol: 'Lu', name: 'Lutetium', mass: '174.97', protons: 71, neutrons: 104 },
    72: { symbol: 'Hf', name: 'Hafnium', mass: '178.49', protons: 72, neutrons: 106 },
    73: { symbol: 'Ta', name: 'Tantalum', mass: '180.95', protons: 73, neutrons: 108 },
    74: { symbol: 'W', name: 'Tungsten', mass: '183.84', protons: 74, neutrons: 110 },
    75: { symbol: 'Re', name: 'Rhenium', mass: '186.21', protons: 75, neutrons: 111 },
    76: { symbol: 'Os', name: 'Osmium', mass: '190.23', protons: 76, neutrons: 114 },
    77: { symbol: 'Ir', name: 'Iridium', mass: '192.22', protons: 77, neutrons: 115 },
    78: { symbol: 'Pt', name: 'Platinum', mass: '195.08', protons: 78, neutrons: 117 },
    79: { symbol: 'Au', name: 'Gold', mass: '196.97', protons: 79, neutrons: 118 },
    80: { symbol: 'Hg', name: 'Mercury', mass: '200.59', protons: 80, neutrons: 121 },
    81: { symbol: 'Tl', name: 'Thallium', mass: '204.38', protons: 81, neutrons: 123 },
    82: { symbol: 'Pb', name: 'Lead', mass: '207.2', protons: 82, neutrons: 125 },
    83: { symbol: 'Bi', name: 'Bismuth', mass: '208.98', protons: 83, neutrons: 126 },
    84: { symbol: 'Po', name: 'Polonium', mass: '209', protons: 84, neutrons: 125 },
    85: { symbol: 'At', name: 'Astatine', mass: '210', protons: 85, neutrons: 125 },
    86: { symbol: 'Rn', name: 'Radon', mass: '222', protons: 86, neutrons: 136 },
    87: { symbol: 'Fr', name: 'Francium', mass: '223', protons: 87, neutrons: 136 },
    88: { symbol: 'Ra', name: 'Radium', mass: '226', protons: 88, neutrons: 138 },
    89: { symbol: 'Ac', name: 'Actinium', mass: '227', protons: 89, neutrons: 138 },
    90: { symbol: 'Th', name: 'Thorium', mass: '232.04', protons: 90, neutrons: 142 },
    91: { symbol: 'Pa', name: 'Protactinium', mass: '231.04', protons: 91, neutrons: 140 },
    92: { symbol: 'U', name: 'Uranium', mass: '238.03', protons: 92, neutrons: 146 },
    93: { symbol: 'Np', name: 'Neptunium', mass: '237', protons: 93, neutrons: 144 },
    94: { symbol: 'Pu', name: 'Plutonium', mass: '244', protons: 94, neutrons: 150 },
    95: { symbol: 'Am', name: 'Americium', mass: '243', protons: 95, neutrons: 148 },
    96: { symbol: 'Cm', name: 'Curium', mass: '247', protons: 96, neutrons: 151 },
    97: { symbol: 'Bk', name: 'Berkelium', mass: '247', protons: 97, neutrons: 150 },
    98: { symbol: 'Cf', name: 'Californium', mass: '251', protons: 98, neutrons: 153 },
    99: { symbol: 'Es', name: 'Einsteinium', mass: '252', protons: 99, neutrons: 153 },
    100: { symbol: 'Fm', name: 'Fermium', mass: '257', protons: 100, neutrons: 157 },
    101: { symbol: 'Md', name: 'Mendelevium', mass: '258', protons: 101, neutrons: 157 },
    102: { symbol: 'No', name: 'Nobelium', mass: '259', protons: 102, neutrons: 157 },
    103: { symbol: 'Lr', name: 'Lawrencium', mass: '266', protons: 103, neutrons: 163 },
    104: { symbol: 'Rf', name: 'Rutherfordium', mass: '267', protons: 104, neutrons: 163 },
    105: { symbol: 'Db', name: 'Dubnium', mass: '268', protons: 105, neutrons: 163 },
    106: { symbol: 'Sg', name: 'Seaborgium', mass: '269', protons: 106, neutrons: 163 },
    107: { symbol: 'Bh', name: 'Bohrium', mass: '270', protons: 107, neutrons: 163 },
    108: { symbol: 'Hs', name: 'Hassium', mass: '277', protons: 108, neutrons: 169 },
    109: { symbol: 'Mt', name: 'Meitnerium', mass: '278', protons: 109, neutrons: 169 },
    110: { symbol: 'Ds', name: 'Darmstadtium', mass: '281', protons: 110, neutrons: 171 },
    111: { symbol: 'Rg', name: 'Roentgenium', mass: '282', protons: 111, neutrons: 171 },
    112: { symbol: 'Cn', name: 'Copernicium', mass: '285', protons: 112, neutrons: 173 },
    113: { symbol: 'Nh', name: 'Nihonium', mass: '286', protons: 113, neutrons: 173 },
    114: { symbol: 'Fl', name: 'Flerovium', mass: '289', protons: 114, neutrons: 175 },
    115: { symbol: 'Mc', name: 'Moscovium', mass: '290', protons: 115, neutrons: 175 },
    116: { symbol: 'Lv', name: 'Livermorium', mass: '293', protons: 116, neutrons: 177 },
    117: { symbol: 'Ts', name: 'Tennessine', mass: '294', protons: 117, neutrons: 177 },
    118: { symbol: 'Og', name: 'Oganesson', mass: '294', protons: 118, neutrons: 176 }
};

const SHELL_CAPACITY = [2, 8, 18, 32, 32, 18, 8];
const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
const ATOM_COLORS = {
    'H': 0xFFFFFF, 'He': 0xD9FFFF, 'Li': 0xCC80FF, 'Be': 0xC2FF00,
    'B': 0xFFB5B5, 'C': 0x909090, 'N': 0x3050F8, 'O': 0xFF0D0D,
    'F': 0x90E050, 'Ne': 0xB3E3F5, 'Na': 0xAB5CF2, 'Mg': 0x8AFF00,
    'Al': 0xBFA6A6, 'Si': 0xF0C8A0, 'P': 0xFF8000, 'S': 0xFFFF30,
    'Cl': 0x1FF01F, 'Ar': 0x80D1E3, 'K': 0x8F40D4, 'Ca': 0x3DFF00,
    'Fe': 0xE06633, 'Cu': 0xC88033, 'Zn': 0x7D80B0, 'Ag': 0xC0C0C0,
    'Au': 0xFFD123, 'Pt': 0xD0D0E0, 'Hg': 0xB8B8D0, 'Pb': 0x575961,
    'I': 0x940094, 'Br': 0xA62929
};
const FEATURES = [
    { id: 'basic', name: 'Operasi Dasar', icon: '🧮', desc: '+, -, ×, ÷, %' },
    { id: 'percent', name: 'Persen & Pecahan', icon: '%', desc: 'Konversi & operasi' },
    { id: 'geometry', name: 'Geometry', icon: '📏', desc: 'Distance, MidPoint, others' },
    { id: 'trig', name: 'Trigonometri', icon: '📐', desc: 'sin, cos, tan' },
    { id: 'convert', name: 'Konversi Satuan', icon: '🔄', desc: 'Suhu, panjang, berat' },
    { id: 'currency', name: 'Nilai Tukar', icon: '💱', desc: 'USD, EUR, SGD' },
    { id: 'flat', name: 'Bangun Datar', icon: '⬛', desc: 'Luas & keliling' },
    { id: 'space', name: 'Bangun Ruang', icon: '🧊', desc: 'Volume 3D' },
    { id: 'root', name: 'Akar & Pangkat', icon: '√', desc: '√, xⁿ, ln, n!' },
    { id: 'algebra', name: 'Aljabar', icon: 'x', desc: 'Linear 1 & 2 variabel' },
    { id: 'stats', name: 'Statistika', icon: '📊', desc: 'Mean, median, modus' },
    { id: 'kpk', name: 'KPK / FPB', icon: '#', desc: 'Faktor prima' },
    { id: 'matrix', name: 'Matriks & Vektor', icon: '[]', desc: 'Dot product, determinan' },
    { id: 'calc', name: 'Kalkulus', icon: '∫', desc: 'Turunan & integral' },
    { id: 'physics', name: 'Fisika & Kimia', icon: '⚛️', desc: '15 rumus lengkap' }
];
const getVal = (id) => { const el = document.getElementById(id); return el ? parseFloat(el.value) : NaN; };
const getText = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
function updateModeToggle() {
    const btn = document.querySelector('.mode-toggle');
    const icon = document.getElementById('mode-icon');
    const text = document.getElementById('mode-text');
    if (isLearningMode) { btn.classList.add('learning'); icon.textContent = '📚'; text.textContent = 'Belajar'; }
    else { btn.classList.remove('learning'); icon.textContent = ''; text.textContent = 'Cepat'; }
}
function toggleMode() {
    isLearningMode = !isLearningMode;
    localStorage.setItem('jarvis_mode', isLearningMode ? 'learning' : 'fast');
    updateModeToggle();
    showChatMessage('bot', isLearningMode ? 'Mode Belajar aktif' : 'Mode Cepat aktif');
}
const setResult = (val, steps = null) => {
    const resEl = document.getElementById('result-value');
    if (val === undefined || val === null || (typeof val === 'number' && isNaN(val))) resEl.innerText = "Error";
    else if (typeof val === 'number') {
        if (Number.isInteger(val) && Math.abs(val) < 1e15) resEl.innerText = val.toLocaleString('id-ID');
        else resEl.innerText = parseFloat(val.toPrecision(10)).toLocaleString('id-ID', { maximumFractionDigits: 8 });
    } else resEl.innerHTML = String(val).replace(/\n/g, '<br>');
    const panel = document.querySelector('.result-panel');
    if (panel) { panel.classList.add('glow'); resEl.classList.add('typing'); setTimeout(() => { panel.classList.remove('glow'); resEl.classList.remove('typing'); }, 500); }

    const stepPanel = document.getElementById('step-by-step');
    if (isLearningMode && steps && steps.length > 0) {
        stepPanel.classList.remove('hidden');
        document.getElementById('steps-content').innerHTML = steps.map((step, i) => `<div class="step-item"><span class="step-number">${i + 1}</span><span class="step-formula">${step}</span></div>`).join('');
    } else { stepPanel.classList.add('hidden'); }
};
const clearInputs = () => { document.getElementById('dynamic-inputs').innerHTML = ''; document.getElementById('result-value').innerText = '—'; document.getElementById('step-by-step').classList.add('hidden'); };
function trackUsage(featureId) { usageStats[featureId] = (usageStats[featureId] || 0) + 1; localStorage.setItem('jarvis_usage', JSON.stringify(usageStats)); }
function renderMenuGrid() {
    document.getElementById('menu-grid').innerHTML = FEATURES.map(f => `<div class="menu-card" onclick="showSection('${f.id}')"><span class="favorite-star" onclick="event.stopPropagation(); toggleFavorite('${f.id}')">${favorites.includes(f.id) ? '⭐' : '☆'}</span><div class="card-icon">${f.icon}</div><div class="card-info"><h3>${f.name}</h3><span>${f.desc}</span></div></div>`).join('');
    applyStaggeredAnimation();
}
function applyStaggeredAnimation() {
    const cards = document.querySelectorAll('#menu-grid .menu-card');
    const isLoaded = document.body.classList.contains('app-loaded');
    if (!isLoaded) return;
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        void card.offsetWidth;
        const cols = 5; const row = Math.floor(index / cols); const col = index % cols;
        const centerX = 2; const centerY = 1;
        const dist = Math.sqrt(Math.pow(col - centerX, 2) + Math.pow(row - centerY, 2));
        const baseDelay = 0.1;
        const delay = baseDelay + (dist * 0.15);
        card.style.animation = `radialExpandSlow 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s forwards`;
    });
}
function toggleFavorite(featureId) {
    const index = favorites.indexOf(featureId);
    if (index > -1) favorites.splice(index, 1); else favorites.push(featureId);
    localStorage.setItem('jarvis_favorites', JSON.stringify(favorites));
    renderMenuGrid(); renderFavorites();
}
function renderFavorites() {
    const section = document.getElementById('favorites-section'); const grid = document.getElementById('favorites-grid');
    if (favorites.length === 0) { section.classList.add('hidden'); return; }
    section.classList.remove('hidden');
    grid.innerHTML = FEATURES.filter(f => favorites.includes(f.id)).map(f => `<div class="menu-card favorite" onclick="showSection('${f.id}')"><span class="favorite-star" onclick="event.stopPropagation(); toggleFavorite('${f.id}')">⭐</span><div class="card-icon">${f.icon}</div><div class="card-info"><h3>${f.name}</h3><span>${f.desc}</span></div></div>`).join('');
}
function toggleFavorites() { document.getElementById('favorites-section').classList.toggle('hidden'); }
function saveToHistory(featureName, resultValue) {
    if (!resultValue || resultValue === '—' || resultValue === 'Error') return;
    calcHistory.unshift({ feature: featureName, result: resultValue, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) });
    if (calcHistory.length > 50) calcHistory.pop();
    localStorage.setItem('jarvis_history', JSON.stringify(calcHistory)); renderHistory();
}
function renderHistory() {
    const list = document.getElementById('history-list');
    if (calcHistory.length === 0) { list.innerHTML = '<div class="empty-state">Belum ada riwayat.</div>'; return; }
    list.innerHTML = calcHistory.map(item => `<div class="history-item"><div class="history-item-header"><span>${item.feature}</span><span>${item.time}</span></div><div class="history-item-result">${item.result}</div></div>`).join('');
}
function toggleHistory() { document.getElementById('history-panel').classList.toggle('hidden'); }
function clearHistory() { if (confirm('Hapus semua riwayat?')) { calcHistory = []; localStorage.removeItem('jarvis_history'); renderHistory(); } }
function showDashboard() { document.getElementById('dashboard-modal').classList.remove('hidden'); renderDashboard(); }
function closeDashboard() { document.getElementById('dashboard-modal').classList.add('hidden'); }
function renderDashboard() {
    const total = Object.values(usageStats).reduce((a, b) => a + b, 0); const active = Object.keys(usageStats).length;
    let fav = '-', max = 0;
    for (const [f, c] of Object.entries(usageStats)) { if (c > max) { max = c; const feat = FEATURES.find(x => x.id === f); fav = feat ? feat.name : f; } }
    document.getElementById('dash-total').textContent = total; document.getElementById('dash-favorite').textContent = fav; document.getElementById('dash-active').textContent = `${active}/15`;
    const ctx = document.getElementById('usageChart');
    if (usageChartInstance) usageChartInstance.destroy();
    usageChartInstance = new Chart(ctx, { type: 'bar', data: { labels: FEATURES.map(f => f.name), datasets: [{ data: FEATURES.map(f => usageStats[f.id] || 0), backgroundColor: 'rgba(255,255,255,0.8)' }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888' } }, x: { grid: { display: false }, ticks: { color: '#888', font: { size: 10 } } } } } });
}
function copyResult() {
    const text = document.getElementById('result-value').innerText; if (text === '—' || text === 'Error') return;
    navigator.clipboard.writeText(text).then(() => { const btnText = document.getElementById('copy-text'); btnText.innerText = 'Disalin!'; setTimeout(() => { btnText.innerText = 'Salin'; }, 2000); });
}
function toggleExportMenu() { document.getElementById('export-menu').classList.toggle('hidden'); }
function exportAsTXT() {
    const result = document.getElementById('result-value').innerText; const feature = document.getElementById('section-title').innerText;
    const blob = new Blob([`JARVIS Export\nFitur: ${feature}\nWaktu: ${new Date().toLocaleString()}\n\nHasil:\n${result}`], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `jarvis_${Date.now()}.txt`; a.click(); toggleExportMenu();
}
function exportAsPDF() {
    const { jsPDF } = window.jspdf; const doc = new jsPDF();
    doc.setFontSize(20); doc.text('JARVIS Calculator', 20, 20); doc.setFontSize(12); doc.text(`Fitur: ${document.getElementById('section-title').innerText}`, 20, 40);
    doc.text(`Waktu: ${new Date().toLocaleString()}`, 20, 50); doc.setFontSize(16); doc.text('Hasil:', 20, 70);
    doc.setFontSize(14); doc.text(doc.splitTextToSize(document.getElementById('result-value').innerText, 170), 20, 85);
    doc.save(`jarvis_${Date.now()}.pdf`); toggleExportMenu();
}
function toggleCommandPalette() {
    const modal = document.getElementById('command-palette'); modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) { const input = document.getElementById('cmd-input'); input.value = ''; input.focus(); renderCommandList(''); }
}
function renderCommandList(query) {
    const q = query.toLowerCase();
    document.getElementById('cmd-list').innerHTML = FEATURES.filter(f => f.name.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)).map(f => `<div class="cmd-item" onclick="showSection('${f.id}'); toggleCommandPalette();"><div class="cmd-item-icon">${f.icon}</div><div class="cmd-item-info"><h4>${f.name}</h4><p>${f.desc}</p></div></div>`).join('');
}
function toggleFullscreen3D() {
    const modal = document.getElementById('fullscreen-3d');
    if (modal.classList.contains('hidden')) { modal.classList.remove('hidden'); initFullscreen3D(); } else { modal.classList.add('hidden'); cleanupFullscreen3D(); }
}
function initFullscreen3D() {
    const container = document.getElementById('fullscreen-container'); container.innerHTML = '';
    fullscreenScene = new THREE.Scene(); fullscreenScene.background = new THREE.Color(0x050505);
    const w = container.clientWidth, h = container.clientHeight;
    fullscreenCamera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000); fullscreenCamera.position.set(4, 3, 5);
    fullscreenRenderer = new THREE.WebGLRenderer({ antialias: true }); fullscreenRenderer.setSize(w, h);
    container.appendChild(fullscreenRenderer.domElement);
    fullscreenControls = new THREE.OrbitControls(fullscreenCamera, fullscreenRenderer.domElement);
    fullscreenControls.enableDamping = true; fullscreenControls.autoRotate = true;
    fullscreenScene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8); dirLight.position.set(5, 10, 7); fullscreenScene.add(dirLight);
    if (threeMesh && threeEdges) { fullscreenScene.add(threeMesh.clone()); fullscreenScene.add(threeEdges.clone()); }
    function animate() { fullscreenAnimId = requestAnimationFrame(animate); fullscreenControls.update(); fullscreenRenderer.render(fullscreenScene, fullscreenCamera); } animate();
}
function cleanupFullscreen3D() {
    if (fullscreenAnimId) cancelAnimationFrame(fullscreenAnimId);
    if (fullscreenRenderer) { const container = document.getElementById('fullscreen-container'); if (container && fullscreenRenderer.domElement.parentNode === container) container.removeChild(fullscreenRenderer.domElement); fullscreenRenderer.dispose(); }
    fullscreenRenderer = null;
}
function toggleChat() { document.getElementById('chat-modal').classList.toggle('hidden'); }
function showChatMessage(type, text) {
    const messages = document.getElementById('chat-messages'); const msgDiv = document.createElement('div'); msgDiv.className = `chat-message ${type}`;
    msgDiv.innerHTML = `<div class="message-content">${text}</div>`; messages.appendChild(msgDiv); messages.scrollTop = messages.scrollHeight;
}
function handleChatEnter(event) { if (event.key === 'Enter') sendMessage(); }
async function sendMessage(fileText = null) {
    const input = document.getElementById('chat-input'); let text = input.value.trim();
    if (fileText) text = `[Konten File yang diupload]:\n${fileText}\n\n[Pertanyaan User]: ${text || "Ringkas dan jelaskan isi file ini."}`;
    if (!text) return;
    showChatMessage('user', fileText ? `${input.value || "Analisis file"}` : text); input.value = '';
    const messages = document.getElementById('chat-messages'); const loadingDiv = document.createElement('div');
    loadingDiv.className = 'chat-message bot'; loadingDiv.innerHTML = `<div class="message-content typing-indicator">JARVIS sedang berpikir...</div>`;
    messages.appendChild(loadingDiv); messages.scrollTop = messages.scrollHeight;
    chatHistory.push({ role: "user", content: text }); if (chatHistory.length > 8) chatHistory = chatHistory.slice(-8);
    try {
        const response = await fetch('http://localhost:11434/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: "qwen2.5:1.5b", messages: [{ role: "system", content: "Kamu adalah JARVIS. Jawab singkat, ramah, bahasa Indonesia. Jika user mengupload teks, analisis isinya." }, ...chatHistory], stream: false, num_ctx: 1024 }) });
        if (!response.ok) throw new Error('Ollama error');
        const data = await response.json(); const aiReply = data.message?.content || 'Gagal memproses.';
        chatHistory.push({ role: "assistant", content: aiReply }); loadingDiv.remove(); showChatMessage('bot', aiReply); speakText(aiReply);
    } catch (error) { loadingDiv.remove(); showChatMessage('bot', '⚠️ Ollama tidak merespons. Cek apakah aplikasi Ollama berjalan.'); console.error(error); }
}
function handleFileUpload(event) {
    const file = event.target.files[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = function (e) { let text = e.target.result; if (text.length > 2000) text = text.substring(0, 2000) + "\n... (Teks dipotong karena terlalu panjang)"; sendMessage(text); };
    reader.readAsText(file); event.target.value = '';
}
function toggleVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Browser kamu tidak mendukung Voice Input. Coba pakai Chrome/Edge."); return; }
    const recognition = new SpeechRecognition(); recognition.lang = 'id-ID'; recognition.interimResults = false;
    const micBtn = document.querySelector('.chat-btn-icon[title="Voice Input"]');
    if (isListening) { recognition.stop(); return; }
    recognition.start(); isListening = true; micBtn.classList.add('listening');
    recognition.onresult = function (event) { document.getElementById('chat-input').value = event.results[0][0].transcript; isListening = false; micBtn.classList.remove('listening'); };
    recognition.onerror = function () { isListening = false; micBtn.classList.remove('listening'); };
    recognition.onend = function () { isListening = false; micBtn.classList.remove('listening'); };
}
function speakText(text) {
    if ('speechSynthesis' in window) { const cleanText = text.replace(/[*_#`]/g, '').substring(0, 150); const utterance = new SpeechSynthesisUtterance(cleanText); utterance.lang = 'id-ID'; utterance.rate = 1; window.speechSynthesis.speak(utterance); }
}

document.addEventListener('keydown', (e) => {
    const isTyping = document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA';
    const isMenu = !document.getElementById('main-menu').classList.contains('hidden');
    if (e.key === 'Escape') {
        ['command-palette', 'history-panel', 'currency-matters-dashboard', 'export-menu', 'dashboard-modal', 'chat-modal', 'fullscreen-3d', 'physics-chem-modal', 'periodic-table-modal', 'element-detail-modal'].forEach(id => {
            const el = document.getElementById(id); if (el && !el.classList.contains('hidden')) {
                if (id === 'dashboard-modal') closeDashboard();
                else if (id === 'fullscreen-3d') toggleFullscreen3D();
                else if (id === 'physics-chem-modal') closePhysicsChemModal();
                else if (id === 'periodic-table-modal') closePeriodicTable();
                else if (id === 'element-detail-modal') closeElementDetail();
                else if (id === 'currency-matters-dashboard') goHome();
                else el.classList.add('hidden'); return;
            }
        }); if (!isMenu) goHome(); return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleCommandPalette(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !isTyping) { e.preventDefault(); copyResult(); }
    if (e.key.toLowerCase() === 'h' && !isTyping) toggleHistory(); if (e.key.toLowerCase() === 'f' && !isTyping) toggleFavorites();
    if (e.key.toLowerCase() === 'd' && !isTyping) showDashboard();
    if (e.key === 'Enter' && !isMenu && document.activeElement.tagName !== 'TEXTAREA') { const btn = document.querySelector('.btn-calc'); if (btn) btn.click(); }
});
document.getElementById('cmd-input').addEventListener('input', (e) => { renderCommandList(e.target.value); });


// ==========================================
// THREE.JS FOR SPACE FEATURES ONLY
// ==========================================
function initThreeJS() {
    const container = document.getElementById('three-container'); if (!container || container.classList.contains('hidden')) return;
    if (threeRenderer) { if (container.contains(threeRenderer.domElement)) container.removeChild(threeRenderer.domElement); threeRenderer.dispose(); }
    if (threeAnimId) cancelAnimationFrame(threeAnimId);
    threeScene = new THREE.Scene(); threeScene.background = new THREE.Color(0x111111);
    const w = container.clientWidth, h = container.clientHeight; if (w === 0 || h === 0) return;
    threeCamera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000); threeCamera.position.set(4, 3, 5);
    threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); threeRenderer.setSize(w, h);
    container.appendChild(threeRenderer.domElement);
    threeControls = new THREE.OrbitControls(threeCamera, threeRenderer.domElement); threeControls.enableDamping = true; threeControls.autoRotate = true;
    threeScene.add(new THREE.AmbientLight(0xffffff, 0.7)); const dirLight = new THREE.DirectionalLight(0xffffff, 0.8); dirLight.position.set(5, 10, 7); threeScene.add(dirLight);
    const gridHelper = new THREE.GridHelper(10, 10, 0x333333, 0x222222); gridHelper.position.y = -1.5; threeScene.add(gridHelper);
    function animate() { threeAnimId = requestAnimationFrame(animate); threeControls.update(); threeRenderer.render(threeScene, threeCamera); } animate();
}
function clearThreeObject() { if (threeMesh) { threeScene.remove(threeMesh); threeMesh = null; } if (threeEdges) { threeScene.remove(threeEdges); threeEdges = null; } }
function addShapeToScene(geometry) {
    clearThreeObject(); const material = new THREE.MeshPhongMaterial({ color: 0x222222, specular: 0x444444, shininess: 30, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
    threeMesh = new THREE.Mesh(geometry, material); threeScene.add(threeMesh);
    const edgesGeometry = new THREE.EdgesGeometry(geometry, 20); threeEdges = new THREE.LineSegments(edgesGeometry, new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 })); threeScene.add(threeEdges);
    geometry.computeBoundingBox(); const center = new THREE.Vector3(); geometry.boundingBox.getCenter(center); threeMesh.position.sub(center); threeEdges.position.sub(center);
}
function updateSpaceShape3D(type) {
    let geometry, label = '', dims = '';
    switch (type) {
        case 'cube': geometry = new THREE.BoxGeometry(2, 2, 2); label = 'Kubus'; dims = 'Volume = s³ | LP = 6×s²'; break;
        case 'box': geometry = new THREE.BoxGeometry(2.5, 1.5, 1.5); label = 'Balok'; dims = 'Volume = p×l×t'; break;
        case 'sphere': geometry = new THREE.SphereGeometry(1.3, 32, 32); label = 'Bola'; dims = 'Volume = 4/3×π×r³'; break;
        case 'cyl': geometry = new THREE.CylinderGeometry(1, 1, 2.2, 32); label = 'Tabung'; dims = 'Volume = π×r²×t'; break;
        case 'cone': geometry = new THREE.ConeGeometry(1.2, 2.5, 32); label = 'Kerucut'; dims = 'Volume = 1/3×π×r²×t'; break;
        case 'prism3': { const shape = new THREE.Shape(); shape.moveTo(-1, -0.8); shape.lineTo(1, -0.8); shape.lineTo(0, 1); shape.lineTo(-1, -0.8); geometry = new THREE.ExtrudeGeometry(shape, { depth: 2.2, bevelEnabled: false }); geometry.rotateY(Math.PI / 2); label = 'Prisma Segi 3'; dims = 'Volume = Luas Alas×Tinggi'; break; }
        case 'prism4': geometry = new THREE.BoxGeometry(1.8, 1.8, 2.5); label = 'Prisma Segi 4'; dims = 'Volume = Luas Alas×Tinggi'; break;
        case 'limas4': geometry = new THREE.ConeGeometry(1.5, 2.5, 4); geometry.rotateY(Math.PI / 4); label = 'Limas Segi 4'; dims = 'Volume = 1/3×s²×t'; break;
        case 'limas3': geometry = new THREE.ConeGeometry(1.3, 2.3, 3); label = 'Limas Segi 3'; dims = 'Volume = 1/3×Luas Alas×Tinggi'; break;
        default: geometry = new THREE.BoxGeometry(2, 2, 2); label = 'Bangun Ruang'; dims = '—';
    }
    if (threeScene) addShapeToScene(geometry); document.getElementById('shape-label').innerText = label; document.getElementById('shape-dims').innerText = dims;
}
function renderStatsChart(data, labels, type) {
    const ctx = document.getElementById('statsChart'); if (!ctx) return; if (statsChartInstance) statsChartInstance.destroy();
    const bgColors = data.map((_, i) => ['rgba(255,255,255,0.8)', 'rgba(200,200,200,0.8)', 'rgba(150,150,150,0.8)', 'rgba(100,100,100,0.8)'][i % 4]);
    const borderColors = bgColors.map(c => c.replace('0.8', '1'));
    statsChartInstance = new Chart(ctx, { type: type, data: { labels: labels, datasets: [{ data: data, backgroundColor: type === 'line' ? 'rgba(255,255,255,0.1)' : bgColors, borderColor: type === 'line' ? '#fff' : borderColors, borderWidth: 2, fill: type === 'line', tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false, animation: { duration: 0 }, plugins: { legend: { display: type !== 'bar' && type !== 'line' } }, scales: (type === 'pie') ? {} : { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888' } }, x: { grid: { display: false }, ticks: { color: '#888' } } } } });
}
// ==========================================
// NAVIGATION & LAYOUT BYPASS
// ==========================================
function goHome() {



    const currencyDash = document.getElementById('currency-matters-dashboard');
    if (currencyDash) currencyDash.classList.add('hidden');

    // ==========================================
    // 1. CLEANUP GEOMETRY 3D (PALING PENTING!)
    // ==========================================
    const resultPanel = document.querySelector('.result-panel');
    if (resultPanel) {
        resultPanel.classList.remove('geo-3d-active', 'hidden');
        resultPanel.style.cssText = '';

        const viewport = document.getElementById('geo-3d-viewport');
        if (viewport) viewport.remove();


        resultPanel.querySelectorAll('.geo-3d-hint').forEach(h => h.remove());
        resultPanel.querySelectorAll('div[style*="position:absolute"]').forEach(h => h.remove());

        resultPanel.innerHTML = `
            <div class="result-header">
                <div class="result-label">Hasil</div>
                <div class="result-actions">
                    <button class="copy-btn" onclick="copyResult()">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        <span id="copy-text">Salin</span>
                    </button>
                    <button class="export-btn" onclick="toggleExportMenu()">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Export
                    </button>
                </div>
            </div>
            <div class="result-content">
                <div id="result-value" class="result-value">—</div>
            </div>
            <div id="step-by-step" class="step-by-step hidden">
                <div class="step-header">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                    Langkah Pengerjaan
                </div>
                <div id="steps-content" class="steps-content"></div>
            </div>
            <div class="result-footer">
                <span>Jarvis Engine•v3.0</span>
            </div>
        `;
    }

    if (typeof geo3D !== 'undefined' && geo3D && geo3D.renderer) {
        try {
            geo3D.renderer.dispose();
            if (geo3D.animId) cancelAnimationFrame(geo3D.animId);
        } catch (e) { }
        geo3D.renderer = null;
        geo3D.scene = null;
        geo3D.camera = null;
        geo3D.controls = null;
        geo3D.points = [];
        geo3D.line = null;
        geo3D.animId = null;
    }

    // ==========================================
    // 2. CLEANUP CHEMISTRY & PHYSICS DASHBOARD
    // ==========================================
    const chemDash = document.querySelector('.chem-dashboard');
    if (chemDash) chemDash.remove();

    const physDash = document.getElementById('physics-dashboard');
    if (physDash) physDash.remove();

    // ==========================================
    // 3. CLEANUP THREE.JS (SPACE FEATURES)
    // ==========================================
    if (threeRenderer) {
        const container = document.getElementById('three-container');
        if (container && threeRenderer.domElement.parentNode === container) {
            container.removeChild(threeRenderer.domElement);
        }
        threeRenderer.dispose();
        threeRenderer = null;
        threeScene = null;
        if (threeAnimId) cancelAnimationFrame(threeAnimId);
    }

    // ==========================================
    // 4. CLEANUP ATOM VISUAL
    // ==========================================
    if (atomRenderer) {
        atomRenderer.dispose();
        atomRenderer = null;
        if (atomAnimId) cancelAnimationFrame(atomAnimId);
    }

    // ==========================================
    // 5. CLEANUP CHART
    // ==========================================
    if (statsChartInstance) {
        statsChartInstance.destroy();
        statsChartInstance = null;
    }

    // ==========================================
    // 6. RESET LAYOUT KE DEFAULT
    // ==========================================
    // Sembunyikan tombol kembali
    const backBtn = document.getElementById('back-to-menu-btn');
    if (backBtn) backBtn.classList.add('hidden');

   
    const layout = document.querySelector('.calc-layout');
    if (layout) {
        layout.style.display = '';
        layout.classList.remove('three-col', 'stats-layout', 'root-layout');
    }

   
    const inputPanel = document.querySelector('.input-panel');
    if (inputPanel) inputPanel.classList.remove('hidden');

    const middlePanel = document.getElementById('middle-panel');
    if (middlePanel) {
        middlePanel.classList.remove('hidden');
        middlePanel.classList.add('hidden'); // Default hidden
    }

  
    const mainMenu = document.getElementById('main-menu');
    if (mainMenu) mainMenu.classList.remove('hidden');

    const contentArea = document.getElementById('content-area');
    if (contentArea) contentArea.classList.add('hidden');

  
    clearInputs();


    const sectionTitle = document.getElementById('section-title');
    if (sectionTitle) sectionTitle.innerText = 'Pilih Kalkulator';

 
    currentFeature = '';
    currentGeoModule = 'distance';
    currentGeoSub = null;
}

function showSection(type) {
    currentFeature = type;


    trackUsage(type);



 
    const rootLayout = document.querySelector('.calc-layout');
    const rootResultPanel = document.querySelector('.result-panel');

    if (rootLayout) {
        rootLayout.classList.remove('root-layout');
    }

    if (rootResultPanel && type !== 'root') {
        rootResultPanel.classList.remove('hidden');
    }

   
    if (type === 'root') {
        if (rootResultPanel) rootResultPanel.classList.add('hidden');
        if (rootLayout) rootLayout.classList.add('root-layout');
    }

   
    if (type === 'geometry') {
        showGeometryModal();
        return;
    }

   
    if (type === 'physics') {
        showPhysicsChemModal();
        return;
    }

    document.getElementById('main-menu').classList.add('hidden');
    const contentArea = document.getElementById('content-area');
    contentArea.classList.remove('hidden');
    contentArea.classList.remove('animate-slide-in');
    void contentArea.offsetWidth;
    contentArea.classList.add('animate-slide-in');

    ensureDefaultResultPanel();
    clearInputs();
    const feature = FEATURES.find(f => f.id === type);
    document.getElementById('section-title').innerText = feature ? feature.name : type.toUpperCase();

    const layout = document.querySelector('.calc-layout'), middlePanel = document.getElementById('middle-panel');
    layout.classList.remove('three-col', 'stats-layout');
    middlePanel.classList.add('hidden');

    if (type === 'flat' || type === 'space') {
        layout.classList.add('three-col');
        middlePanel.classList.remove('hidden');
    } else if (type === 'stats') {
        layout.classList.add('stats-layout');
        middlePanel.classList.remove('hidden');
    }

    document.getElementById('three-container').classList.add('hidden');
    document.getElementById('svg-shape-container').classList.add('hidden');
    document.getElementById('chart-container').classList.add('hidden');

    switch (type) {
        case 'basic': renderBasic(); break;
        case 'percent': renderPercent(); break;
        case 'trig': renderTrig(); break;
        case 'convert': renderConvert(); break;
        case 'currency': initCurrencyMatters(); break;
        case 'flat': renderFlat(); break;
        case 'space': renderSpace(); break;
        case 'root': renderRoot(); break;
        case 'algebra': renderAlgebra(); break;
        case 'stats': renderStats(); break;
        case 'kpk': renderKPK(); break;
        case 'matrix': renderMatrix(); break;
        case 'calc': renderCalc(); break;
    }
}

function showPhysicsChemModal() {
    let modal = document.getElementById('physics-chem-modal');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'physics-chem-modal';
        modal.className = 'modal-overlay';

        modal.innerHTML = `
            <div class="modal-content small-modal physics-chem-select">
                <div class="modal-header">
                    <input type="text" value="Pilih Bidang Studi" readonly>
                    <button class="text-btn" onclick="closePhysicsChemModal()">✕</button>
                </div>

                <div class="physics-chem-options">
                    <button class="physics-chem-option" onclick="selectPhysicsChem('physics')">
                        <div class="option-icon">⚛️</div>
                        <div>
                            <strong>FISIKA</strong>
                            <p>Mekanika, Listrik, Optik, dll</p>
                        </div>
                    </button>

                    <button class="physics-chem-option" onclick="selectPhysicsChem('chemistry')">
                        <div class="option-icon">🧪</div>
                        <div>
                            <strong>KIMIA</strong>
                            <p>Tabel Periodik, Struktur Atom</p>
                        </div>
                    </button>
                </div>
            </div>
        `;

        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closePhysicsChemModal();
            }
        });

        document.body.appendChild(modal);
    }

    modal.classList.remove('hidden');
}

function closePhysicsChemModal() { document.getElementById('physics-chem-modal').classList.add('hidden'); }

function selectPhysicsChem(choice) {
    closePhysicsChemModal();
    if (choice === 'chemistry') {
        showChemistrySection();
    } else if (choice === 'physics') {
        showPhysicsSection();
    } else {
        showChatMessage('bot', 'Pilihan tidak valid!');
    }
}

// ==========================================
// ==========================================
// PHYSICS ENGINE - JARVIS PHYSICS DASHBOARD
// ==========================================
// ==========================================


const PHYSICS_CONSTANTS = {
    g: 9.81,           // gravitasi (m/s²)
    c: 3e8,            // kecepatan cahaya (m/s)
    k: 8.99e9,         // konstanta Coulomb (N·m²/C²)
    G: 6.674e-11,      // konstanta gravitasi universal
    h: 6.626e-34,      // konstanta Planck (J·s)
    e: 1.602e-19,      // muatan elektron (C)
    me: 9.109e-31,     // massa elektron (kg)
    mp: 1.673e-27,     // massa proton (kg)
    R: 8.314,          // konstanta gas ideal (J/mol·K)
    NA: 6.022e23,      // bilangan Avogadro
    sigma: 5.67e-8,    // konstanta Stefan-Boltzmann
    rho_air: 1.225,    // densitas udara (kg/m³)
    rho_water: 1000    // densitas air (kg/m³)
};

const PHYSICS_CATEGORIES = [
    { id: 'mekanika', name: 'Mekanika', icon: '⚙️', color: '#ff4444', desc: 'Kinematika, Dinamika, Energi, Momentum' },
    { id: 'termodinamika', name: 'Termodinamika', icon: '🔥', color: '#ff8800', desc: 'Gas, Kalor, Mesin Kalor' },
    { id: 'listrik', name: 'Listrik & Magnet', icon: '⚡', color: '#ffcc00', desc: 'Rangkaian, Medan, Induksi' },
    { id: 'gelombang', name: 'Gelombang & Optik', icon: '🌊', color: '#44aaff', desc: 'Interferensi, Lensa, Doppler' },
    { id: 'modern', name: 'Fisika Modern', icon: '⚛️', color: '#aa44ff', desc: 'Relativitas, Kuantum, Nuklir' },
    { id: 'fluida', name: 'Fluida', icon: '💧', color: '#00ccff', desc: 'Statis & Dinamis' }
];

let currentPhysicsCategory = 'mekanika';

function showPhysicsSection() {
    document.getElementById('back-to-menu-btn').classList.remove('hidden');
    document.getElementById('main-menu').classList.add('hidden');
    const contentArea = document.getElementById('content-area');
    contentArea.classList.remove('hidden');
    document.getElementById('section-title').innerText = 'FISIKA - Advanced Engine';
    document.querySelector('.calc-layout').style.display = 'none';

    const dashboardHTML = `
        <div class="chem-dashboard" id="physics-dashboard">
            <div class="physics-header-banner">
                <div class="physics-header-icon">🔬</div>
                <div>
                    <div class="physics-header-title">JARVIS PHYSICS ENGINE</div>
                    <div class="physics-header-sub">6 Cabang Utama • 30+ Kalkulator • Step-by-Step</div>
                </div>
            </div>
            
            <div class="physics-sidebar-layout">
                <div class="physics-sidebar" id="physics-sidebar">
                    ${PHYSICS_CATEGORIES.map(cat => `
                        <div class="physics-sidebar-item ${cat.id === currentPhysicsCategory ? 'active' : ''}" 
                             onclick="showPhysicsCategory('${cat.id}')" 
                             data-cat="${cat.id}">
                            <div class="psi-icon" style="color:${cat.color}">${cat.icon}</div>
                            <div class="psi-info">
                                <div class="psi-name">${cat.name}</div>
                                <div class="psi-desc">${cat.desc}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="physics-content" id="physics-content">
                    <!-- Content will be injected here -->
                </div>
            </div>
        </div>
    `;

    contentArea.insertAdjacentHTML('beforeend', dashboardHTML);
    setTimeout(() => showPhysicsCategory(currentPhysicsCategory), 100);
}

function showPhysicsCategory(catId) {
    currentPhysicsCategory = catId;

  
    document.querySelectorAll('.physics-sidebar-item').forEach(el => {
        el.classList.toggle('active', el.dataset.cat === catId);
    });

    const content = document.getElementById('physics-content');
    if (!content) return;

    const cat = PHYSICS_CATEGORIES.find(c => c.id === catId);

    let html = `
        <div class="physics-category-header" style="border-left-color:${cat.color}">
            <div class="pch-icon" style="background:${cat.color}20;color:${cat.color}">${cat.icon}</div>
            <div>
                <div class="pch-title">${cat.name}</div>
                <div class="pch-desc">${cat.desc}</div>
            </div>
        </div>
        <div class="physics-calculator-grid">
    `;

    switch (catId) {
        case 'mekanika': html += renderMekanikaCalculators(); break;
        case 'termodinamika': html += renderTermodinamikaCalculators(); break;
        case 'listrik': html += renderListrikCalculators(); break;
        case 'gelombang': html += renderGelombangCalculators(); break;
        case 'modern': html += renderModernCalculators(); break;
        case 'fluida': html += renderFluidaCalculators(); break;
    }

    html += `</div>`;
    content.innerHTML = html;
    content.scrollTop = 0;
}

// ==========================================
// CABANG 1: MEKANIKA
// ==========================================
function renderMekanikaCalculators() {
    return `
        ${renderPhysCard('mek-glb', '🚗', 'GLB (Gerak Lurus Beraturan)', 'v = s/t', `
            <div class="phys-input-group"><label>Jarak (s) - meter</label><input type="number" class="phys-input" id="mek-glb-s" placeholder="100"></div>
            <div class="phys-input-group"><label>Waktu (t) - detik</label><input type="number" class="phys-input" id="mek-glb-t" placeholder="10"></div>
        `, 'calcGLB')}
        
        ${renderPhysCard('mek-glbb', '🏎️', 'GLBB (Gerak Lurus Berubah Beraturan)', 'v = v₀ + at', `
            <div class="phys-input-group"><label>Kecepatan Awal v₀ (m/s)</label><input type="number" class="phys-input" id="mek-glbb-v0" placeholder="0"></div>
            <div class="phys-input-group"><label>Percepatan a (m/s²)</label><input type="number" class="phys-input" id="mek-glbb-a" placeholder="2"></div>
            <div class="phys-input-group"><label>Waktu t (detik)</label><input type="number" class="phys-input" id="mek-glbb-t" placeholder="5"></div>
        `, 'calcGLBB')}
        
        ${renderPhysCard('mek-parabola', '🎯', 'Gerak Parabola (Proyektile)', 'h_max, R, t_total', `
            <div class="phys-input-group"><label>Kecepatan Awal v₀ (m/s)</label><input type="number" class="phys-input" id="mek-par-v0" placeholder="20"></div>
            <div class="phys-input-group"><label>Sudut θ (derajat)</label><input type="number" class="phys-input" id="mek-par-angle" placeholder="45"></div>
        `, 'calcParabola')}
        
        ${renderPhysCard('mek-newton', '🍎', 'Hukum Newton II', 'F = m × a', `
            <div class="phys-input-group"><label>Massa m (kg)</label><input type="number" class="phys-input" id="mek-n-m" placeholder="10"></div>
            <div class="phys-input-group"><label>Percepatan a (m/s²)</label><input type="number" class="phys-input" id="mek-n-a" placeholder="9.8"></div>
        `, 'calcNewton')}
        
        ${renderPhysCard('mek-energi', '⚡', 'Energi Kinetik & Potensial', 'EK = ½mv² | EP = mgh', `
            <div class="phys-input-group"><label>Massa m (kg)</label><input type="number" class="phys-input" id="mek-e-m" placeholder="5"></div>
            <div class="phys-input-group"><label>Kecepatan v (m/s)</label><input type="number" class="phys-input" id="mek-e-v" placeholder="10"></div>
            <div class="phys-input-group"><label>Ketinggian h (m)</label><input type="number" class="phys-input" id="mek-e-h" placeholder="20"></div>
        `, 'calcEnergi')}
        
        ${renderPhysCard('mek-momentum', '💥', 'Momentum & Tumbukan', 'p = mv | m₁v₁+m₂v₂', `
            <div class="phys-input-group"><label>Massa 1 m₁ (kg)</label><input type="number" class="phys-input" id="mek-mom-m1" placeholder="2"></div>
            <div class="phys-input-group"><label>Kecepatan 1 v₁ (m/s)</label><input type="number" class="phys-input" id="mek-mom-v1" placeholder="5"></div>
            <div class="phys-input-group"><label>Massa 2 m₂ (kg)</label><input type="number" class="phys-input" id="mek-mom-m2" placeholder="3"></div>
            <div class="phys-input-group"><label>Kecepatan 2 v₂ (m/s)</label><input type="number" class="phys-input" id="mek-mom-v2" placeholder="-2"></div>
        `, 'calcMomentum')}
    `;
}

// ==========================================
// CABANG 2: TERMODINAMIKA
// ==========================================
function renderTermodinamikaCalculators() {
    return `
        ${renderPhysCard('ter-ideal', '🌡️', 'Hukum Gas Ideal', 'PV = nRT', `
            <div class="phys-input-group"><label>Tekanan P (atm) - kosongkan untuk hitung</label><input type="number" class="phys-input" id="ter-id-p" placeholder="1"></div>
            <div class="phys-input-group"><label>Volume V (L)</label><input type="number" class="phys-input" id="ter-id-v" placeholder="22.4"></div>
            <div class="phys-input-group"><label>Mol n</label><input type="number" class="phys-input" id="ter-id-n" placeholder="1"></div>
            <div class="phys-input-group"><label>Suhu T (K)</label><input type="number" class="phys-input" id="ter-id-t" placeholder="273"></div>
        `, 'calcGasIdeal')}
        
        ${renderPhysCard('ter-boyle', '📊', 'Hukum Boyle', 'P₁V₁ = P₂V₂', `
            <div class="phys-input-group"><label>P₁ (atm)</label><input type="number" class="phys-input" id="ter-b-p1" placeholder="1"></div>
            <div class="phys-input-group"><label>V₁ (L)</label><input type="number" class="phys-input" id="ter-b-v1" placeholder="10"></div>
            <div class="phys-input-group"><label>P₂ (atm)</label><input type="number" class="phys-input" id="ter-b-p2" placeholder="2"></div>
        `, 'calcBoyle')}
        
        ${renderPhysCard('ter-kalor', '🔥', 'Azas Black (Kalor)', 'Q = mcΔT', `
            <div class="phys-input-group"><label>Massa m (kg)</label><input type="number" class="phys-input" id="ter-k-m" placeholder="1"></div>
            <div class="phys-input-group"><label>Kalor Jenis c (J/kg·K)</label><input type="number" class="phys-input" id="ter-k-c" placeholder="4200"></div>
            <div class="phys-input-group"><label>ΔT (K atau °C)</label><input type="number" class="phys-input" id="ter-k-dt" placeholder="50"></div>
        `, 'calcKalor')}
        
        ${renderPhysCard('ter-carnot', '⚙️', 'Efisiensi Mesin Carnot', 'η = 1 - T₂/T₁', `
            <div class="phys-input-group"><label>Suhu Tinggi T₁ (K)</label><input type="number" class="phys-input" id="ter-c-t1" placeholder="600"></div>
            <div class="phys-input-group"><label>Suhu Rendah T₂ (K)</label><input type="number" class="phys-input" id="ter-c-t2" placeholder="300"></div>
        `, 'calcCarnot')}
        
        ${renderPhysCard('ter-entropi', '🌀', 'Perubahan Entropi', 'ΔS = Q/T', `
            <div class="phys-input-group"><label>Kalor Q (Joule)</label><input type="number" class="phys-input" id="ter-e-q" placeholder="1000"></div>
            <div class="phys-input-group"><label>Suhu T (K)</label><input type="number" class="phys-input" id="ter-e-t" placeholder="300"></div>
        `, 'calcEntropi')}
    `;
}

// ==========================================
// CABANG 3: LISTRIK & MAGNET
// ==========================================
function renderListrikCalculators() {
    return `
        ${renderPhysCard('lis-ohm', '🔌', 'Hukum Ohm', 'V = I × R', `
            <div class="phys-input-group"><label>Arus I (Ampere) - kosongkan untuk hitung</label><input type="number" class="phys-input" id="lis-oh-i" placeholder="2"></div>
            <div class="phys-input-group"><label>Hambatan R (Ohm)</label><input type="number" class="phys-input" id="lis-oh-r" placeholder="10"></div>
            <div class="phys-input-group"><label>Tegangan V (Volt)</label><input type="number" class="phys-input" id="lis-oh-v" placeholder=""></div>
        `, 'calcOhm')}
        
        ${renderPhysCard('lis-daya', '💡', 'Daya Listrik', 'P = V × I = I²R', `
            <div class="phys-input-group"><label>Tegangan V (Volt)</label><input type="number" class="phys-input" id="lis-d-v" placeholder="220"></div>
            <div class="phys-input-group"><label>Arus I (Ampere)</label><input type="number" class="phys-input" id="lis-d-i" placeholder="5"></div>
        `, 'calcDaya')}
        
        ${renderPhysCard('lis-coulomb', '⚡', 'Hukum Coulomb', 'F = k·q₁·q₂/r²', `
            <div class="phys-input-group"><label>Muatan q₁ (Coulomb)</label><input type="number" class="phys-input" id="lis-c-q1" placeholder="1e-6"></div>
            <div class="phys-input-group"><label>Muatan q₂ (Coulomb)</label><input type="number" class="phys-input" id="lis-c-q2" placeholder="2e-6"></div>
            <div class="phys-input-group"><label>Jarak r (meter)</label><input type="number" class="phys-input" id="lis-c-r" placeholder="0.1"></div>
        `, 'calcCoulomb')}
        
        ${renderPhysCard('lis-kap', '🔋', 'Kapasitor', 'C = Q/V | E = ½CV²', `
            <div class="phys-input-group"><label>Kapasitansi C (Farad)</label><input type="number" class="phys-input" id="lis-kp-c" placeholder="1e-6"></div>
            <div class="phys-input-group"><label>Tegangan V (Volt)</label><input type="number" class="phys-input" id="lis-kp-v" placeholder="12"></div>
        `, 'calcKapasitor')}
        
        ${renderPhysCard('lis-faraday', '🧲', 'Hukum Faraday (Induksi)', 'ε = -N·ΔΦ/Δt', `
            <div class="phys-input-group"><label>Jumlah Lilitan N</label><input type="number" class="phys-input" id="lis-f-n" placeholder="100"></div>
            <div class="phys-input-group"><label>Perubahan Fluks ΔΦ (Weber)</label><input type="number" class="phys-input" id="lis-f-dphi" placeholder="0.05"></div>
            <div class="phys-input-group"><label>Selang Waktu Δt (detik)</label><input type="number" class="phys-input" id="lis-f-dt" placeholder="0.1"></div>
        `, 'calcFaraday')}
    `;
}

// ==========================================
// CABANG 4: GELOMBANG & OPTIK
// ==========================================
function renderGelombangCalculators() {
    return `
        ${renderPhysCard('gel-cepat', '🌊', 'Cepat Rambat Gelombang', 'v = λ × f', `
            <div class="phys-input-group"><label>Panjang Gelombang λ (m)</label><input type="number" class="phys-input" id="gel-c-lam" placeholder="2"></div>
            <div class="phys-input-group"><label>Frekuensi f (Hz)</label><input type="number" class="phys-input" id="gel-c-f" placeholder="50"></div>
        `, 'calcCepatRambat')}
        
        ${renderPhysCard('gel-doppler', '🚑', 'Efek Doppler', 'f\' = f·(v±v₀)/(v±vₛ)', `
            <div class="phys-input-group"><label>Frekuensi Sumber f (Hz)</label><input type="number" class="phys-input" id="gel-d-f" placeholder="1000"></div>
            <div class="phys-input-group"><label>Cepat Rambat Bunyi v (m/s)</label><input type="number" class="phys-input" id="gel-d-v" placeholder="340"></div>
            <div class="phys-input-group"><label>Kecepatan Pendengar v₀ (m/s) [+mendekati]</label><input type="number" class="phys-input" id="gel-d-vo" placeholder="0"></div>
            <div class="phys-input-group"><label>Kecepatan Sumber vₛ (m/s) [+menjauhi]</label><input type="number" class="phys-input" id="gel-d-vs" placeholder="20"></div>
        `, 'calcDoppler')}
        
        ${renderPhysCard('gel-lensa', '🔍', 'Lensa Tipis', '1/f = 1/s + 1/s\'', `
            <div class="phys-input-group"><label>Jarak Benda s (cm)</label><input type="number" class="phys-input" id="gel-l-s" placeholder="30"></div>
            <div class="phys-input-group"><label>Jarak Fokus f (cm)</label><input type="number" class="phys-input" id="gel-l-f" placeholder="10"></div>
        `, 'calcLensa')}
        
        ${renderPhysCard('gel-young', '💡', 'Interferensi Celah Ganda Young', 'Δy = λ·L/d', `
            <div class="phys-input-group"><label>Panjang Gelombang λ (nm)</label><input type="number" class="phys-input" id="gel-y-lam" placeholder="500"></div>
            <div class="phys-input-group"><label>Jarak ke Layar L (m)</label><input type="number" class="phys-input" id="gel-y-l" placeholder="2"></div>
            <div class="phys-input-group"><label>Jarak Antar Celah d (mm)</label><input type="number" class="phys-input" id="gel-y-d" placeholder="0.5"></div>
        `, 'calcYoung')}
        
        ${renderPhysCard('gel-kisi', '🔬', 'Difraksi Kisi', 'd·sinθ = n·λ', `
            <div class="phys-input-group"><label>Jarak Kisi d (nm)</label><input type="number" class="phys-input" id="gel-k-d" placeholder="2000"></div>
            <div class="phys-input-group"><label>Panjang Gelombang λ (nm)</label><input type="number" class="phys-input" id="gel-k-lam" placeholder="500"></div>
            <div class="phys-input-group"><label>Orde n</label><input type="number" class="phys-input" id="gel-k-n" placeholder="1"></div>
        `, 'calcKisi')}
    `;
}

// ==========================================
// CABANG 5: FISIKA MODERN
// ==========================================
function renderModernCalculators() {
    return `
        ${renderPhysCard('mod-relwaktu', '⏱️', 'Dilatasi Waktu (Relativitas)', 't = t₀/√(1-v²/c²)', `
            <div class="phys-input-group"><label>Waktu Diam t₀ (detik)</label><input type="number" class="phys-input" id="mod-rw-t0" placeholder="10"></div>
            <div class="phys-input-group"><label>Kecepatan v (m/s)</label><input type="number" class="phys-input" id="mod-rw-v" placeholder="2e8"></div>
        `, 'calcDilatasiWaktu')}
        
        ${renderPhysCard('mod-relpanjang', '📏', 'Kontraksi Panjang', 'L = L₀·√(1-v²/c²)', `
            <div class="phys-input-group"><label>Panjang Diam L₀ (m)</label><input type="number" class="phys-input" id="mod-rl-l0" placeholder="100"></div>
            <div class="phys-input-group"><label>Kecepatan v (m/s)</label><input type="number" class="phys-input" id="mod-rl-v" placeholder="2e8"></div>
        `, 'calcKontraksiPanjang')}
        
        ${renderPhysCard('mod-emc', '💫', 'Kesetaraan Massa-Energi', 'E = mc²', `
            <div class="phys-input-group"><label>Massa m (kg)</label><input type="number" class="phys-input" id="mod-e-m" placeholder="1"></div>
        `, 'calcEMC2')}
        
        ${renderPhysCard('mod-debroglie', '🌌', 'Panjang Gelombang De Broglie', 'λ = h/(mv)', `
            <div class="phys-input-group"><label>Massa m (kg)</label><input type="number" class="phys-input" id="mod-db-m" placeholder="9.11e-31"></div>
            <div class="phys-input-group"><label>Kecepatan v (m/s)</label><input type="number" class="phys-input" id="mod-db-v" placeholder="1e6"></div>
        `, 'calcDeBroglie')}
        
        ${renderPhysCard('mod-foto', '☀️', 'Efek Fotolistrik', 'E = hf - W', `
            <div class="phys-input-group"><label>Panjang Gelombang foton λ (nm)</label><input type="number" class="phys-input" id="mod-ft-lam" placeholder="400"></div>
            <div class="phys-input-group"><label>Fungsi Kerja W (eV)</label><input type="number" class="phys-input" id="mod-ft-w" placeholder="2.3"></div>
        `, 'calcFotolistrik')}
        
        ${renderPhysCard('mod-peluruhan', '☢️', 'Peluruhan Radioaktif', 'N = N₀·(½)^(t/T½)', `
            <div class="phys-input-group"><label>Jumlah Awal N₀</label><input type="number" class="phys-input" id="mod-p-n0" placeholder="1000"></div>
            <div class="phys-input-group"><label>Waktu t (tahun)</label><input type="number" class="phys-input" id="mod-p-t" placeholder="10"></div>
            <div class="phys-input-group"><label>Waktu Paruh T½ (tahun)</label><input type="number" class="phys-input" id="mod-p-th" placeholder="5"></div>
        `, 'calcPeluruhan')}
    `;
}

// ==========================================
// CABANG 6: FLUIDA
// ==========================================
function renderFluidaCalculators() {
    return `
        ${renderPhysCard('flu-hidro', '🌊', 'Tekanan Hidrostatis', 'P = ρ·g·h', `
            <div class="phys-input-group"><label>Densitas ρ (kg/m³)</label><input type="number" class="phys-input" id="flu-h-rho" placeholder="1000"></div>
            <div class="phys-input-group"><label>Kedalaman h (m)</label><input type="number" class="phys-input" id="flu-h-h" placeholder="10"></div>
        `, 'calcHidrostat is')}
        
        ${renderPhysCard('flu-pascal', '⚖️', 'Hukum Pascal', 'F₁/A₁ = F₂/A₂', `
            <div class="phys-input-group"><label>Gaya 1 F₁ (N)</label><input type="number" class="phys-input" id="flu-p-f1" placeholder="100"></div>
            <div class="phys-input-group"><label>Luas 1 A₁ (m²)</label><input type="number" class="phys-input" id="flu-p-a1" placeholder="0.01"></div>
            <div class="phys-input-group"><label>Luas 2 A₂ (m²)</label><input type="number" class="phys-input" id="flu-p-a2" placeholder="0.1"></div>
        `, 'calcPascal')}
        
        ${renderPhysCard('flu-archimedes', '🚢', 'Hukum Archimedes (Gaya Apung)', 'Fₐ = ρ·g·V', `
            <div class="phys-input-group"><label>Densitas Fluida ρ (kg/m³)</label><input type="number" class="phys-input" id="flu-a-rho" placeholder="1000"></div>
            <div class="phys-input-group"><label>Volume Tenggelam V (m³)</label><input type="number" class="phys-input" id="flu-a-v" placeholder="0.5"></div>
        `, 'calcArchimedes')}
        
        ${renderPhysCard('flu-kontinuitas', '🚰', 'Persamaan Kontinuitas', 'A₁v₁ = A₂v₂', `
            <div class="phys-input-group"><label>Luas 1 A₁ (m²)</label><input type="number" class="phys-input" id="flu-k-a1" placeholder="0.01"></div>
            <div class="phys-input-group"><label>Kecepatan 1 v₁ (m/s)</label><input type="number" class="phys-input" id="flu-k-v1" placeholder="2"></div>
            <div class="phys-input-group"><label>Luas 2 A₂ (m²)</label><input type="number" class="phys-input" id="flu-k-a2" placeholder="0.005"></div>
        `, 'calcKontinuitas')}
        
        ${renderPhysCard('flu-bernoulli', '✈️', 'Hukum Bernoulli', 'P+½ρv²+ρgh = konstan', `
            <div class="phys-input-group"><label>Tekanan 1 P₁ (Pa)</label><input type="number" class="phys-input" id="flu-b-p1" placeholder="101325"></div>
            <div class="phys-input-group"><label>Kecepatan 1 v₁ (m/s)</label><input type="number" class="phys-input" id="flu-b-v1" placeholder="5"></div>
            <div class="phys-input-group"><label>Ketinggian 1 h₁ (m)</label><input type="number" class="phys-input" id="flu-b-h1" placeholder="0"></div>
            <div class="phys-input-group"><label>Kecepatan 2 v₂ (m/s)</label><input type="number" class="phys-input" id="flu-b-v2" placeholder="20"></div>
            <div class="phys-input-group"><label>Ketinggian 2 h₂ (m)</label><input type="number" class="phys-input" id="flu-b-h2" placeholder="10"></div>
            <div class="phys-input-group"><label>Densitas ρ (kg/m³)</label><input type="number" class="phys-input" id="flu-b-rho" placeholder="1000"></div>
        `, 'calcBernoulli')}
    `;
}

// ==========================================
// HELPER: Render Physics Calculator Card
// ==========================================
function renderPhysCard(id, icon, title, formula, inputsHtml, calcFn) {
    return `
        <div class="phys-card" id="card-${id}">
            <div class="phys-card-header">
                <div class="phys-card-icon">${icon}</div>
                <div class="phys-card-info">
                    <div class="phys-card-title">${title}</div>
                    <div class="phys-card-formula">${formula}</div>
                </div>
            </div>
            <div class="phys-card-body">
                ${inputsHtml}
                <button class="phys-btn" onclick="${calcFn}('${id}')">Hitung</button>
                <div class="phys-result" id="result-${id}">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

// ==========================================
// HELPER: Display Physics Result with Steps
// ==========================================
function showPhysResult(cardId, mainResult, steps) {
    const resultBox = document.getElementById(`result-${cardId}`);
    if (!resultBox) return;

    let html = `<div class="phys-main-result">${mainResult}</div>`;
    if (steps && steps.length > 0) {
        html += `<div class="phys-steps"><div class="phys-step-title">Langkah Perhitungan:</div>`;
        steps.forEach((s, i) => {
            html += `<div class="phys-step-item"><span class="phys-step-num">${i + 1}</span>${s}</div>`;
        });
        html += `</div>`;
    }
    resultBox.innerHTML = html;
}

function physErr(cardId, msg) {
    const resultBox = document.getElementById(`result-${cardId}`);
    if (resultBox) resultBox.innerHTML = `<span style="color:#ff4444;">⚠️ ${msg}</span>`;
}

const getPhys = (id) => { const el = document.getElementById(id); return el ? parseFloat(el.value) : NaN; };

// ==========================================
// KALKULATOR MEKANIKA
// ==========================================
function calcGLB(cardId) {
    const s = getPhys('mek-glb-s'), t = getPhys('mek-glb-t');
    if (isNaN(s) || isNaN(t) || t === 0) return physErr(cardId, 'Input tidak valid!');
    const v = s / t;
    showPhysResult(cardId, `v = ${v.toFixed(3)} m/s`, [
        `Rumus: v = s / t`,
        `v = ${s} / ${t}`,
        `<strong>v = ${v.toFixed(3)} m/s</strong>`
    ]);
}

function calcGLBB(cardId) {
    const v0 = getPhys('mek-glbb-v0'), a = getPhys('mek-glbb-a'), t = getPhys('mek-glbb-t');
    if (isNaN(v0) || isNaN(a) || isNaN(t)) return physErr(cardId, 'Input tidak valid!');
    const v = v0 + a * t;
    const s = v0 * t + 0.5 * a * t * t;
    showPhysResult(cardId, `v = ${v.toFixed(3)} m/s | s = ${s.toFixed(3)} m`, [
        `Rumus: v = v₀ + at`,
        `v = ${v0} + ${a}×${t} = <strong>${v.toFixed(3)} m/s</strong>`,
        `Rumus: s = v₀t + ½at²`,
        `s = ${v0}×${t} + ½×${a}×${t}² = <strong>${s.toFixed(3)} m</strong>`
    ]);
}

function calcParabola(cardId) {
    const v0 = getPhys('mek-par-v0'), angle = getPhys('mek-par-angle');
    if (isNaN(v0) || isNaN(angle)) return physErr(cardId, 'Input tidak valid!');
    const rad = angle * Math.PI / 180;
    const g = PHYSICS_CONSTANTS.g;
    const h_max = (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * g);
    const R = (v0 * v0 * Math.sin(2 * rad)) / g;
    const t_total = (2 * v0 * Math.sin(rad)) / g;
    showPhysResult(cardId, `h_max = ${h_max.toFixed(3)} m | R = ${R.toFixed(3)} m | t = ${t_total.toFixed(3)} s`, [
        `v₀ = ${v0} m/s, θ = ${angle}°`,
        `h_max = v₀²·sin²θ / 2g = ${h_max.toFixed(3)} m`,
        `R = v₀²·sin(2θ) / g = ${R.toFixed(3)} m`,
        `t_total = 2v₀·sinθ / g = ${t_total.toFixed(3)} s`
    ]);
}

function calcNewton(cardId) {
    const m = getPhys('mek-n-m'), a = getPhys('mek-n-a');
    if (isNaN(m) || isNaN(a)) return physErr(cardId, 'Input tidak valid!');
    const F = m * a;
    showPhysResult(cardId, `F = ${F.toFixed(3)} N`, [
        `Hukum Newton II: F = m × a`,
        `F = ${m} × ${a}`,
        `<strong>F = ${F.toFixed(3)} Newton</strong>`
    ]);
}

function calcEnergi(cardId) {
    const m = getPhys('mek-e-m'), v = getPhys('mek-e-v'), h = getPhys('mek-e-h');
    if (isNaN(m)) return physErr(cardId, 'Massa harus diisi!');
    const g = PHYSICS_CONSTANTS.g;
    let steps = [`Massa m = ${m} kg`];
    let resultParts = [];

    if (!isNaN(v)) {
        const EK = 0.5 * m * v * v;
        steps.push(`EK = ½mv² = ½×${m}×${v}² = ${EK.toFixed(3)} J`);
        resultParts.push(`EK = ${EK.toFixed(3)} J`);
    }
    if (!isNaN(h)) {
        const EP = m * g * h;
        steps.push(`EP = mgh = ${m}×${g}×${h} = ${EP.toFixed(3)} J`);
        resultParts.push(`EP = ${EP.toFixed(3)} J`);
    }
    if (!isNaN(v) && !isNaN(h)) {
        const EM = 0.5 * m * v * v + m * g * h;
        steps.push(`EM = EK + EP = ${EM.toFixed(3)} J`);
        resultParts.push(`EM = ${EM.toFixed(3)} J`);
    }
    if (resultParts.length === 0) return physErr(cardId, 'Isi minimal v atau h!');
    showPhysResult(cardId, resultParts.join(' | '), steps);
}

function calcMomentum(cardId) {
    const m1 = getPhys('mek-mom-m1'), v1 = getPhys('mek-mom-v1');
    const m2 = getPhys('mek-mom-m2'), v2 = getPhys('mek-mom-v2');
    if (isNaN(m1) || isNaN(v1) || isNaN(m2) || isNaN(v2)) return physErr(cardId, 'Input tidak valid!');
    const p1 = m1 * v1, p2 = m2 * v2;
    const p_total = p1 + p2;
    showPhysResult(cardId, `p_total = ${p_total.toFixed(3)} kg·m/s`, [
        `p₁ = m₁v₁ = ${m1}×${v1} = ${p1.toFixed(3)} kg·m/s`,
        `p₂ = m₂v₂ = ${m2}×${v2} = ${p2.toFixed(3)} kg·m/s`,
        `p_total = p₁ + p₂ = <strong>${p_total.toFixed(3)} kg·m/s</strong>`
    ]);
}

// ==========================================
// KALKULATOR TERMODINAMIKA
// ==========================================
function calcGasIdeal(cardId) {
    const P = document.getElementById('ter-id-p').value;
    const V = document.getElementById('ter-id-v').value;
    const n = document.getElementById('ter-id-n').value;
    const T = document.getElementById('ter-id-t').value;
    const R = 0.0821; // L·atm/(mol·K)
    const filled = [P, V, n, T].filter(v => v !== '').length;
    if (filled !== 3) return physErr(cardId, 'Isi tepat 3 nilai!');

    let result, unknown, steps = ['Rumus: PV = nRT (R = 0.0821 L·atm/mol·K)'];
    if (P === '') {
        const _V = parseFloat(V), _n = parseFloat(n), _T = parseFloat(T);
        if (_V === 0) return physErr(cardId, 'V tidak boleh 0');
        result = (_n * R * _T) / _V; unknown = 'P';
        steps.push(`P = nRT/V = (${_n}×0.0821×${_T})/${_V} = <strong>${result.toFixed(4)} atm</strong>`);
    } else if (V === '') {
        const _P = parseFloat(P), _n = parseFloat(n), _T = parseFloat(T);
        if (_P === 0) return physErr(cardId, 'P tidak boleh 0');
        result = (_n * R * _T) / _P; unknown = 'V';
        steps.push(`V = nRT/P = <strong>${result.toFixed(4)} L</strong>`);
    } else if (n === '') {
        const _P = parseFloat(P), _V = parseFloat(V), _T = parseFloat(T);
        if (_T === 0) return physErr(cardId, 'T tidak boleh 0');
        result = (_P * _V) / (R * _T); unknown = 'n';
        steps.push(`n = PV/RT = <strong>${result.toFixed(4)} mol</strong>`);
    } else {
        const _P = parseFloat(P), _V = parseFloat(V), _n = parseFloat(n);
        if (_n === 0) return physErr(cardId, 'n tidak boleh 0');
        result = (_P * _V) / (_n * R); unknown = 'T';
        steps.push(`T = PV/nR = <strong>${result.toFixed(4)} K</strong>`);
    }
    showPhysResult(cardId, `${unknown} = ${result.toFixed(4)}`, steps);
}

function calcBoyle(cardId) {
    const P1 = getPhys('ter-b-p1'), V1 = getPhys('ter-b-v1'), P2 = getPhys('ter-b-p2');
    if (isNaN(P1) || isNaN(V1) || isNaN(P2) || P2 === 0) return physErr(cardId, 'Input tidak valid!');
    const V2 = (P1 * V1) / P2;
    showPhysResult(cardId, `V₂ = ${V2.toFixed(4)} L`, [
        `Hukum Boyle: P₁V₁ = P₂V₂`,
        `V₂ = (P₁×V₁)/P₂ = (${P1}×${V1})/${P2}`,
        `<strong>V₂ = ${V2.toFixed(4)} L</strong>`
    ]);
}

function calcKalor(cardId) {
    const m = getPhys('ter-k-m'), c = getPhys('ter-k-c'), dt = getPhys('ter-k-dt');
    if (isNaN(m) || isNaN(c) || isNaN(dt)) return physErr(cardId, 'Input tidak valid!');
    const Q = m * c * dt;
    showPhysResult(cardId, `Q = ${Q.toFixed(2)} J`, [
        `Azas Black: Q = m × c × ΔT`,
        `Q = ${m} × ${c} × ${dt}`,
        `<strong>Q = ${Q.toFixed(2)} Joule</strong>`
    ]);
}

function calcCarnot(cardId) {
    const T1 = getPhys('ter-c-t1'), T2 = getPhys('ter-c-t2');
    if (isNaN(T1) || isNaN(T2) || T1 === 0 || T2 > T1) return physErr(cardId, 'T₁ harus > T₂!');
    const eta = (1 - T2 / T1) * 100;
    showPhysResult(cardId, `η = ${eta.toFixed(2)}%`, [
        `Efisiensi Carnot: η = 1 - T₂/T₁`,
        `η = 1 - ${T2}/${T1} = ${(1 - T2 / T1).toFixed(4)}`,
        `<strong>η = ${eta.toFixed(2)}%</strong>`
    ]);
}

function calcEntropi(cardId) {
    const Q = getPhys('ter-e-q'), T = getPhys('ter-e-t');
    if (isNaN(Q) || isNaN(T) || T === 0) return physErr(cardId, 'Input tidak valid!');
    const dS = Q / T;
    showPhysResult(cardId, `ΔS = ${dS.toFixed(4)} J/K`, [
        `ΔS = Q / T`,
        `ΔS = ${Q} / ${T}`,
        `<strong>ΔS = ${dS.toFixed(4)} J/K</strong>`
    ]);
}

// ==========================================
// KALKULATOR LISTRIK & MAGNET
// ==========================================
function calcOhm(cardId) {
    const I = document.getElementById('lis-oh-i').value;
    const R = document.getElementById('lis-oh-r').value;
    const V = document.getElementById('lis-oh-v').value;
    const filled = [I, R, V].filter(v => v !== '').length;
    if (filled !== 2) return physErr(cardId, 'Isi tepat 2 nilai!');

    let result, unknown, steps = ['Hukum Ohm: V = I × R'];
    if (V === '') {
        const _I = parseFloat(I), _R = parseFloat(R);
        result = _I * _R; unknown = 'V';
        steps.push(`V = ${_I} × ${_R} = <strong>${result.toFixed(4)} Volt</strong>`);
    } else if (I === '') {
        const _V = parseFloat(V), _R = parseFloat(R);
        if (_R === 0) return physErr(cardId, 'R tidak boleh 0');
        result = _V / _R; unknown = 'I';
        steps.push(`I = V/R = <strong>${result.toFixed(4)} Ampere</strong>`);
    } else {
        const _V = parseFloat(V), _I = parseFloat(I);
        if (_I === 0) return physErr(cardId, 'I tidak boleh 0');
        result = _V / _I; unknown = 'R';
        steps.push(`R = V/I = <strong>${result.toFixed(4)} Ohm</strong>`);
    }
    showPhysResult(cardId, `${unknown} = ${result.toFixed(4)}`, steps);
}

function calcDaya(cardId) {
    const V = getPhys('lis-d-v'), I = getPhys('lis-d-i');
    if (isNaN(V) || isNaN(I)) return physErr(cardId, 'Input tidak valid!');
    const P = V * I;
    showPhysResult(cardId, `P = ${P.toFixed(3)} Watt`, [
        `P = V × I`,
        `P = ${V} × ${I}`,
        `<strong>P = ${P.toFixed(3)} Watt</strong>`
    ]);
}

function calcCoulomb(cardId) {
    const q1 = getPhys('lis-c-q1'), q2 = getPhys('lis-c-q2'), r = getPhys('lis-c-r');
    if (isNaN(q1) || isNaN(q2) || isNaN(r) || r === 0) return physErr(cardId, 'Input tidak valid!');
    const k = PHYSICS_CONSTANTS.k;
    const F = k * Math.abs(q1) * Math.abs(q2) / (r * r);
    showPhysResult(cardId, `F = ${F.toExponential(4)} N`, [
        `Hukum Coulomb: F = k·|q₁|·|q₂|/r²`,
        `F = (8.99×10⁹) × ${Math.abs(q1)} × ${Math.abs(q2)} / ${r}²`,
        `<strong>F = ${F.toExponential(4)} N</strong>`
    ]);
}

function calcKapasitor(cardId) {
    const C = getPhys('lis-kp-c'), V = getPhys('lis-kp-v');
    if (isNaN(C) || isNaN(V)) return physErr(cardId, 'Input tidak valid!');
    const Q = C * V;
    const E = 0.5 * C * V * V;
    showPhysResult(cardId, `Q = ${Q.toExponential(4)} C | E = ${E.toExponential(4)} J`, [
        `Q = C × V = ${C} × ${V} = ${Q.toExponential(4)} C`,
        `E = ½CV² = ½ × ${C} × ${V}² = ${E.toExponential(4)} J`
    ]);
}

function calcFaraday(cardId) {
    const N = getPhys('lis-f-n'), dphi = getPhys('lis-f-dphi'), dt = getPhys('lis-f-dt');
    if (isNaN(N) || isNaN(dphi) || isNaN(dt) || dt === 0) return physErr(cardId, 'Input tidak valid!');
    const emf = Math.abs(N * dphi / dt);
    showPhysResult(cardId, `ε = ${emf.toFixed(4)} Volt`, [
        `Hukum Faraday: ε = N × |ΔΦ/Δt|`,
        `ε = ${N} × (${dphi}/${dt})`,
        `<strong>ε = ${emf.toFixed(4)} Volt</strong>`
    ]);
}

// ==========================================
// KALKULATOR GELOMBANG & OPTIK
// ==========================================
function calcCepatRambat(cardId) {
    const lam = getPhys('gel-c-lam'), f = getPhys('gel-c-f');
    if (isNaN(lam) || isNaN(f)) return physErr(cardId, 'Input tidak valid!');
    const v = lam * f;
    showPhysResult(cardId, `v = ${v.toFixed(3)} m/s`, [
        `v = λ × f`,
        `v = ${lam} × ${f}`,
        `<strong>v = ${v.toFixed(3)} m/s</strong>`
    ]);
}

function calcDoppler(cardId) {
    const f = getPhys('gel-d-f'), v = getPhys('gel-d-v');
    const vo = getPhys('gel-d-vo'), vs = getPhys('gel-d-vs');
    if (isNaN(f) || isNaN(v) || isNaN(vo) || isNaN(vs)) return physErr(cardId, 'Input tidak valid!');
    const v_denom = v + vs;
    if (v_denom === 0) return physErr(cardId, 'Pembagi nol!');
    const f_prime = f * (v + vo) / v_denom;
    showPhysResult(cardId, `f' = ${f_prime.toFixed(3)} Hz`, [
        `Efek Doppler: f' = f × (v + v₀)/(v + vₛ)`,
        `f' = ${f} × (${v} + ${vo})/(${v} + ${vs})`,
        `<strong>f' = ${f_prime.toFixed(3)} Hz</strong>`
    ]);
}

function calcLensa(cardId) {
    const s = getPhys('gel-l-s'), f = getPhys('gel-l-f');
    if (isNaN(s) || isNaN(f) || f === 0 || s === f) return physErr(cardId, 'Input tidak valid!');
    const s_inv = 1 / f - 1 / s;
    if (s_inv === 0) return physErr(cardId, 'Bayangan di tak hingga');
    const s_prime = 1 / s_inv;
    const M = -s_prime / s;
    showPhysResult(cardId, `s' = ${s_prime.toFixed(3)} cm | M = ${M.toFixed(3)}x`, [
        `1/f = 1/s + 1/s'`,
        `1/s' = 1/${f} - 1/${s} = ${s_inv.toFixed(5)}`,
        `s' = <strong>${s_prime.toFixed(3)} cm</strong>`,
        `Perbesaran M = -s'/s = ${M.toFixed(3)}x`
    ]);
}

function calcYoung(cardId) {
    const lam = getPhys('gel-y-lam'), L = getPhys('gel-y-l'), d = getPhys('gel-y-d');
    if (isNaN(lam) || isNaN(L) || isNaN(d) || d === 0) return physErr(cardId, 'Input tidak valid!');
    const lam_m = lam * 1e-9;
    const d_m = d * 1e-3;
    const dy = lam_m * L / d_m * 1000; // mm
    showPhysResult(cardId, `Δy = ${dy.toFixed(4)} mm`, [
        `Δy = λ·L/d`,
        `Δy = (${lam}×10⁻⁹ m × ${L} m) / (${d}×10⁻³ m)`,
        `<strong>Δy = ${dy.toFixed(4)} mm</strong>`
    ]);
}

function calcKisi(cardId) {
    const d = getPhys('gel-k-d'), lam = getPhys('gel-k-lam'), n = getPhys('gel-k-n');
    if (isNaN(d) || isNaN(lam) || isNaN(n) || d === 0) return physErr(cardId, 'Input tidak valid!');
    const sinTheta = n * lam / d;
    if (Math.abs(sinTheta) > 1) return physErr(cardId, 'sin θ > 1, orde tidak teramati!');
    const theta = Math.asin(sinTheta) * 180 / Math.PI;
    showPhysResult(cardId, `θ = ${theta.toFixed(3)}°`, [
        `d·sinθ = n·λ`,
        `sinθ = nλ/d = ${n}×${lam}/${d} = ${sinTheta.toFixed(5)}`,
        `<strong>θ = ${theta.toFixed(3)}°</strong>`
    ]);
}

// ==========================================
// KALKULATOR FISIKA MODERN
// ==========================================
function calcDilatasiWaktu(cardId) {
    const t0 = getPhys('mod-rw-t0'), v = getPhys('mod-rw-v');
    if (isNaN(t0) || isNaN(v)) return physErr(cardId, 'Input tidak valid!');
    const c = PHYSICS_CONSTANTS.c;
    const beta2 = (v * v) / (c * c);
    if (beta2 >= 1) return physErr(cardId, 'v harus < c!');
    const gamma = 1 / Math.sqrt(1 - beta2);
    const t = t0 * gamma;
    showPhysResult(cardId, `t = ${t.toFixed(6)} s (γ = ${gamma.toFixed(4)})`, [
        `β = v/c = ${v}/${c.toExponential(2)} = ${Math.sqrt(beta2).toFixed(6)}`,
        `γ = 1/√(1-β²) = ${gamma.toFixed(6)}`,
        `t = t₀ × γ = ${t0} × ${gamma.toFixed(4)}`,
        `<strong>t = ${t.toFixed(6)} s</strong>`
    ]);
}

function calcKontraksiPanjang(cardId) {
    const L0 = getPhys('mod-rl-l0'), v = getPhys('mod-rl-v');
    if (isNaN(L0) || isNaN(v)) return physErr(cardId, 'Input tidak valid!');
    const c = PHYSICS_CONSTANTS.c;
    const beta2 = (v * v) / (c * c);
    if (beta2 >= 1) return physErr(cardId, 'v harus < c!');
    const factor = Math.sqrt(1 - beta2);
    const L = L0 * factor;
    showPhysResult(cardId, `L = ${L.toFixed(6)} m`, [
        `L = L₀ × √(1 - v²/c²)`,
        `L = ${L0} × √(1 - ${(v / c).toFixed(6)}²)`,
        `L = ${L0} × ${factor.toFixed(6)}`,
        `<strong>L = ${L.toFixed(6)} m</strong>`
    ]);
}

function calcEMC2(cardId) {
    const m = getPhys('mod-e-m');
    if (isNaN(m)) return physErr(cardId, 'Massa harus diisi!');
    const c = PHYSICS_CONSTANTS.c;
    const E = m * c * c;
    const E_MeV = E / 1.602e-13;
    showPhysResult(cardId, `E = ${E.toExponential(4)} J (${E_MeV.toExponential(4)} MeV)`, [
        `E = mc²`,
        `E = ${m} × (3×10⁸)²`,
        `<strong>E = ${E.toExponential(4)} Joule</strong>`,
        `≈ ${E_MeV.toExponential(4)} MeV`
    ]);
}

function calcDeBroglie(cardId) {
    const m = getPhys('mod-db-m'), v = getPhys('mod-db-v');
    if (isNaN(m) || isNaN(v)) return physErr(cardId, 'Input tidak valid!');
    const h = PHYSICS_CONSTANTS.h;
    const lam = h / (m * v);
    const lam_nm = lam * 1e9;
    showPhysResult(cardId, `λ = ${lam.toExponential(4)} m (${lam_nm.toFixed(4)} nm)`, [
        `λ = h/(mv)`,
        `λ = 6.626×10⁻³⁴ / (${m} × ${v})`,
        `<strong>λ = ${lam.toExponential(4)} m</strong>`
    ]);
}

function calcFotolistrik(cardId) {
    const lam = getPhys('mod-ft-lam'), W = getPhys('mod-ft-w');
    if (isNaN(lam) || isNaN(W)) return physErr(cardId, 'Input tidak valid!');
    const h = PHYSICS_CONSTANTS.h;
    const c = PHYSICS_CONSTANTS.c;
    const lam_m = lam * 1e-9;
    const E_foton_J = h * c / lam_m;
    const E_foton_eV = E_foton_J / 1.602e-19;
    const EK = E_foton_eV - W;
    if (EK < 0) return physErr(cardId, `Energi foton (${E_foton_eV.toFixed(3)} eV) < Fungsi kerja (${W} eV). Tidak ada emisi!`);
    showPhysResult(cardId, `EK = ${EK.toFixed(4)} eV`, [
        `E_foton = hc/λ = ${E_foton_eV.toFixed(4)} eV`,
        `EK = E_foton - W = ${E_foton_eV.toFixed(4)} - ${W}`,
        `<strong>EK = ${EK.toFixed(4)} eV</strong>`
    ]);
}

function calcPeluruhan(cardId) {
    const N0 = getPhys('mod-p-n0'), t = getPhys('mod-p-t'), th = getPhys('mod-p-th');
    if (isNaN(N0) || isNaN(t) || isNaN(th) || th === 0) return physErr(cardId, 'Input tidak valid!');
    const n = t / th;
    const N = N0 * Math.pow(0.5, n);
    showPhysResult(cardId, `N = ${N.toFixed(4)}`, [
        `N = N₀ × (½)^(t/T½)`,
        `N = ${N0} × (½)^(${t}/${th})`,
        `N = ${N0} × (½)^${n.toFixed(4)}`,
        `<strong>N = ${N.toFixed(4)}</strong>`
    ]);
}

// ==========================================
// KALKULATOR FLUIDA
// ==========================================
function calcHidrostat(cardId) {
    const rho = getPhys('flu-h-rho'), h = getPhys('flu-h-h');
    if (isNaN(rho) || isNaN(h)) return physErr(cardId, 'Input tidak valid!');
    const g = PHYSICS_CONSTANTS.g;
    const P = rho * g * h;
    showPhysResult(cardId, `P = ${P.toFixed(2)} Pa (${(P / 1000).toFixed(3)} kPa)`, [
        `P = ρ × g × h`,
        `P = ${rho} × ${g} × ${h}`,
        `<strong>P = ${P.toFixed(2)} Pascal</strong>`
    ]);
}

function calcPascal(cardId) {
    const F1 = getPhys('flu-p-f1'), A1 = getPhys('flu-p-a1'), A2 = getPhys('flu-p-a2');
    if (isNaN(F1) || isNaN(A1) || isNaN(A2) || A1 === 0) return physErr(cardId, 'Input tidak valid!');
    const F2 = (F1 / A1) * A2;
    showPhysResult(cardId, `F₂ = ${F2.toFixed(3)} N`, [
        `Hukum Pascal: F₁/A₁ = F₂/A₂`,
        `F₂ = (F₁/A₁) × A₂ = (${F1}/${A1}) × ${A2}`,
        `<strong>F₂ = ${F2.toFixed(3)} N</strong>`
    ]);
}

function calcArchimedes(cardId) {
    const rho = getPhys('flu-a-rho'), V = getPhys('flu-a-v');
    if (isNaN(rho) || isNaN(V)) return physErr(cardId, 'Input tidak valid!');
    const g = PHYSICS_CONSTANTS.g;
    const Fa = rho * g * V;
    showPhysResult(cardId, `Fₐ = ${Fa.toFixed(3)} N`, [
        `Fₐ = ρ × g × V`,
        `Fₐ = ${rho} × ${g} × ${V}`,
        `<strong>Fₐ = ${Fa.toFixed(3)} Newton</strong>`
    ]);
}

function calcKontinuitas(cardId) {
    const A1 = getPhys('flu-k-a1'), v1 = getPhys('flu-k-v1'), A2 = getPhys('flu-k-a2');
    if (isNaN(A1) || isNaN(v1) || isNaN(A2) || A2 === 0) return physErr(cardId, 'Input tidak valid!');
    const v2 = (A1 * v1) / A2;
    const Q = A1 * v1;
    showPhysResult(cardId, `v₂ = ${v2.toFixed(4)} m/s | Q = ${Q.toFixed(4)} m³/s`, [
        `A₁v₁ = A₂v₂`,
        `v₂ = (A₁×v₁)/A₂ = (${A1}×${v1})/${A2}`,
        `<strong>v₂ = ${v2.toFixed(4)} m/s</strong>`,
        `Debit Q = A₁v₁ = ${Q.toFixed(4)} m³/s`
    ]);
}

function calcBernoulli(cardId) {
    const P1 = getPhys('flu-b-p1'), v1 = getPhys('flu-b-v1'), h1 = getPhys('flu-b-h1');
    const v2 = getPhys('flu-b-v2'), h2 = getPhys('flu-b-h2'), rho = getPhys('flu-b-rho');
    if ([P1, v1, h1, v2, h2, rho].some(isNaN)) return physErr(cardId, 'Input tidak valid!');
    const g = PHYSICS_CONSTANTS.g;
    const P2 = P1 + 0.5 * rho * (v1 * v1 - v2 * v2) + rho * g * (h1 - h2);
    showPhysResult(cardId, `P₂ = ${P2.toFixed(2)} Pa (${(P2 / 1000).toFixed(3)} kPa)`, [
        `P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂`,
        `P₂ = P₁ + ½ρ(v₁²-v₂²) + ρg(h₁-h₂)`,
        `P₂ = ${P1} + ½×${rho}×(${v1}²-${v2}²) + ${rho}×${g}×(${h1}-${h2})`,
        `<strong>P₂ = ${P2.toFixed(2)} Pa</strong>`
    ]);
}

// ==========================================
// CHEMISTRY SECTION - SIDEBAR LAYOUT (MATCHING PHYSICS)
// ==========================================
const CHEMISTRY_CATEGORIES = [
    { id: 'dasar', name: 'Dasar & Struktur', icon: '⚛️', color: '#ff4444', desc: 'Tabel Periodik, Atom, Massa Molar' },
    { id: 'stoikiometri', name: 'Stoikiometri', icon: '⚖️', color: '#ff8800', desc: 'Reaksi, Pereaksi Pembatas, Yield' },
    { id: 'gas', name: 'Gas & Larutan', icon: '🌡️', color: '#ffcc00', desc: 'Gas Ideal, Molaritas, pH, Buffer' },
    { id: 'termo', name: 'Termokimia', icon: '🔥', color: '#44aaff', desc: 'ΔG, ΔH, ΔS, Entalpi' },
    { id: 'elektro', name: 'Elektrokimia', icon: '⚡', color: '#aa44ff', desc: 'Sel Volta, Nernst, Redoks' },
    { id: 'kinetika', name: 'Kinetika & Empiris', icon: '🧬', color: '#00ccff', desc: 'Laju Reaksi, Rumus Empiris' }
];

let currentChemistryCategory = 'dasar';

// ==========================================
// HOTFIX: CHEMISTRY SECTION WITH PROPER 3D INIT
// ==========================================
function showChemistrySection() {
    document.getElementById('back-to-menu-btn').classList.remove('hidden');
    document.getElementById('main-menu').classList.add('hidden');
    const contentArea = document.getElementById('content-area');
    contentArea.classList.remove('hidden');
    document.getElementById('section-title').innerText = 'KIMIA - Advanced Engine';
    document.querySelector('.calc-layout').style.display = 'none';

    const dashboardHTML = `
        <div class="chem-dashboard" id="chemistry-dashboard">
            <div class="physics-header-banner">
                <div class="physics-header-icon">🧪</div>
                <div>
                    <div class="physics-header-title">JARVIS CHEMISTRY ENGINE</div>
                    <div class="physics-header-sub">6 Cabang Utama • 15+ Kalkulator • Step-by-Step</div>
                </div>
            </div>
            
            <div class="physics-sidebar-layout">
                <div class="physics-sidebar" id="chemistry-sidebar">
                    ${CHEMISTRY_CATEGORIES.map(cat => `
                        <div class="physics-sidebar-item ${cat.id === currentChemistryCategory ? 'active' : ''}" 
                             onclick="showChemistryCategory('${cat.id}')" 
                             data-cat="${cat.id}">
                            <div class="psi-icon" style="color:${cat.color}">${cat.icon}</div>
                            <div class="psi-info">
                                <div class="psi-name">${cat.name}</div>
                                <div class="psi-desc">${cat.desc}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="physics-content" id="chemistry-content">
                    <!-- Content will be injected here -->
                </div>
            </div>
        </div>
    `;

    contentArea.insertAdjacentHTML('beforeend', dashboardHTML);

   
    setTimeout(() => {
        showChemistryCategory(currentChemistryCategory);

      
        if (currentChemistryCategory === 'dasar') {
            setTimeout(() => {
                initAtomVisual();
                buildAtom(); 
            }, 200);
        }
    }, 100);
}

function showChemistryCategory(catId) {
    currentChemistryCategory = catId;

    document.querySelectorAll('#chemistry-sidebar .physics-sidebar-item').forEach(el => {
        el.classList.toggle('active', el.dataset.cat === catId);
    });

    const content = document.getElementById('chemistry-content');
    if (!content) return;

    const cat = CHEMISTRY_CATEGORIES.find(c => c.id === catId);

    let html = `
        <div class="physics-category-header" style="border-left-color:${cat.color}">
            <div class="pch-icon" style="background:${cat.color}20;color:${cat.color}">${cat.icon}</div>
            <div>
                <div class="pch-title">${cat.name}</div>
                <div class="pch-desc">${cat.desc}</div>
            </div>
        </div>
        <div class="physics-calculator-grid">
    `;

    switch (catId) {
        case 'dasar': html += renderChemDasarCalculators(); break;
        case 'stoikiometri': html += renderChemStoikiometriCalculators(); break;
        case 'gas': html += renderChemGasCalculators(); break;
        case 'termo': html += renderChemTermoCalculators(); break;
        case 'elektro': html += renderChemElektroCalculators(); break;
        case 'kinetika': html += renderChemKinetikaCalculators(); break;
    }

    html += `</div>`;
    content.innerHTML = html;
    content.scrollTop = 0;

  
    if (catId === 'dasar') {
        setTimeout(() => {
            initAtomVisual();
            buildAtom();

        
            renderMiniPeriodicTable();

       
            const searchInput = document.getElementById('chem-db-search');
            if (searchInput) {
                renderDatabaseItems(CHEMICAL_DATABASE);
                searchInput.addEventListener('input', (e) => {
                    const q = e.target.value.toLowerCase();
                    const filtered = CHEMICAL_DATABASE.filter(item =>
                        item.name.toLowerCase().includes(q) ||
                        item.formula.toLowerCase().includes(q) ||
                        item.category.toLowerCase().includes(q)
                    );
                    renderDatabaseItems(filtered);
                });
            }
        }, 150);
    }
}

// ==========================================
// HOTFIX v2: KATEGORI 1 - DASAR & STRUKTUR (SYMMETRIC LAYOUT)
// ==========================================
function renderChemDasarCalculators() {
    return `
        <!-- ATOM BUILDER - FULL WIDTH CARD -->
        <div class="chem-atom-builder-card">
            <div class="chem-card-header">
                <div class="chem-card-icon">⚛️</div>
                <div class="chem-card-info">
                    <div class="chem-card-title">Atomic Structure Builder</div>
                    <div class="chem-card-subtitle">Visualisasi 3D Struktur Atom + Data Referensi</div>
                </div>
            </div>
            
            <div class="chem-atom-layout">
                <!-- LEFT: Input + Data Reference -->
                <div class="chem-atom-controls">
                    <div class="chem-input-section">
                        <div class="chem-input-row">
                            <div class="chem-input-group">
                                <label style="color:#ff4444;">
                                    <span class="chem-label-icon">●</span> Proton
                                </label>
                                <input type="number" id="atom-protons" min="1" max="118" value="6" class="chem-input">
                            </div>
                            <div class="chem-input-group">
                                <label style="color:#4488ff;">
                                    <span class="chem-label-icon">●</span> Neutron
                                </label>
                                <input type="number" id="atom-neutrons" min="0" max="200" value="6" class="chem-input">
                            </div>
                        </div>
                        <button class="chem-btn-primary" onclick="buildAtom()">
                            🔬 Bangun Atom
                        </button>
                    </div>
                    
                    <!-- DATA REFERENCE TABLE -->
                    <div class="chem-data-reference" id="atom-info">
                        <div class="chem-data-placeholder">
                            <div class="chem-data-icon">⚛️</div>
                            <div>Data referensi atom akan muncul di sini</div>
                        </div>
                    </div>
                </div>
                
                <!-- RIGHT: 3D Visualization -->
                <div class="chem-atom-visual">
                    <canvas id="atom-visual-canvas"></canvas>
                    <div class="chem-visual-hint">
                        <span>🖱️</span> Drag untuk memutar visualisasi
                    </div>
                </div>
            </div>
        </div>
        
        <!-- PERIODIC TABLE - FULL WIDTH -->
        <div class="chem-periodic-card">
            <div class="chem-card-header">
                <div class="chem-card-icon">🔬</div>
                <div class="chem-card-info">
                    <div class="chem-card-title">Tabel Periodik Interaktif</div>
                    <div class="chem-card-subtitle">118 Unsur • Klik untuk detail lengkap</div>
                </div>
                <button class="chem-btn-expand" onclick="openPeriodicTable()" title="Perbesar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <polyline points="9 21 3 21 3 15"></polyline>
                        <line x1="21" y1="3" x2="14" y2="10"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                    </svg>
                </button>
            </div>
            <div class="chem-periodic-grid-wrapper">
                <div class="mini-periodic-grid" id="mini-periodic-grid"></div>
            </div>
        </div>
        
        <!-- SYMMETRIC CALCULATOR GRID - 2 KOLOM SEJAJAR -->
        <div class="chem-calc-symmetric-grid">
            <!-- Molar Mass Calculator -->
            <div class="chem-calc-card chem-calc-half">
                <div class="chem-calc-header">
                    <div class="chem-calc-icon">⚖️</div>
                    <div class="chem-calc-title">Molar Mass Calculator</div>
                </div>
                <div class="chem-calc-body">
                    <div class="chem-calc-input-group">
                        <label>Rumus Kimia</label>
                        <input type="text" class="chem-calc-input" id="molar-formula" placeholder="Cth: H2O, C6H12O6">
                    </div>
                    <button class="chem-calc-btn" onclick="calculateMolarMass()">Hitung Massa Molar</button>
                    <div class="chem-calc-result" id="molar-result">
                        <div class="chem-result-placeholder">Hasil akan muncul di sini...</div>
                    </div>
                </div>
            </div>
            
            <!-- Mol ⇄ Mass Converter -->
            <div class="chem-calc-card chem-calc-half">
                <div class="chem-calc-header">
                    <div class="chem-calc-icon">🔄</div>
                    <div class="chem-calc-title">Mol ⇄ Mass Converter</div>
                </div>
                <div class="chem-calc-body">
                    <div class="chem-calc-input-group">
                        <label>Mode</label>
                        <select class="chem-calc-input" id="conv-mode" onchange="updateConvModeUI()">
                            <option value="mol-to-gram">Mol → Gram</option>
                            <option value="gram-to-mol">Gram → Mol</option>
                        </select>
                    </div>
                    <div class="chem-calc-input-group">
                        <label>Rumus Kimia (Opsional)</label>
                        <input type="text" class="chem-calc-input" id="conv-formula" placeholder="H2O" oninput="autoFillMolarMass()">
                        <div class="chem-input-hint" id="molar-source-hint"></div>
                    </div>
                    <div class="chem-calc-input-group">
                        <label id="conv-value-label">Jumlah Mol (n)</label>
                        <input type="number" class="chem-calc-input" id="conv-value" placeholder="0.00" step="0.01">
                    </div>
                    <div class="chem-calc-input-group">
                        <label>Massa Molar (g/mol)</label>
                        <input type="number" class="chem-calc-input" id="conv-molar-mass" placeholder="0.00" step="0.01">
                    </div>
                    <button class="chem-calc-btn" onclick="convertMoleMass()">Konversi</button>
                    <div class="chem-calc-result" id="conv-result">
                        <div class="chem-result-placeholder">Hasil konversi...</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ==========================================
// KATEGORI 2: STOIKIOMETRI
// ==========================================
function renderChemStoikiometriCalculators() {
    return `
        ${renderPhysCard('chem-stoich', '⚗️', 'Stoichiometry Calculator', 'Gram ↔ Mol ↔ Ratio', `
            <div class="phys-input-group"><label>Persamaan Reaksi</label><input type="text" class="phys-input" id="stoich-equation" placeholder="2H2 + O2 -> 2H2O"></div>
            <div class="phys-input-group"><label>Zat Diketahui (Rumus)</label><input type="text" class="phys-input" id="stoich-known" placeholder="H2"></div>
            <div class="phys-input-group"><label>Nilai Diketahui</label><input type="number" class="phys-input" id="stoich-value" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Satuan Diketahui</label><select class="phys-input" id="stoich-unit-in"><option value="mol">Mol</option><option value="gram">Gram</option></select></div>
            <div class="phys-input-group"><label>Zat Dicari (Rumus)</label><input type="text" class="phys-input" id="stoich-target" placeholder="H2O"></div>
            <div class="phys-input-group"><label>Satuan Hasil</label><select class="phys-input" id="stoich-unit-out"><option value="mol">Mol</option><option value="gram">Gram</option></select></div>
        `, 'calculateStoichiometry')}
        
        ${renderPhysCard('chem-limit', '🎯', 'Limiting Reagent', 'Auto-detect pereaksi pembatas', `
            <div class="phys-input-group"><label>Persamaan Reaksi</label><input type="text" class="phys-input" id="limit-equation" placeholder="2H2 + O2 -> 2H2O"></div>
            <div class="phys-input-group"><label>Zat A (Rumus)</label><input type="text" class="phys-input" id="limit-a" placeholder="H2"></div>
            <div class="phys-input-group"><label>Jumlah Zat A (mol)</label><input type="number" class="phys-input" id="limit-a-mol" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Zat B (Rumus)</label><input type="text" class="phys-input" id="limit-b" placeholder="O2"></div>
            <div class="phys-input-group"><label>Jumlah Zat B (mol)</label><input type="number" class="phys-input" id="limit-b-mol" placeholder="0.00" step="0.01"></div>
        `, 'calculateLimitingReagent')}
        
        ${renderPhysCard('chem-yield', '📊', 'Percent Yield', 'Efisiensi reaksi', `
            <div class="phys-input-group"><label>Hasil Teoritis</label><input type="number" class="phys-input" id="yield-theo" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Hasil Aktual</label><input type="number" class="phys-input" id="yield-actual" placeholder="0.00" step="0.01"></div>
        `, 'calculatePercentYield')}
        
        ${renderPhysCard('chem-ratio', '⚖️', 'Reaction Ratio', 'Koefisien reaksi', `
            <div class="phys-input-group"><label>Koefisien Zat A</label><input type="number" class="phys-input" id="ratio-coef-a" value="2"></div>
            <div class="phys-input-group"><label>Koefisien Zat B</label><input type="number" class="phys-input" id="ratio-coef-b" value="1"></div>
            <div class="phys-input-group"><label>Mol Zat A</label><input type="number" class="phys-input" id="ratio-mol-a" value="4"></div>
        `, 'calculateRatio')}
    `;
}

// ==========================================
// KATEGORI 3: GAS & LARUTAN
// ==========================================
function renderChemGasCalculators() {
    return `
        ${renderPhysCard('chem-gas', '🌡️', 'Ideal Gas Law', 'PV = nRT', `
            <div class="phys-input-group"><label>Tekanan P (atm) - kosongkan untuk hitung</label><input type="number" class="phys-input" id="gas-p" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Volume V (L)</label><input type="number" class="phys-input" id="gas-v" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Mol n</label><input type="number" class="phys-input" id="gas-n" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Suhu T (Kelvin)</label><input type="number" class="phys-input" id="gas-t" placeholder="0.00" step="0.01"></div>
            <div style="font-size:10px;color:var(--text-muted);">* Isi 3 nilai, kosongkan 1 yang ingin dihitung</div>
        `, 'calculateIdealGas')}
        
        ${renderPhysCard('chem-mol', '🧪', 'Molarity & Dilution', 'M = mol/V | M₁V₁ = M₂V₂', `
            <div class="phys-input-group"><label>Mode</label><select class="phys-input" id="mol-dil-mode" onchange="updateMolDilUI()"><option value="molarity">Hitung Molaritas (M = mol/V)</option><option value="mol-from-m">Mol dari Molaritas (mol = M×V)</option><option value="dilution">Pengenceran (M₁V₁ = M₂V₂)</option></select></div>
            <div id="mol-dil-molarity-inputs"><div class="phys-input-group"><label>Mol Zat Terlarut</label><input type="number" class="phys-input" id="md-mol" placeholder="0.00" step="0.01"></div><div class="phys-input-group"><label>Volume Larutan (L)</label><input type="number" class="phys-input" id="md-vol" placeholder="0.00" step="0.01"></div></div>
            <div id="mol-dil-mol-from-m-inputs" style="display:none;"><div class="phys-input-group"><label>Molaritas (M)</label><input type="number" class="phys-input" id="md-m" placeholder="0.00" step="0.01"></div><div class="phys-input-group"><label>Volume (L)</label><input type="number" class="phys-input" id="md-vol2" placeholder="0.00" step="0.01"></div></div>
            <div id="mol-dil-dilution-inputs" style="display:none;"><div class="phys-input-group"><label>M₁ (Molaritas Awal)</label><input type="number" class="phys-input" id="md-m1" placeholder="0.00" step="0.01"></div><div class="phys-input-group"><label>V₁ (Volume Awal)</label><input type="number" class="phys-input" id="md-v1" placeholder="0.00" step="0.01"></div><div class="phys-input-group"><label>M₂ (Molaritas Akhir)</label><input type="number" class="phys-input" id="md-m2" placeholder="0.00" step="0.01"></div><div class="phys-input-group"><label>V₂ (Volume Akhir)</label><input type="number" class="phys-input" id="md-v2" placeholder="0.00" step="0.01"></div><div style="font-size:10px;color:var(--text-muted);">* Kosongkan 1 nilai yang ingin dihitung</div></div>
        `, 'calculateMolarityDilution')}
        
        ${renderPhysCard('chem-ph', '💧', 'pH Calculator', 'pH = -log[H⁺]', `
            <div class="phys-input-group"><label>Mode</label><select class="phys-input" id="ph-mode" onchange="updatepHUI()"><option value="h-to-ph">[H⁺] ke pH</option><option value="ph-to-h">pH ke [H⁺]</option><option value="oh-to-ph">[OH⁻] ke pH</option></select></div>
            <div id="ph-input-h" class="phys-input-group"><label>Konsentrasi H⁺ (M)</label><input type="number" class="phys-input" id="ph-val-h" placeholder="0.00" step="0.0001"></div>
            <div id="ph-input-ph" class="phys-input-group" style="display:none;"><label>Nilai pH</label><input type="number" class="phys-input" id="ph-val-ph" placeholder="0.00" step="0.01"></div>
            <div id="ph-input-oh" class="phys-input-group" style="display:none;"><label>Konsentrasi OH⁻ (M)</label><input type="number" class="phys-input" id="ph-val-oh" placeholder="0.00" step="0.0001"></div>
        `, 'calculatepH')}
        
        ${renderPhysCard('chem-buffer', '🧪', 'Buffer Solution', 'pH = pKa + log([A⁻]/[HA])', `
            <div class="phys-input-group"><label>Mode</label><select class="phys-input" id="buffer-mode" onchange="updateBufferUI()"><option value="ph">Hitung pH Buffer</option><option value="pka">Hitung pKa</option><option value="ratio">Hitung Rasio [A⁻]/[HA]</option></select></div>
            <div id="buffer-ka-inputs"><div class="phys-input-group"><label>Ka (Konstanta Asam)</label><input type="number" class="phys-input" id="buffer-ka" placeholder="1.8e-5" step="0.0001"></div></div>
            <div id="buffer-ph-inputs" class="phys-input-group" style="display:none;"><label>Nilai pH</label><input type="number" class="phys-input" id="buffer-ph" placeholder="7.00" step="0.01"></div>
            <div id="buffer-conc-inputs"><div class="phys-input-group"><label>Konsentrasi Asam [HA] (M)</label><input type="number" class="phys-input" id="buffer-ha" placeholder="0.1" step="0.01"></div><div class="phys-input-group"><label>Konsentrasi Basa Konjugat [A⁻] (M)</label><input type="number" class="phys-input" id="buffer-a" placeholder="0.1" step="0.01"></div></div>
        `, 'calculateBufferSolution')}
    `;
}

// ==========================================
// KATEGORI 4: TERMOKIMIA
// ==========================================
function renderChemTermoCalculators() {
    return `
        ${renderPhysCard('chem-thermo', '🔥', 'Thermochemistry', 'ΔG = ΔH - TΔS', `
            <div class="phys-input-group"><label>Mode</label><select class="phys-input" id="thermo-mode" onchange="updateThermoUI()"><option value="delta-g">Hitung ΔG (Reaksi Umum)</option><option value="delta-h">Hitung ΔH (Reaksi Umum)</option><option value="delta-h-phase">Hitung ΔH (Perubahan Fasa/Kesetimbangan)</option><option value="delta-s">Hitung ΔS</option></select></div>
            <div id="thermo-delta-h-inputs"><div class="phys-input-group"><label>ΔH (kJ/mol)</label><input type="number" class="phys-input" id="thermo-dh" placeholder="-285.8" step="0.1"></div></div>
            <div id="thermo-delta-g-inputs"><div class="phys-input-group"><label>ΔG (kJ/mol)</label><input type="number" class="phys-input" id="thermo-dg" placeholder="-237.1" step="0.1"></div></div>
            <div id="thermo-delta-s-inputs"><div class="phys-input-group"><label>ΔS (J/mol·K)</label><input type="number" class="phys-input" id="thermo-ds" placeholder="69.9" step="0.1"></div></div>
            <div id="thermo-temp-inputs"><div class="phys-input-group"><label>Suhu T (Kelvin)</label><input type="number" class="phys-input" id="thermo-t" placeholder="298" step="1"></div></div>
        `, 'calculateThermochemistry')}
    `;
}

// ==========================================
// KATEGORI 5: ELEKTROKIMIA
// ==========================================
function renderChemElektroCalculators() {
    return `
        ${renderPhysCard('chem-electro', '⚡', 'Electrochemistry', 'E = E° - (RT/nF)lnQ', `
            <div class="phys-input-group"><label>Potensial Standar E° (V)</label><input type="number" class="phys-input" id="electro-e0" placeholder="1.10" step="0.01"></div>
            <div class="phys-input-group"><label>Jumlah Elektron (n)</label><input type="number" class="phys-input" id="electro-n" placeholder="2" step="1"></div>
            <div class="phys-input-group"><label>Quotient Reaksi (Q)</label><input type="number" class="phys-input" id="electro-q" placeholder="1.0" step="0.01"></div>
            <div class="phys-input-group"><label>Suhu T (Kelvin)</label><input type="number" class="phys-input" id="electro-t" placeholder="298" step="1"></div>
        `, 'calculateElectrochemistry')}
    `;
}

// ==========================================
// KATEGORI 6: KINETIKA & EMPIRIS
// ==========================================
function renderChemKinetikaCalculators() {
    return `
        ${renderPhysCard('chem-rate', '⚡', 'Reaction Rate', 'Laju = -Δ[A]/Δt', `
            <div class="phys-input-group"><label>Konsentrasi Awal [A]₀ (M)</label><input type="number" class="phys-input" id="rate-a0" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Konsentrasi Akhir [A]ₜ (M)</label><input type="number" class="phys-input" id="rate-at" placeholder="0.00" step="0.01"></div>
            <div class="phys-input-group"><label>Waktu (detik)</label><input type="number" class="phys-input" id="rate-t" placeholder="0.00" step="0.1"></div>
        `, 'calculateReactionRate')}
        
        ${renderPhysCard('chem-empirical', '🧬', 'Empirical Formula', 'Dari % Komposisi', `
            <div class="phys-input-group"><label>Data (Format: Simbol Massa% per baris)</label><textarea class="phys-input" id="emp-data" rows="4" placeholder="C 40&#10;H 6.7&#10;O 53.3" style="resize:vertical;"></textarea></div>
            <div class="phys-input-group"><label>Massa Molar Senyawa (g/mol) - Opsional</label><input type="number" class="phys-input" id="emp-molar" placeholder="Kosongkan jika hanya empiris"></div>
        `, 'calculateEmpirical')}
        
        <div class="phys-card" style="grid-column: 1 / -1;">
            <div class="phys-card-header">
                <div class="phys-card-icon">📚</div>
                <div class="phys-card-info">
                    <div class="phys-card-title">Chemical Formula Database</div>
                    <div class="phys-card-formula">${CHEMICAL_DATABASE.length} senyawa tersedia</div>
                </div>
            </div>
            <div class="phys-card-body">
                <input type="text" class="phys-input" id="chem-db-search" placeholder="Cari senyawa (nama/rumus/kategori)..." style="margin-bottom:12px;">
                <div class="chem-db-grid" id="chem-db-grid"></div>
            </div>
        </div>
    `;
}
// ==========================================
// ATOMIC STRUCTURE BUILDER LOGIC
// ==========================================
function calculateElectronConfiguration(electrons) {
    const shells = []; let remaining = electrons;
    for (let i = 0; i < SHELL_CAPACITY.length && remaining > 0; i++) {
        const shellElectrons = Math.min(remaining, SHELL_CAPACITY[i]);
        shells.push({ name: SHELL_NAMES[i], electrons: shellElectrons, capacity: SHELL_CAPACITY[i] });
        remaining -= shellElectrons;
    }
    return shells;
}
function buildAtom() {
    const protons = parseInt(document.getElementById('atom-protons').value);
    const neutrons = parseInt(document.getElementById('atom-neutrons').value);
    if (!protons || protons < 1 || protons > 118) { showChatMessage('bot', 'Jumlah proton harus antara 1-118!'); return; }
    if (!neutrons || neutrons < 0) { showChatMessage('bot', 'Jumlah neutron harus 0 atau lebih!'); return; }
    const electrons = protons;
    const massNumber = protons + neutrons;
    const element = ELEMENT_DATABASE[protons] || { symbol: '?', name: 'Unknown', mass: massNumber };
    const shells = calculateElectronConfiguration(electrons);

    const infoDiv = document.getElementById('atom-info');
    infoDiv.innerHTML = `
    <div style="padding:12px;">
        <div style="text-align:center; margin-bottom:12px;">
            <div style="font-size:32px; font-weight:700; color:var(--text-primary);">${element.symbol}</div>
            <div style="font-size:14px; color:var(--text-secondary);">${element.name}</div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12px;">
            <div style="background:var(--bg-input); padding:8px; border-radius:6px;"><div style="color:var(--text-muted); font-size:10px;">Proton</div><div style="font-weight:600; color:#ff4444;">${protons}</div></div>
            <div style="background:var(--bg-input); padding:8px; border-radius:6px;"><div style="color:var(--text-muted); font-size:10px;">Neutron</div><div style="font-weight:600; color:#4488ff;">${neutrons}</div></div>
            <div style="background:var(--bg-input); padding:8px; border-radius:6px;"><div style="color:var(--text-muted); font-size:10px;">Elektron</div><div style="font-weight:600; color:#ffcc00;">${electrons}</div></div>
            <div style="background:var(--bg-input); padding:8px; border-radius:6px;"><div style="color:var(--text-muted); font-size:10px;">Nomor Massa</div><div style="font-weight:600;">${massNumber}</div></div>
        </div>
        <div style="margin-top:12px; font-size:11px; color:var(--text-secondary);">
            <div style="font-weight:600; margin-bottom:4px;">Konfigurasi Elektron:</div>
            ${shells.map(s => `${s.name}: ${s.electrons}/${s.capacity}`).join(' | ')}
        </div>
    </div>
`;
    updateAtomVisual(protons, neutrons, electrons, shells);
}
// ==========================================
// ATOMIC STRUCTURE 3D VISUALIZATION
// ==========================================
function initAtomVisual() {
    const canvas = document.getElementById('atom-visual-canvas');
    if (!canvas) return;
    const container = canvas.parentElement;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (atomRenderer) { atomRenderer.dispose(); cancelAnimationFrame(atomAnimId); }

    atomScene = new THREE.Scene();
    atomScene.background = new THREE.Color(0x000000);
    atomCamera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    atomCamera.position.set(0, 20, 0);
    atomCamera.lookAt(0, 0, 0);

    atomRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    atomRenderer.setSize(w, h);
    atomRenderer.setPixelRatio(window.devicePixelRatio);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); atomScene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8); dirLight.position.set(5, 5, 5); atomScene.add(dirLight);

    buildAtom();

    function animate() {
        atomAnimId = requestAnimationFrame(animate);
        if (atomScene) atomScene.rotation.y += 0.003;
        atomRenderer.render(atomScene, atomCamera);
    }
    animate();
}
function updateAtomVisual(protons, neutrons, electrons, shells) {
    if (!atomScene) return;
    if (atomNucleus) atomScene.remove(atomNucleus);
    atomShells.forEach(s => atomScene.remove(s));
    atomElectrons.forEach(e => atomScene.remove(e));
    atomShells = []; atomElectrons = [];
    atomNucleus = new THREE.Group();
    const nucleonRadius = 0.3;
    const nucleonGeo = new THREE.SphereGeometry(nucleonRadius, 16, 16);
    const protonMat = new THREE.MeshPhongMaterial({ color: 0xff4444, emissive: 0x440000 });
    const neutronMat = new THREE.MeshPhongMaterial({ color: 0x4488ff, emissive: 0x000044 });

    const totalNucleons = protons + neutrons;
    const clusterRadius = Math.pow(totalNucleons, 1 / 3) * nucleonRadius * 0.8;

    for (let i = 0; i < totalNucleons; i++) {
        const isProton = i < protons;
        const mesh = new THREE.Mesh(nucleonGeo, isProton ? protonMat : neutronMat);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = clusterRadius * Math.cbrt(Math.random());
        mesh.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
        atomNucleus.add(mesh);
    }
    atomScene.add(atomNucleus);

    const shellColors = [0x00ffff, 0x00ff88, 0x88ff00, 0xffff00, 0xff8800, 0xff0088, 0x8800ff];
    const electronGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const electronMat = new THREE.MeshPhongMaterial({ color: 0xffcc00, emissive: 0x443300 });

    shells.forEach((shell, shellIndex) => {
        const shellRadius = 3 + shellIndex * 2;
        const shellColor = shellColors[shellIndex % shellColors.length];

        const torusGeo = new THREE.TorusGeometry(shellRadius, 0.05, 8, 64);
        const torusMat = new THREE.MeshBasicMaterial({ color: shellColor, transparent: true, opacity: 0.3 });
        const shellMesh = new THREE.Mesh(torusGeo, torusMat);
        shellMesh.rotation.x = Math.PI / 2;
        atomScene.add(shellMesh);
        atomShells.push(shellMesh);

        const electronsInShell = shell.electrons;
        const angleStep = (Math.PI * 2) / electronsInShell;

        for (let i = 0; i < electronsInShell; i++) {
            const electron = new THREE.Mesh(electronGeo, electronMat);
            const angle = i * angleStep;
            electron.position.set(Math.cos(angle) * shellRadius, 0, Math.sin(angle) * shellRadius);
            electron.userData = { shellRadius, angle, speed: 0.02 + shellIndex * 0.01 };
            atomScene.add(electron);
            atomElectrons.push(electron);
        }
    });

    function animateElectrons() {
        atomElectrons.forEach(electron => {
            const data = electron.userData;
            data.angle += data.speed;
            electron.position.x = Math.cos(data.angle) * data.shellRadius;
            electron.position.z = Math.sin(data.angle) * data.shellRadius;
        });
        requestAnimationFrame(animateElectrons);
    }
    animateElectrons();
}
// ==========================================
// PERIODIC TABLE DATA & MODALS
// ==========================================
const RAW_ELEMENTS = [
    "1,H,Hydrogen,nonmetal,1,1,Gas", "2,He,Helium,noble,18,1,Gas",
    "7,N,Nitrogen,nonmetal,15,2,Gas", "8,O,Oxygen,nonmetal,16,2,Gas", "9,F,Fluorine,halogen,17,2,Gas", "10,Ne,Neon,noble,18,2,Gas",
    "17,Cl,Chlorine,halogen,17,3,Gas", "18,Ar,Argon,noble,18,3,Gas",
    "36,Kr,Krypton,noble,18,4,Gas", "54,Xe,Xenon,noble,18,5,Gas", "86,Rn,Radon,noble,18,6,Gas",
    "35,Br,Bromine,halogen,17,4,Liquid", "80,Hg,Mercury,transition,12,6,Liquid",
    "3,Li,Lithium,alkali,1,2,Solid", "4,Be,Beryllium,alkaline,2,2,Solid", "5,B,Boron,metalloid,13,2,Solid", "6,C,Carbon,nonmetal,14,2,Solid",
    "11,Na,Sodium,alkali,1,3,Solid", "12,Mg,Magnesium,alkaline,2,3,Solid", "13,Al,Aluminium,post-transition,13,3,Solid", "14,Si,Silicon,metalloid,14,3,Solid", "15,P,Phosphorus,nonmetal,15,3,Solid", "16,S,Sulfur,nonmetal,16,3,Solid",
    "19,K,Potassium,alkali,1,4,Solid", "20,Ca,Calcium,alkaline,2,4,Solid", "21,Sc,Scandium,transition,3,4,Solid", "22,Ti,Titanium,transition,4,4,Solid", "23,V,Vanadium,transition,5,4,Solid", "24,Cr,Chromium,transition,6,4,Solid", "25,Mn,Manganese,transition,7,4,Solid", "26,Fe,Iron,transition,8,4,Solid", "27,Co,Cobalt,transition,9,4,Solid", "28,Ni,Nickel,transition,10,4,Solid", "29,Cu,Copper,transition,11,4,Solid", "30,Zn,Zinc,transition,12,4,Solid", "31,Ga,Gallium,post-transition,13,4,Solid", "32,Ge,Germanium,metalloid,14,4,Solid", "33,As,Arsenic,metalloid,15,4,Solid", "34,Se,Selenium,nonmetal,16,4,Solid",
    "37,Rb,Rubidium,alkali,1,5,Solid", "38,Sr,Strontium,alkaline,2,5,Solid", "39,Y,Yttrium,transition,3,5,Solid", "40,Zr,Zirconium,transition,4,5,Solid", "41,Nb,Niobium,transition,5,5,Solid", "42,Mo,Molybdenum,transition,6,5,Solid", "43,Tc,Technetium,transition,7,5,Solid", "44,Ru,Ruthenium,transition,8,5,Solid", "45,Rh,Rhodium,transition,9,5,Solid", "46,Pd,Palladium,transition,10,5,Solid", "47,Ag,Silver,transition,11,5,Solid", "48,Cd,Cadmium,transition,12,5,Solid", "49,In,Indium,post-transition,13,5,Solid", "50,Sn,Tin,post-transition,14,5,Solid", "51,Sb,Antimony,metalloid,15,5,Solid", "52,Te,Tellurium,metalloid,16,5,Solid", "53,I,Iodine,halogen,17,5,Solid",
    "55,Cs,Cesium,alkali,1,6,Solid", "56,Ba,Barium,alkaline,2,6,Solid", "72,Hf,Hafnium,transition,4,6,Solid", "73,Ta,Tantalum,transition,5,6,Solid", "74,W,Tungsten,transition,6,6,Solid", "75,Re,Rhenium,transition,7,6,Solid", "76,Os,Osmium,transition,8,6,Solid", "77,Ir,Iridium,transition,9,6,Solid", "78,Pt,Platinum,transition,10,6,Solid", "79,Au,Gold,transition,11,6,Solid", "81,Tl,Thallium,post-transition,13,6,Solid", "82,Pb,Lead,post-transition,14,6,Solid", "83,Bi,Bismuth,post-transition,15,6,Solid", "84,Po,Polonium,post-transition,16,6,Solid", "85,At,Astatine,halogen,17,6,Solid",
    "87,Fr,Francium,alkali,1,7,Solid", "88,Ra,Radium,alkaline,2,7,Solid", "104,Rf,Rutherfordium,transition,4,7,Solid", "105,Db,Dubnium,transition,5,7,Solid", "106,Sg,Seaborgium,transition,6,7,Solid", "107,Bh,Bohrium,transition,7,7,Solid", "108,Hs,Hassium,transition,8,7,Solid", "109,Mt,Meitnerium,transition,9,7,Solid", "110,Ds,Darmstadtium,transition,10,7,Solid", "111,Rg,Roentgenium,transition,11,7,Solid", "112,Cn,Copernicium,transition,12,7,Solid", "113,Nh,Nihonium,post-transition,13,7,Solid", "114,Fl,Flerovium,post-transition,14,7,Solid", "115,Mc,Moscovium,post-transition,15,7,Solid", "116,Lv,Livermorium,post-transition,16,7,Solid", "117,Ts,Tennessine,halogen,17,7,Solid", "118,Og,Oganesson,noble,18,7,Solid",
    "57,La,Lanthanum,lanthanide,4,8,Solid", "58,Ce,Cerium,lanthanide,5,8,Solid", "59,Pr,Praseodymium,lanthanide,6,8,Solid", "60,Nd,Neodymium,lanthanide,7,8,Solid", "61,Pm,Promethium,lanthanide,8,8,Solid", "62,Sm,Samarium,lanthanide,9,8,Solid", "63,Eu,Europium,lanthanide,10,8,Solid", "64,Gd,Gadolinium,lanthanide,11,8,Solid", "65,Tb,Terbium,lanthanide,12,8,Solid", "66,Dy,Dysprosium,lanthanide,13,8,Solid", "67,Ho,Holmium,lanthanide,14,8,Solid", "68,Er,Erbium,lanthanide,15,8,Solid", "69,Tm,Thulium,lanthanide,16,8,Solid", "70,Yb,Ytterbium,lanthanide,17,8,Solid", "71,Lu,Lutetium,lanthanide,18,8,Solid",
    "89,Ac,Actinium,actinide,4,9,Solid", "90,Th,Thorium,actinide,5,9,Solid", "91,Pa,Protactinium,actinide,6,9,Solid", "92,U,Uranium,actinide,7,9,Solid", "93,Np,Neptunium,actinide,8,9,Solid", "94,Pu,Plutonium,actinide,9,9,Solid", "95,Am,Americium,actinide,10,9,Solid", "96,Cm,Curium,actinide,11,9,Solid", "97,Bk,Berkelium,actinide,12,9,Solid", "98,Cf,Californium,actinide,13,9,Solid", "99,Es,Einsteinium,actinide,14,9,Solid", "100,Fm,Fermium,actinide,15,9,Solid", "101,Md,Mendelevium,actinide,16,9,Solid", "102,No,Nobelium,actinide,17,9,Solid", "103,Lr,Lawrencium,actinide,18,9,Solid"
];
const ALL_ELEMENTS = RAW_ELEMENTS.map(raw => {
    const [number, symbol, name, category, group, period, phase] = raw.split(',');
    return {
        number: parseInt(number), symbol: symbol, name: name, category: category,
        group: parseInt(group), period: parseInt(period), phase: phase || 'Solid',
        mass: 'N/A', config: 'N/A',
        desc: `${name} (${symbol}) adalah unsur kimia dengan nomor atom ${number}.`
    };
});
function createCell(el, isMini = false) {
    const cell = document.createElement('div');
    cell.className = isMini ? `mini-cell cat-${el.category}` : `element-cell cat-${el.category}`;
    cell.style.gridColumn = el.group; cell.style.gridRow = el.period;
    cell.innerHTML = `<span class="${isMini ? 'mc-number' : 'atomic-number'}">${el.number}</span><span class="${isMini ? 'mc-symbol' : 'symbol'}">${el.symbol}</span>${!isMini ? `<span class="name">${el.name}</span>` : ''}`;
    if (!isMini) cell.onclick = () => showElementDetail(el);
    return cell;
}
function renderMiniPeriodicTable() {
    const grid = document.getElementById('mini-periodic-grid'); if (!grid) return;
    grid.innerHTML = ''; grid.style.display = 'grid'; grid.style.gridTemplateColumns = 'repeat(18, 1fr)'; grid.style.gridTemplateRows = 'repeat(9, 1fr)'; grid.style.gap = '2px';
    const p1 = document.createElement('div'); p1.className = 'mini-cell'; p1.style.gridColumn = '3'; p1.style.gridRow = '6'; p1.innerHTML = '<span class="mc-number">57-71</span><span class="mc-symbol">⬇</span>'; p1.style.opacity = '0.5'; grid.appendChild(p1);
    const p2 = document.createElement('div'); p2.className = 'mini-cell'; p2.style.gridColumn = '3'; p2.style.gridRow = '7'; p2.innerHTML = '<span class="mc-number">89-103</span><span class="mc-symbol">⬇</span>'; p2.style.opacity = '0.5'; grid.appendChild(p2);
    ALL_ELEMENTS.forEach(el => grid.appendChild(createCell(el, true)));
}
function openPeriodicTable() {
    const modal = document.getElementById('periodic-table-modal'); const grid = document.getElementById('periodic-table-grid'); grid.innerHTML = '';
    grid.style.display = 'grid'; grid.style.gridTemplateColumns = 'repeat(18, 1fr)'; grid.style.gridTemplateRows = 'repeat(9, 1fr)'; grid.style.gap = '4px';
    const p1 = document.createElement('div'); p1.className = 'element-cell'; p1.style.gridColumn = '3'; p1.style.gridRow = '6'; p1.innerHTML = '<span class="atomic-number">57-71</span><span class="symbol">⬇</span><span class="name">Lanthanides</span>'; p1.style.opacity = '0.5'; grid.appendChild(p1);
    const p2 = document.createElement('div'); p2.className = 'element-cell'; p2.style.gridColumn = '3'; p2.style.gridRow = '7'; p2.innerHTML = '<span class="atomic-number">89-103</span><span class="symbol">⬇</span><span class="name">Actinides</span>'; p2.style.opacity = '0.5'; grid.appendChild(p2);
    ALL_ELEMENTS.forEach(el => grid.appendChild(createCell(el, false)));
    modal.classList.remove('hidden');
}
function closePeriodicTable() { document.getElementById('periodic-table-modal').classList.add('hidden'); }
// ==========================================
// FUNGSI DETAIL UNSUR
// ==========================================
function showElementDetail(el) {
    const elementData = ELEMENT_DATABASE[el.number] || { mass: 'N/A', protons: el.number, neutrons: 0 };
    document.getElementById('element-symbol-display').textContent = el.symbol;
    document.getElementById('element-name-display').textContent = el.name;
    document.getElementById('element-category-display').textContent = el.category.replace('-', ' ');
    document.getElementById('element-number').textContent = el.number;
    document.getElementById('element-mass').textContent = elementData.mass + ' u';
    document.getElementById('element-protons').textContent = elementData.protons;
    document.getElementById('element-neutrons').textContent = elementData.neutrons;
    document.getElementById('element-group').textContent = el.group > 0 ? el.group : '-';
    document.getElementById('element-period').textContent = el.period <= 7 ? el.period : '-';
    document.getElementById('element-config').textContent = el.config;
    document.getElementById('element-phase').textContent = el.phase;
    document.getElementById('element-desc').textContent = el.desc;
    document.getElementById('element-detail-modal').classList.remove('hidden');
}
function closeElementDetail() { document.getElementById('element-detail-modal').classList.add('hidden'); }
// ==========================================
// OLD CALCULATOR FUNCTIONS (UNCHANGED)
// ==========================================
const mkInput = (id, label, placeholder, type = 'number') => `<div class="input-group"><label>${label}</label><input type="${type}" id="${id}" placeholder="${placeholder || ''}"></div>`;
const mkSelect = (id, label, options) => `<div class="input-group"><label>${label}</label><select id="${id}">${options.map(o => `<option value="${o.v}">${o.l}</option>`).join('')}</select></div>`;
const mkBtn = (fnName, text = 'Hitung') => `<button class="btn-calc" onclick="${fnName}()">${text}</button>`;
let calcExpression = '';
function renderBasic() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();

  
    document.getElementById('dynamic-inputs').innerHTML = `<div class="calc-buttons-wrapper"><div class="calc-buttons"><button class="btn-calc-func" onclick="calcClear()">clr</button><button class="btn-calc-func" onclick="calcDelete()">DEL</button><button class="btn-calc-func" onclick="calcInput('(')">(</button><button class="btn-calc-op" onclick="calcInput('/')">÷</button><button class="btn-calc-num" onclick="calcInput('7')">7</button><button class="btn-calc-num" onclick="calcInput('8')">8</button><button class="btn-calc-num" onclick="calcInput('9')">9</button><button class="btn-calc-op" onclick="calcInput('*')">×</button><button class="btn-calc-num" onclick="calcInput('4')">4</button><button class="btn-calc-num" onclick="calcInput('5')">5</button><button class="btn-calc-num" onclick="calcInput('6')">6</button><button class="btn-calc-op" onclick="calcInput('-')">−</button><button class="btn-calc-num" onclick="calcInput('1')">1</button><button class="btn-calc-num" onclick="calcInput('2')">2</button><button class="btn-calc-num" onclick="calcInput('3')">3</button><button class="btn-calc-op" onclick="calcInput('+')">+</button><button class="btn-calc-num" onclick="calcInput('0')">0</button><button class="btn-calc-num" onclick="calcInput('.')">.</button><button class="btn-calc-func" onclick="calcInput(')')">)</button><button class="btn-calc-eq" onclick="calcCalculate()">=</button></div></div>`;
}
function calcInput(value) { calcExpression += value; document.getElementById('result-value').textContent = calcExpression || '0'; }
function calcClear() { calcExpression = ''; document.getElementById('result-value').textContent = '0'; }
function calcDelete() { calcExpression = calcExpression.slice(0, -1); document.getElementById('result-value').textContent = calcExpression || '0'; }
function calcCalculate() {
    if (!calcExpression) return;
    try { const result = Function('"use strict"; return (' + calcExpression + ')')(); if (!isFinite(result)) throw new Error(); const formattedResult = typeof result === 'number' && !Number.isInteger(result) ? parseFloat(result.toPrecision(10)).toLocaleString('id-ID') : result.toLocaleString('id-ID'); let steps = isLearningMode ? [`Ekspresi: ${calcExpression}`, `Hitung sesuai urutan operasi`, `Hasil: ${formattedResult}`] : []; document.getElementById('result-value').textContent = formattedResult; setResult(formattedResult, steps); saveToHistory('Operasi Dasar', formattedResult); } catch (e) { document.getElementById('result-value').textContent = 'Error'; }
}

// ==========================================
// PERSEN & PECAHAN LENGKAP
// ==========================================
let currentPercentTab = 'konversi';

function renderPercent() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const tabs = [
        { id: 'konversi', label: 'Konversi' },
        { id: 'pecahan', label: 'Operasi Pecahan' },
        { id: 'persen', label: 'Operasi Persen' }
    ];
    container.innerHTML = `
        <div class="percent-dashboard">
            <div class="percent-header-banner">
                <div class="percent-header-icon">%</div>
                <div class="percent-header-info">
                    <div class="percent-header-title">PERSEN & PECAHAN</div>
                    <div class="percent-header-sub">Konversi • Operasi Pecahan • Operasi Persen</div>
                </div>
                <div class="percent-header-chip">a/b × 100%</div>
            </div>
            <div class="percent-tabs">
                ${tabs.map(t => `
                    <button type="button"
                            class="percent-tab-btn ${t.id === currentPercentTab ? 'active' : ''}"
                            data-tab="${t.id}">
                        ${t.label}
                    </button>
                `).join('')}
            </div>
            <div id="percent-content">
                ${getPercentTabHTML()}
            </div>
        </div>
    `;
    // ✅ FIX BUG TAB: addEventListener, bukan onclick inline
    container.querySelectorAll('.percent-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchPercentTab(btn.dataset.tab);
        });
    });
    if (currentPercentTab === 'konversi') updatePercentConversionFields();
    if (currentPercentTab === 'persen') updatePercentOperationFields();
}

function switchPercentTab(tab) {
    currentPercentTab = tab;
    const content = document.getElementById('percent-content');
    if (content) content.innerHTML = getPercentTabHTML();
    document.querySelectorAll('.percent-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    if (tab === 'konversi') updatePercentConversionFields();
    if (tab === 'persen') updatePercentOperationFields();
}

function getPercentTabHTML() {
    if (currentPercentTab === 'konversi') {
        return `
            <div class="percent-card">
                <div class="percent-card-header">
                    <div class="percent-card-icon">🔄</div>
                    <div class="percent-card-info">
                        <div class="percent-card-title">Konversi Pecahan & Persen</div>
                        <div class="percent-card-formula">a/b ⇄ desimal ⇄ %</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Jenis Konversi</label>
                    <select id="pct-conv-type" onchange="updatePercentConversionFields()">
                        <option value="frac-to-dec">Pecahan → Desimal</option>
                        <option value="frac-to-percent">Pecahan → Persen</option>
                        <option value="frac-to-mixed">Pecahan → Pecahan Campuran</option>
                        <option value="frac-to-simple">Pecahan → Pecahan Sederhana</option>
                        <option value="frac-to-ratio">Pecahan → Perbandingan</option>
                        <option value="mixed-to-frac">Pecahan Campuran → Pecahan Biasa</option>
                        <option value="mixed-to-dec">Pecahan Campuran → Desimal</option>
                        <option value="mixed-to-percent">Pecahan Campuran → Persen</option>
                        <option value="mixed-to-ratio">Pecahan Campuran → Perbandingan</option>
                        <option value="dec-to-frac">Desimal → Pecahan</option>
                        <option value="dec-to-percent">Desimal → Persen</option>
                        <option value="dec-to-mixed">Desimal → Pecahan Campuran</option>
                        <option value="percent-to-frac">Persen → Pecahan</option>
                        <option value="percent-to-dec">Persen → Desimal</option>
                        <option value="percent-to-mixed">Persen → Pecahan Campuran</option>
                        <option value="percent-to-ratio">Persen → Perbandingan</option>
                    </select>
                </div>
                <div id="pct-conv-fields"></div>
                <button class="btn-calc" onclick="calcPercentConversion()">Hitung</button>
                <div class="percent-note">
                    Format yang didukung:<br>
                    <span class="percent-example">3/4</span>
                    <span class="percent-example">-5/6</span>
                    <span class="percent-example">1 2/3</span>
                    <span class="percent-example">0,75 atau 0.75</span>
                    <span class="percent-example">75%</span><br><br>
                    Catatan: desimal berulang seperti 0,333 akan dianggap 333/1000. Jika ingin 1/3, tulis langsung 1/3.
                </div>
            </div>
        `;
    }
    if (currentPercentTab === 'pecahan') {
        return `
            <div class="percent-card">
                <div class="percent-card-header">
                    <div class="percent-card-icon">➗</div>
                    <div class="percent-card-info">
                        <div class="percent-card-title">Operasi Pecahan</div>
                        <div class="percent-card-formula">a/b ±×÷ c/d</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Operasi</label>
                    <select id="frac-op">
                        <option value="add">Penjumlahan (+)</option>
                        <option value="sub">Pengurangan (−)</option>
                        <option value="mul">Perkalian (×)</option>
                        <option value="div">Pembagian (÷)</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Pecahan A</label>
                    <input type="text" id="frac-a" placeholder="3/4 atau 1 2/3">
                </div>
                <div class="input-group">
                    <label>Pecahan B</label>
                    <input type="text" id="frac-b" placeholder="2/5">
                </div>
                <button class="btn-calc" onclick="calcFractionOperation()">Hitung</button>
                <div class="percent-note">
                    Contoh:<br>
                    <span class="percent-example">3/4 + 2/5</span>
                    <span class="percent-example">1 2/3 × 3/4</span>
                    <span class="percent-example">7/3 ÷ 2</span><br><br>
                    Hasil akan ditampilkan sebagai pecahan sederhana, pecahan campuran, desimal, dan persen.
                </div>
            </div>
        `;
    }
    if (currentPercentTab === 'persen') {
        return `
            <div class="percent-card">
                <div class="percent-card-header">
                    <div class="percent-card-icon">💯</div>
                    <div class="percent-card-info">
                        <div class="percent-card-title">Operasi Persen</div>
                        <div class="percent-card-formula">A% × B</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Jenis Operasi Persen</label>
                    <select id="pct-op-mode" onchange="updatePercentOperationFields()">
                        <option value="p-of">A% dari B</option>
                        <option value="a-of-b">A berapa % dari B</option>
                        <option value="increase">B + A%</option>
                        <option value="decrease">B - A%</option>
                        <option value="change">Perubahan % dari A ke B</option>
                        <option value="discount">Diskon A% dari harga B</option>
                        <option value="markup">Markup A% dari modal B</option>
                        <option value="reverse-increase">Nilai awal sebelum naik A% menjadi B</option>
                        <option value="reverse-decrease">Nilai awal sebelum turun A% menjadi B</option>
                    </select>
                </div>
                <div id="pct-op-fields"></div>
                <button class="btn-calc" onclick="calcPercentOperation()">Hitung</button>
                <div class="percent-note">
                    Contoh:<br>
                    <span class="percent-example">20% dari 150</span>
                    <span class="percent-example">30 berapa % dari 150</span>
                    <span class="percent-example">harga 120 setelah diskon 25%</span>
                    <span class="percent-example">perubahan dari 80 ke 100</span>
                </div>
            </div>
        `;
    }
    return '';
}

function updatePercentConversionFields() {
    const type = document.getElementById('pct-conv-type').value;
    const fields = document.getElementById('pct-conv-fields');
    if (!fields) return;

    let label = 'Nilai';
    let placeholder = '';

    if (type.startsWith('frac-to')) {
        label = 'Pecahan';
        placeholder = '3/4, -5/6, 7/3';
    } else if (type.startsWith('mixed-to')) {
        label = 'Pecahan Campuran';
        placeholder = '1 3/4, -2 1/2';
    } else if (type.startsWith('dec-to')) {
        label = 'Desimal';
        placeholder = '0,75 atau 1.25';
    } else if (type.startsWith('percent-to')) {
        label = 'Persen';
        placeholder = '75% atau 12.5%';
    }

    fields.innerHTML = `
        <div class="input-group">
            <label>${label}</label>
            <input type="text" id="pct-conv-input" placeholder="${placeholder}">
        </div>
    `;
}

function updatePercentOperationFields() {
    const mode = document.getElementById('pct-op-mode').value;
    const fields = document.getElementById('pct-op-fields');
    if (!fields) return;

    const config = {
        'p-of': ['Persen (%)', 'Nilai', '20', '150'],
        'a-of-b': ['Nilai A', 'Nilai B', '30', '150'],
        'increase': ['Persen kenaikan (%)', 'Nilai awal', '20', '150'],
        'decrease': ['Persen penurunan (%)', 'Nilai awal', '20', '150'],
        'change': ['Nilai awal', 'Nilai akhir', '100', '130'],
        'discount': ['Diskon (%)', 'Harga awal', '20', '150'],
        'markup': ['Markup (%)', 'Modal / harga awal', '25', '100'],
        'reverse-increase': ['Persen kenaikan (%)', 'Nilai akhir setelah naik', '20', '120'],
        'reverse-decrease': ['Persen penurunan (%)', 'Nilai akhir setelah turun', '20', '80']
    };

    const [labelA, labelB, placeholderA, placeholderB] = config[mode] || ['Nilai A', 'Nilai B', '', ''];

    fields.innerHTML = `
        <div class="input-group">
            <label>${labelA}</label>
            <input type="text" id="pct-op-a" placeholder="${placeholderA}">
        </div>

        <div class="input-group">
            <label>${labelB}</label>
            <input type="text" id="pct-op-b" placeholder="${placeholderB}">
        </div>
    `;
}

// ==========================================
// PARSER & FORMATTER PECAHAN
// ==========================================
function normalizePercentFractionInput(raw) {
    return String(raw || '')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/,/g, '.')
        .replace(/−/g, '-')
        .replace(/-\s+/g, '-');
}

function percentGcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));

    if (a === 0) return b || 1;
    if (b === 0) return a || 1;

    while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
    }

    return a || 1;
}

function simplifyFraction(num, den) {
    if (den === 0) throw new Error('Penyebut tidak boleh nol');
    if (!isFinite(num) || !isFinite(den)) throw new Error('Angka tidak valid');

    if (Math.abs(num) < 1e-12) return { num: 0, den: 1 };

    if (den < 0) {
        num = -num;
        den = -den;
    }

    const g = percentGcd(num, den);

    return {
        num: Math.round(num / g),
        den: Math.round(den / g)
    };
}

function parseDecimalOnly(s) {
    s = String(s || '').replace(/^\+/, '');

    let sign = 1;

    if (s.startsWith('-')) {
        sign = -1;
        s = s.slice(1);
    }

    if (s.includes('.')) {
        const parts = s.split('.');
        const intPart = parts[0];
        const decPart = parts[1] || '';

        if (intPart === '' && decPart === '') {
            throw new Error('Format desimal tidak valid');
        }

        if (intPart && !/^\d+$/.test(intPart)) {
            throw new Error('Format desimal tidak valid');
        }

        if (decPart && !/^\d+$/.test(decPart)) {
            throw new Error('Format desimal tidak valid');
        }

        const scale = Math.pow(10, decPart.length);
        const numerator = Number(intPart || '0') * scale + Number(decPart || '0');

        return {
            num: sign * numerator,
            den: scale
        };
    }

    if (!/^\d+$/.test(s)) {
        throw new Error('Format angka tidak valid');
    }

    return {
        num: sign * Number(s),
        den: 1
    };
}

function parseFractionOrMixed(s) {
    s = String(s || '').replace(/-\s+/g, '-');

    if (s.includes(' ')) {
        const parts = s.split(' ');

        if (parts.length !== 2) {
            throw new Error('Format pecahan campuran tidak valid');
        }

        const whole = Number(parts[0]);
        if (!isFinite(whole)) throw new Error('Bagian bulat tidak valid');

        const fracParts = parts[1].split('/');
        if (fracParts.length !== 2) throw new Error('Format pecahan tidak valid');

        let n = Number(fracParts[0]);
        let d = Number(fracParts[1]);

        if (!isFinite(n) || !isFinite(d)) {
            throw new Error('Pembilang/penyebut tidak valid');
        }

        if (d === 0) throw new Error('Penyebut tidak boleh nol');

        if (d < 0) {
            d = -d;
            n = -n;
        }

        const sign = String(parts[0]).startsWith('-') ? -1 : 1;
        const num = sign * (Math.abs(whole) * Math.abs(d) + Math.abs(n));

        return simplifyFraction(num, d);
    }

    const parts = s.split('/');

    if (parts.length !== 2) {
        throw new Error('Format pecahan tidak valid');
    }

    const n = Number(parts[0]);
    const d = Number(parts[1]);

    if (!isFinite(n) || !isFinite(d)) {
        throw new Error('Pembilang/penyebut tidak valid');
    }

    if (d === 0) throw new Error('Penyebut tidak boleh nol');

    return simplifyFraction(n, d);
}

function decimalStringToFraction(raw) {
    let s = normalizePercentFractionInput(raw);

    if (!s) throw new Error('Input kosong');

    let percent = false;

    if (/%+$/.test(s)) {
        percent = true;
        s = s.replace(/%+$/, '');
    }

    if (!s) throw new Error('Input kosong');

    let frac;

    if (s.includes('/')) {
        frac = parseFractionOrMixed(s);
    } else {
        frac = parseDecimalOnly(s);
    }

    if (percent) {
        frac = simplifyFraction(frac.num, frac.den * 100);
    }

    return frac;
}

function parseFractionInput(raw) {
    const s = normalizePercentFractionInput(raw);
    if (!s) throw new Error('Input kosong');
    return decimalStringToFraction(s);
}

function parseNumericValue(raw) {
    const frac = parseFractionInput(raw);
    if (frac.den === 0) throw new Error('Penyebut tidak boleh nol');
    return frac.num / frac.den;
}

function parsePercentValue(raw) {
    let s = normalizePercentFractionInput(raw);
    s = s.replace(/%+$/, '');
    return parseNumericValue(s);
}

function formatFraction(num, den) {
    const s = simplifyFraction(num, den);

    if (s.den === 1) return String(s.num);

    return `${s.num}/${s.den}`;
}

function formatMixedFraction(num, den) {
    const s = simplifyFraction(num, den);

    if (s.den === 1) return String(s.num);

    if (Math.abs(s.num) < s.den) {
        return formatFraction(s.num, s.den);
    }

    const sign = s.num < 0 ? '-' : '';
    const abs = Math.abs(s.num);
    const whole = Math.floor(abs / s.den);
    const rem = abs % s.den;

    if (rem === 0) return `${sign}${whole}`;

    return `${sign}${whole} ${rem}/${s.den}`;
}

function formatRatio(num, den) {
    const s = simplifyFraction(num, den);
    return `${s.num}:${s.den}`;
}

function formatPercentNumber(x) {
    if (!isFinite(x)) return 'Error';
    if (Math.abs(x) < 1e-12) return '0';

    const abs = Math.abs(x);

    if (abs >= 1e15 || abs < 1e-9) {
        return x.toExponential(6);
    }

    return parseFloat(x.toFixed(10)).toLocaleString('id-ID', {
        maximumFractionDigits: 10
    });
}

// ==========================================
// KONVERSI PECAHAN & PERSEN
// ==========================================
function calcPercentConversion() {
    try {
        const type = document.getElementById('pct-conv-type').value;
        const raw = getText('pct-conv-input');

        const f = parseFractionInput(raw);

        const fractionText = formatFraction(f.num, f.den);
        const mixedText = formatMixedFraction(f.num, f.den);
        const decimalValue = f.num / f.den;
        const decimalText = formatPercentNumber(decimalValue);
        const percentText = formatPercentNumber(decimalValue * 100) + '%';
        const ratioText = formatRatio(f.num, f.den);

        let result = '';
        let steps = [];

        if (type === 'frac-to-dec') {
            result = `${fractionText} = ${decimalText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `${f.num} ÷ ${f.den} = ${decimalText}`
            ];
        } else if (type === 'frac-to-percent') {
            result = `${fractionText} = ${percentText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `${fractionText} × 100% = ${percentText}`
            ];
        } else if (type === 'frac-to-mixed') {
            result = `${fractionText} = ${mixedText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                Math.abs(f.num) < f.den
                    ? 'Pecahan sudah merupakan pecahan biasa, tidak perlu diubah ke campuran.'
                    : 'Bagi pembilang dengan penyebut untuk mendapatkan bagian bulat dan sisa.'
            ];
        } else if (type === 'frac-to-simple') {
            result = `${raw} = ${fractionText}`;
            steps = [
                `Input: ${raw}`,
                `Sederhanakan pembilang dan penyebut dengan FPB`,
                `Hasil paling sederhana: ${fractionText}`
            ];
        } else if (type === 'frac-to-ratio') {
            result = `${fractionText} = ${ratioText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `Perbandingan: ${ratioText}`
            ];
        } else if (type === 'mixed-to-frac') {
            result = `${raw} = ${fractionText}`;
            steps = [
                `Input: ${raw}`,
                `Ubah pecahan campuran menjadi pecahan biasa`,
                `Hasil: ${fractionText}`
            ];
        } else if (type === 'mixed-to-dec') {
            result = `${fractionText} = ${decimalText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `${f.num} ÷ ${f.den} = ${decimalText}`
            ];
        } else if (type === 'mixed-to-percent') {
            result = `${fractionText} = ${percentText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `${fractionText} × 100% = ${percentText}`
            ];
        } else if (type === 'mixed-to-ratio') {
            result = `${fractionText} = ${ratioText}`;
            steps = [
                `Input: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `Perbandingan: ${ratioText}`
            ];
        } else if (type === 'dec-to-frac') {
            result = `${raw} = ${fractionText}`;
            steps = [
                `Input desimal: ${raw}`,
                `Ubah desimal menjadi pecahan berdasarkan jumlah angka di belakang koma`,
                `Sederhanakan menjadi ${fractionText}`
            ];
        } else if (type === 'dec-to-percent') {
            result = `${raw} = ${percentText}`;
            steps = [
                `Input desimal: ${raw}`,
                `Kalikan dengan 100`,
                `${decimalText} × 100 = ${percentText}`
            ];
        } else if (type === 'dec-to-mixed') {
            result = `${raw} = ${mixedText}`;
            steps = [
                `Input desimal: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `Bentuk campuran: ${mixedText}`
            ];
        } else if (type === 'percent-to-frac') {
            result = `${raw} = ${fractionText}`;
            steps = [
                `Input persen: ${raw}`,
                `Persen berarti per 100`,
                `Bagi dengan 100 lalu sederhanakan menjadi ${fractionText}`
            ];
        } else if (type === 'percent-to-dec') {
            result = `${raw} = ${decimalText}`;
            steps = [
                `Input persen: ${raw}`,
                `Bagi dengan 100`,
                `Hasil desimal: ${decimalText}`
            ];
        } else if (type === 'percent-to-mixed') {
            result = `${raw} = ${mixedText}`;
            steps = [
                `Input persen: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `Bentuk campuran: ${mixedText}`
            ];
        } else if (type === 'percent-to-ratio') {
            result = `${raw} = ${ratioText}`;
            steps = [
                `Input persen: ${raw}`,
                `Bentuk pecahan: ${fractionText}`,
                `Perbandingan: ${ratioText}`
            ];
        } else {
            throw new Error('Jenis konversi tidak valid');
        }

        setResult(result, steps);
        saveToHistory('Persen & Pecahan Konversi', result.replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// OPERASI PECAHAN
// ==========================================
function calcFractionOperation() {
    try {
        const op = document.getElementById('frac-op').value;

        const A = parseFractionInput(getText('frac-a'));
        const B = parseFractionInput(getText('frac-b'));

        const aText = formatFraction(A.num, A.den);
        const bText = formatFraction(B.num, B.den);

        let num = 0;
        let den = 1;
        let symbol = '';
        let steps = [];

        if (op === 'add') {
            symbol = '+';
            num = A.num * B.den + B.num * A.den;
            den = A.den * B.den;

            steps = [
                `Soal: ${aText} + ${bText}`,
                `Samakan penyebut: ${A.den} × ${B.den} = ${A.den * B.den}`,
                `Pembilang: ${A.num}×${B.den} + ${B.num}×${A.den} = ${num}`,
                `Hasil sementara: ${num}/${den}`
            ];
        } else if (op === 'sub') {
            symbol = '−';
            num = A.num * B.den - B.num * A.den;
            den = A.den * B.den;

            steps = [
                `Soal: ${aText} − ${bText}`,
                `Samakan penyebut: ${A.den} × ${B.den} = ${A.den * B.den}`,
                `Pembilang: ${A.num}×${B.den} − ${B.num}×${A.den} = ${num}`,
                `Hasil sementara: ${num}/${den}`
            ];
        } else if (op === 'mul') {
            symbol = '×';
            num = A.num * B.num;
            den = A.den * B.den;

            steps = [
                `Soal: ${aText} × ${bText}`,
                `Pembilang: ${A.num} × ${B.num} = ${num}`,
                `Penyebut: ${A.den} × ${B.den} = ${den}`,
                `Hasil sementara: ${num}/${den}`
            ];
        } else if (op === 'div') {
            if (B.num === 0) throw new Error('Pembagi tidak boleh nol');

            symbol = '÷';
            num = A.num * B.den;
            den = A.den * B.num;

            steps = [
                `Soal: ${aText} ÷ ${bText}`,
                `Balik pecahan pembagi lalu kalikan`,
                `Pembilang: ${A.num} × ${B.den} = ${num}`,
                `Penyebut: ${A.den} × ${B.num} = ${den}`,
                `Hasil sementara: ${num}/${den}`
            ];
        } else {
            throw new Error('Operasi tidak valid');
        }

        const R = simplifyFraction(num, den);

        const resultFraction = formatFraction(R.num, R.den);
        const resultMixed = formatMixedFraction(R.num, R.den);
        const resultDecimal = R.num / R.den;
        const resultPercent = formatPercentNumber(resultDecimal * 100) + '%';

        const resultLines = [
            `${aText} ${symbol} ${bText} = ${resultFraction}`
        ];

        if (resultMixed !== resultFraction) {
            resultLines.push(`= ${resultMixed}`);
        }

        resultLines.push(`= ${formatPercentNumber(resultDecimal)}`);
        resultLines.push(`= ${resultPercent}`);

        steps.push(`Disederhanakan: ${resultFraction}`);

        if (resultMixed !== resultFraction) {
            steps.push(`Pecahan campuran: ${resultMixed}`);
        }

        steps.push(`Desimal: ${formatPercentNumber(resultDecimal)}`);
        steps.push(`Persen: ${resultPercent}`);

        setResult(resultLines.join('\n'), steps);
        saveToHistory('Operasi Pecahan', resultLines.join(' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// OPERASI PERSEN
// ==========================================
function calcPercentOperation() {
    try {
        const mode = document.getElementById('pct-op-mode').value;

        const aRaw = getText('pct-op-a');
        const bRaw = getText('pct-op-b');

        let A;
        let B;

        if (mode === 'a-of-b' || mode === 'change') {
            A = parseNumericValue(aRaw);
        } else {
            A = parsePercentValue(aRaw);
        }

        B = parseNumericValue(bRaw);

        let result = '';
        let steps = [];

        if (mode === 'p-of') {
            const value = B * A / 100;

            result =
                `${formatPercentNumber(A)}% dari ${formatPercentNumber(B)} = ` +
                `${formatPercentNumber(value)}`;

            steps = [
                `${formatPercentNumber(A)}% = ${formatPercentNumber(A / 100)}`,
                `${formatPercentNumber(B)} × ${formatPercentNumber(A / 100)}`,
                `Hasil: ${formatPercentNumber(value)}`
            ];
        } else if (mode === 'a-of-b') {
            if (B === 0) throw new Error('Nilai B tidak boleh nol');

            const p = A / B * 100;

            result =
                `${formatPercentNumber(A)} adalah ${formatPercentNumber(p)}% dari ` +
                `${formatPercentNumber(B)}`;

            steps = [
                `Rumus: (A ÷ B) × 100%`,
                `(${formatPercentNumber(A)} ÷ ${formatPercentNumber(B)}) × 100%`,
                `Hasil: ${formatPercentNumber(p)}%`
            ];
        } else if (mode === 'increase') {
            const add = B * A / 100;
            const final = B + add;

            result =
                `${formatPercentNumber(B)} + ${formatPercentNumber(A)}% = ` +
                `${formatPercentNumber(final)}`;

            steps = [
                `Kenaikan = ${formatPercentNumber(B)} × ${formatPercentNumber(A)}%`,
                `Kenaikan = ${formatPercentNumber(add)}`,
                `Hasil akhir = ${formatPercentNumber(B)} + ${formatPercentNumber(add)}`,
                `Hasil akhir = ${formatPercentNumber(final)}`
            ];
        } else if (mode === 'decrease') {
            const sub = B * A / 100;
            const final = B - sub;

            result =
                `${formatPercentNumber(B)} − ${formatPercentNumber(A)}% = ` +
                `${formatPercentNumber(final)}`;

            steps = [
                `Penurunan = ${formatPercentNumber(B)} × ${formatPercentNumber(A)}%`,
                `Penurunan = ${formatPercentNumber(sub)}`,
                `Hasil akhir = ${formatPercentNumber(B)} − ${formatPercentNumber(sub)}`,
                `Hasil akhir = ${formatPercentNumber(final)}`
            ];
        } else if (mode === 'change') {
            if (A === 0) throw new Error('Nilai awal tidak boleh nol');

            const p = (B - A) / A * 100;
            const direction = p >= 0 ? 'naik' : 'turun';

            result =
                `Perubahan dari ${formatPercentNumber(A)} ke ${formatPercentNumber(B)} = ` +
                `${formatPercentNumber(p)}% (${direction})`;

            steps = [
                `Rumus: ((nilai akhir − nilai awal) ÷ nilai awal) × 100%`,
                `((${formatPercentNumber(B)} − ${formatPercentNumber(A)}) ÷ ${formatPercentNumber(A)}) × 100%`,
                `Hasil: ${formatPercentNumber(p)}%`
            ];
        } else if (mode === 'discount') {
            const cut = B * A / 100;
            const final = B - cut;

            result =
                `Diskon ${formatPercentNumber(A)}% dari ${formatPercentNumber(B)} = ` +
                `${formatPercentNumber(cut)}\n` +
                `Harga setelah diskon = ${formatPercentNumber(final)}`;

            steps = [
                `Potongan = ${formatPercentNumber(B)} × ${formatPercentNumber(A)}%`,
                `Potongan = ${formatPercentNumber(cut)}`,
                `Harga akhir = ${formatPercentNumber(B)} − ${formatPercentNumber(cut)}`,
                `Harga akhir = ${formatPercentNumber(final)}`
            ];
        } else if (mode === 'markup') {
            const profit = B * A / 100;
            const final = B + profit;

            result =
                `Markup ${formatPercentNumber(A)}% dari ${formatPercentNumber(B)} = ` +
                `${formatPercentNumber(profit)}\n` +
                `Harga setelah markup = ${formatPercentNumber(final)}`;

            steps = [
                `Markup = ${formatPercentNumber(B)} × ${formatPercentNumber(A)}%`,
                `Markup = ${formatPercentNumber(profit)}`,
                `Harga akhir = ${formatPercentNumber(B)} + ${formatPercentNumber(profit)}`,
                `Harga akhir = ${formatPercentNumber(final)}`
            ];
        } else if (mode === 'reverse-increase') {
            const factor = 1 + A / 100;
            if (factor === 0) throw new Error('Faktor pembagi nol');

            const original = B / factor;

            result =
                `Nilai awal sebelum naik ${formatPercentNumber(A)}% = ` +
                `${formatPercentNumber(original)}`;

            steps = [
                `Nilai akhir = nilai awal × (1 + ${formatPercentNumber(A)}%)`,
                `Nilai awal = ${formatPercentNumber(B)} ÷ ${formatPercentNumber(factor)}`,
                `Hasil: ${formatPercentNumber(original)}`
            ];
        } else if (mode === 'reverse-decrease') {
            const factor = 1 - A / 100;
            if (factor === 0) throw new Error('Faktor pembagi nol');

            const original = B / factor;

            result =
                `Nilai awal sebelum turun ${formatPercentNumber(A)}% = ` +
                `${formatPercentNumber(original)}`;

            steps = [
                `Nilai akhir = nilai awal × (1 − ${formatPercentNumber(A)}%)`,
                `Nilai awal = ${formatPercentNumber(B)} ÷ ${formatPercentNumber(factor)}`,
                `Hasil: ${formatPercentNumber(original)}`
            ];
        } else {
            throw new Error('Mode operasi tidak valid');
        }

        setResult(result, steps);
        saveToHistory('Operasi Persen', result.replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TRIGONOMETRI LENGKAP
// ==========================================
let currentTrigTab = 'fungsi';

function renderTrig() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const threeContainer = document.getElementById('three-container');
    if (threeContainer) threeContainer.classList.add('hidden');
    const svgContainer = document.getElementById('svg-shape-container');
    if (svgContainer) svgContainer.classList.add('hidden');
    const chartContainer = document.getElementById('chart-container');
    if (chartContainer) chartContainer.classList.add('hidden');
    const middlePanel = document.getElementById('middle-panel');
    if (middlePanel) middlePanel.classList.add('hidden');
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const tabs = [
        { id: 'fungsi', label: 'Fungsi' },
        { id: 'invers', label: 'Invers' },
        { id: 'segitiga', label: 'Segitiga Siku-Siku' },
        { id: 'konversi', label: 'Konversi Sudut' },
        { id: 'hukum', label: 'Hukum Segitiga' }
    ];
    container.innerHTML = `
        <div class="trig-dashboard">
            <div class="trig-header-banner">
                <div class="trig-header-icon">∿</div>
                <div class="trig-header-info">
                    <div class="trig-header-title">TRIGONOMETRI</div>
                    <div class="trig-header-sub">Fungsi • Invers • Segitiga • Konversi • Hukum</div>
                </div>
                <div class="trig-header-chip">sin²θ + cos²θ = 1</div>
            </div>
            <div class="trig-tabs">
                ${tabs.map(t => `
                    <button type="button"
                            class="trig-tab-btn ${t.id === currentTrigTab ? 'active' : ''}"
                            data-tab="${t.id}">
                        ${t.label}
                    </button>
                `).join('')}
            </div>
            <div id="trig-content">
                ${getTrigTabHTML()}
            </div>
        </div>
    `;
    // ✅ FIX gaya lama: bind tab pakai addEventListener, anti bug "tidak bisa dipencet"
    container.querySelectorAll('.trig-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchTrigTab(btn.dataset.tab);
        });
    });
    if (currentTrigTab === 'hukum') updateTrigLawFields();
}

function switchTrigTab(tab) {
    currentTrigTab = tab;
    const content = document.getElementById('trig-content');
    if (content) content.innerHTML = getTrigTabHTML();
    document.querySelectorAll('.trig-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    if (tab === 'hukum') updateTrigLawFields();
}

function getTrigTabHTML() {
    if (currentTrigTab === 'fungsi') {
        return `
            <div class="trig-card">
                <div class="trig-card-header">
                    <div class="trig-card-icon">📐</div>
                    <div class="trig-card-info">
                        <div class="trig-card-title">Fungsi Trigonometri</div>
                        <div class="trig-card-formula">sin θ = opp / hyp</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi Trigonometri</label>
                    <select id="trig-func-type">
                        <option value="sin">sin</option>
                        <option value="cos">cos</option>
                        <option value="tan">tan</option>
                        <option value="csc">csc / cosec</option>
                        <option value="sec">sec</option>
                        <option value="cot">cot</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Satuan Sudut</label>
                    <select id="trig-angle-unit">
                        <option value="deg">Derajat (°)</option>
                        <option value="rad">Radian (rad)</option>
                        <option value="grad">Gradian (grad)</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Nilai Sudut</label>
                    <input type="text" id="trig-angle-value" placeholder="45">
                </div>
                <button class="btn-calc" onclick="calcTrigFunction()">Hitung</button>
                <div class="trig-note">
                    Contoh:<br>
                    <span class="trig-example">sin 45°</span>
                    <span class="trig-example">tan 1.5708 rad</span>
                    <span class="trig-example">sec 60°</span>
                    <span class="trig-example">cot 30°</span><br><br>
                    Hasil akan menampilkan semua fungsi trigonometri untuk sudut tersebut.
                </div>
            </div>
        `;
    }
    if (currentTrigTab === 'invers') {
        return `
            <div class="trig-card">
                <div class="trig-card-header">
                    <div class="trig-card-icon">🔄</div>
                    <div class="trig-card-info">
                        <div class="trig-card-title">Invers Trigonometri</div>
                        <div class="trig-card-formula">θ = arcsin(x)</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi Invers</label>
                    <select id="trig-inv-func">
                        <option value="arcsin">arcsin / sin⁻¹</option>
                        <option value="arccos">arccos / cos⁻¹</option>
                        <option value="arctan">arctan / tan⁻¹</option>
                        <option value="arccsc">arccsc / csc⁻¹</option>
                        <option value="arcsec">arcsec / sec⁻¹</option>
                        <option value="arccot">arccot / cot⁻¹</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Nilai Input</label>
                    <input type="text" id="trig-inv-value" placeholder="0.5">
                </div>
                <div class="input-group">
                    <label>Satuan Hasil</label>
                    <select id="trig-inv-output-unit">
                        <option value="deg">Derajat (°)</option>
                        <option value="rad">Radian (rad)</option>
                        <option value="grad">Gradian (grad)</option>
                    </select>
                </div>
                <button class="btn-calc" onclick="calcTrigInverse()">Hitung</button>
                <div class="trig-note">
                    Contoh:<br>
                    <span class="trig-example">arcsin 0.5 = 30°</span>
                    <span class="trig-example">arccos 0 = 90°</span>
                    <span class="trig-example">arctan 1 = 45°</span><br><br>
                    Domain arcsin dan arccos: -1 sampai 1.<br>
                    Domain arccsc dan arcsec: |x| ≥ 1.
                </div>
            </div>
        `;
    }
    if (currentTrigTab === 'segitiga') {
        return `
            <div class="trig-card">
                <div class="trig-card-header">
                    <div class="trig-card-icon">📏</div>
                    <div class="trig-card-info">
                        <div class="trig-card-title">Segitiga Siku-Siku</div>
                        <div class="trig-card-formula">a² + b² = c²</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Sisi Depan (opposite)</label>
                    <input type="text" id="tri-opp" placeholder="3">
                </div>
                <div class="input-group">
                    <label>Sisi Samping (adjacent)</label>
                    <input type="text" id="tri-adj" placeholder="4">
                </div>
                <div class="input-group">
                    <label>Sisi Miring (hypotenuse)</label>
                    <input type="text" id="tri-hyp" placeholder="5">
                </div>
                <button class="btn-calc" onclick="calcRightTriangle()">Hitung</button>
                <div class="trig-note">
                    Isi tepat 2 sisi saja.<br><br>
                    Contoh:<br>
                    <span class="trig-example">sisi depan = 3, sisi samping = 4</span>
                    <span class="trig-example">sisi depan = 6, sisi miring = 10</span>
                    <span class="trig-example">sisi samping = 8, sisi miring = 10</span>
                </div>
            </div>
        `;
    }
    if (currentTrigTab === 'konversi') {
        return `
            <div class="trig-card">
                <div class="trig-card-header">
                    <div class="trig-card-icon">🔁</div>
                    <div class="trig-card-info">
                        <div class="trig-card-title">Konversi Sudut</div>
                        <div class="trig-card-formula">° ⇄ rad ⇄ grad</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Nilai Sudut</label>
                    <input type="text" id="conv-angle-value" placeholder="180">
                </div>
                <div class="input-group">
                    <label>Dari</label>
                    <select id="conv-angle-from">
                        <option value="deg">Derajat (°)</option>
                        <option value="rad">Radian (rad)</option>
                        <option value="grad">Gradian (grad)</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Ke</label>
                    <select id="conv-angle-to">
                        <option value="rad">Radian (rad)</option>
                        <option value="deg">Derajat (°)</option>
                        <option value="grad">Gradian (grad)</option>
                    </select>
                </div>
                <button class="btn-calc" onclick="calcAngleConversion()">Konversi</button>
                <div class="trig-note">
                    Contoh:<br>
                    <span class="trig-example">180° = π rad</span>
                    <span class="trig-example">π/2 rad = 90°</span>
                    <span class="trig-example">100 grad = 90°</span>
                </div>
            </div>
        `;
    }
    if (currentTrigTab === 'hukum') {
        return `
            <div class="trig-card">
                <div class="trig-card-header">
                    <div class="trig-card-icon">⚖️</div>
                    <div class="trig-card-info">
                        <div class="trig-card-title">Hukum Segitiga</div>
                        <div class="trig-card-formula">sinus & cosinus</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Mode</label>
                    <select id="trig-law-mode" onchange="updateTrigLawFields()">
                        <option value="cosine">Hukum Cosinus (2 sisi + sudut apit)</option>
                        <option value="sine">Hukum Sinus (2 sudut + 1 sisi)</option>
                    </select>
                </div>
                <div id="trig-law-fields"></div>
                <button class="btn-calc" onclick="calcTrigLaw()">Hitung</button>
                <div class="trig-note">
                    Hukum Cosinus:<br>
                    <span class="trig-example">a² = b² + c² - 2bc·cos(A)</span><br><br>
                    Hukum Sinus:<br>
                    <span class="trig-example">a/sin(A) = b/sin(B) = c/sin(C)</span><br><br>
                    Semua sudut dalam derajat.
                </div>
            </div>
        `;
    }
    return '';
}

// ==========================================
// TRIG HELPERS
// ==========================================
function getTrigNumber(id) {
    const el = document.getElementById(id);
    if (!el) return NaN;

    const raw = el.value.trim().replace(/,/g, '.');
    if (raw === '') return NaN;

    const n = Number(raw);
    return isFinite(n) ? n : NaN;
}

function formatTrigNumber(x, digits = 8) {
    if (!isFinite(x)) return 'Error';
    if (Math.abs(x) < 1e-12) return '0';

    return parseFloat(x.toFixed(digits)).toString();
}

function formatTrigFuncValue(x) {
    if (!isFinite(x) || Math.abs(x) > 1e12) {
        return 'Tidak terdefinisi';
    }

    if (Math.abs(x) < 1e-12) return '0';

    return formatTrigNumber(x);
}

function toRadians(value, unit) {
    if (unit === 'deg') return value * Math.PI / 180;
    if (unit === 'grad') return value * Math.PI / 200;
    return value;
}

function fromRadians(rad, unit) {
    if (unit === 'deg') return rad * 180 / Math.PI;
    if (unit === 'grad') return rad * 200 / Math.PI;
    return rad;
}

function getAngleUnitLabel(unit) {
    if (unit === 'deg') return '°';
    if (unit === 'grad') return 'grad';
    return 'rad';
}

function clampAcos(x) {
    return Math.min(1, Math.max(-1, x));
}

function computeTrigValues(rad) {
    const sin = Math.sin(rad);
    const cos = Math.cos(rad);
    const eps = 1e-12;

    return {
        sin: sin,
        cos: cos,
        tan: Math.abs(cos) < eps ? Infinity : sin / cos,
        csc: Math.abs(sin) < eps ? Infinity : 1 / sin,
        sec: Math.abs(cos) < eps ? Infinity : 1 / cos,
        cot: Math.abs(sin) < eps ? Infinity : cos / sin
    };
}

// ==========================================
// TAB 1: FUNGSI TRIGONOMETRI
// ==========================================
function calcTrigFunction() {
    try {
        const func = document.getElementById('trig-func-type').value;
        const unit = document.getElementById('trig-angle-unit').value;
        const value = getTrigNumber('trig-angle-value');

        if (isNaN(value)) throw new Error('Nilai sudut tidak valid');

        const rad = toRadians(value, unit);
        const values = computeTrigValues(rad);
        const unitLabel = getAngleUnitLabel(unit);

        const resultText = [
            `Sudut: ${formatTrigNumber(value)} ${unitLabel} = ${formatTrigNumber(rad)} rad`,
            ``,
            `sin  = ${formatTrigFuncValue(values.sin)}`,
            `cos  = ${formatTrigFuncValue(values.cos)}`,
            `tan  = ${formatTrigFuncValue(values.tan)}`,
            `csc  = ${formatTrigFuncValue(values.csc)}`,
            `sec  = ${formatTrigFuncValue(values.sec)}`,
            `cot  = ${formatTrigFuncValue(values.cot)}`
        ].join('\n');

        const steps = [
            `Fungsi dipilih: ${func}`,
            `Sudut input: ${formatTrigNumber(value)} ${unitLabel}`,
            `Konversi ke radian: ${formatTrigNumber(rad)} rad`,
            `Hitung semua fungsi trigonometri untuk sudut tersebut`
        ];

        setResult(resultText, steps);
        saveToHistory('Trigonometri Fungsi', `${func}(${formatTrigNumber(value)}${unitLabel})`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 2: INVERS TRIGONOMETRI
// ==========================================
function calcTrigInverse() {
    try {
        const func = document.getElementById('trig-inv-func').value;
        const value = getTrigNumber('trig-inv-value');
        const outputUnit = document.getElementById('trig-inv-output-unit').value;

        if (isNaN(value)) throw new Error('Nilai input tidak valid');

        let rad;

        if (func === 'arcsin') {
            if (value < -1 || value > 1) throw new Error('Domain arcsin: -1 ≤ x ≤ 1');
            rad = Math.asin(value);
        } else if (func === 'arccos') {
            if (value < -1 || value > 1) throw new Error('Domain arccos: -1 ≤ x ≤ 1');
            rad = Math.acos(value);
        } else if (func === 'arctan') {
            rad = Math.atan(value);
        } else if (func === 'arccsc') {
            if (Math.abs(value) < 1) throw new Error('Domain arccsc: |x| ≥ 1');
            rad = Math.asin(1 / value);
        } else if (func === 'arcsec') {
            if (Math.abs(value) < 1) throw new Error('Domain arcsec: |x| ≥ 1');
            rad = Math.acos(1 / value);
        } else if (func === 'arccot') {
            rad = Math.atan2(1, value);
        } else {
            throw new Error('Fungsi invers tidak valid');
        }

        const outputValue = fromRadians(rad, outputUnit);
        const deg = fromRadians(rad, 'deg');
        const radian = rad;
        const grad = fromRadians(rad, 'grad');

        const resultText = [
            `${func}(${formatTrigNumber(value)}) = ${formatTrigNumber(outputValue)} ${getAngleUnitLabel(outputUnit)}`,
            ``,
            `Derajat: ${formatTrigNumber(deg)}°`,
            `Radian: ${formatTrigNumber(radian)} rad`,
            `Gradian: ${formatTrigNumber(grad)} grad`
        ].join('\n');

        const steps = [
            `Fungsi invers: ${func}`,
            `Input: ${formatTrigNumber(value)}`,
            `Hasil dalam radian: ${formatTrigNumber(rad)} rad`,
            `Konversi ke satuan yang dipilih: ${formatTrigNumber(outputValue)} ${getAngleUnitLabel(outputUnit)}`
        ];

        setResult(resultText, steps);
        saveToHistory('Trigonometri Invers', `${func}(${formatTrigNumber(value)})`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 3: SEGITIGA SIKU-SIKU
// ==========================================
function calcRightTriangle() {
    try {
        const opp = getTrigNumber('tri-opp');
        const adj = getTrigNumber('tri-adj');
        const hyp = getTrigNumber('tri-hyp');

        const filled = [opp, adj, hyp].filter(isFinite);

        if (filled.length !== 2) {
            throw new Error('Isi tepat 2 sisi saja');
        }

        let opposite = opp;
        let adjacent = adj;
        let hypotenuse = hyp;
        let missing = '';

        if (isFinite(opp) && isFinite(adj)) {
            if (opp <= 0 || adj <= 0) throw new Error('Sisi harus lebih dari 0');
            hypotenuse = Math.sqrt(opp * opp + adj * adj);
            missing = 'Sisi miring';
        } else if (isFinite(opp) && isFinite(hyp)) {
            if (opp <= 0 || hyp <= 0 || hyp <= opp) {
                throw new Error('Sisi miring harus lebih besar dari sisi depan');
            }
            adjacent = Math.sqrt(hyp * hyp - opp * opp);
            missing = 'Sisi samping';
        } else if (isFinite(adj) && isFinite(hyp)) {
            if (adj <= 0 || hyp <= 0 || hyp <= adj) {
                throw new Error('Sisi miring harus lebih besar dari sisi samping');
            }
            opposite = Math.sqrt(hyp * hyp - adj * adj);
            missing = 'Sisi depan';
        } else {
            throw new Error('Kombinasi sisi tidak valid');
        }

        const angleA = Math.atan2(opposite, adjacent);
        const angleB = Math.PI / 2 - angleA;

        const values = computeTrigValues(angleA);

        const degA = angleA * 180 / Math.PI;
        const degB = angleB * 180 / Math.PI;

        const resultText = [
            `${missing} = ${formatTrigNumber(hypotenuse || adjacent || opposite)}`,
            ``,
            `Sisi depan = ${formatTrigNumber(opposite)}`,
            `Sisi samping = ${formatTrigNumber(adjacent)}`,
            `Sisi miring = ${formatTrigNumber(hypotenuse)}`,
            ``,
            `Sudut A = ${formatTrigNumber(degA)}° = ${formatTrigNumber(angleA)} rad`,
            `Sudut B = ${formatTrigNumber(degB)}° = ${formatTrigNumber(angleB)} rad`,
            ``,
            `sin A = ${formatTrigFuncValue(values.sin)}`,
            `cos A = ${formatTrigFuncValue(values.cos)}`,
            `tan A = ${formatTrigFuncValue(values.tan)}`,
            `csc A = ${formatTrigFuncValue(values.csc)}`,
            `sec A = ${formatTrigFuncValue(values.sec)}`,
            `cot A = ${formatTrigFuncValue(values.cot)}`
        ].join('\n');

        const steps = [
            'Gunakan Teorema Pythagoras untuk mencari sisi yang kurang',
            `Sisi depan = ${formatTrigNumber(opposite)}`,
            `Sisi samping = ${formatTrigNumber(adjacent)}`,
            `Sisi miring = ${formatTrigNumber(hypotenuse)}`,
            `Sudut A = arctan(depan / samping)`,
            `Sudut A = ${formatTrigNumber(degA)}°`,
            `Sudut B = 90° - Sudut A = ${formatTrigNumber(degB)}°`
        ];

        setResult(resultText, steps);
        saveToHistory('Trigonometri Segitiga Siku-Siku', `A=${formatTrigNumber(degA)}°`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 4: KONVERSI SUDUT
// ==========================================
function calcAngleConversion() {
    try {
        const value = getTrigNumber('conv-angle-value');
        const from = document.getElementById('conv-angle-from').value;
        const to = document.getElementById('conv-angle-to').value;

        if (isNaN(value)) throw new Error('Nilai sudut tidak valid');

        const rad = toRadians(value, from);
        const result = fromRadians(rad, to);

        const deg = fromRadians(rad, 'deg');
        const radian = rad;
        const grad = fromRadians(rad, 'grad');

        const resultText = [
            `${formatTrigNumber(value)} ${getAngleUnitLabel(from)} = ${formatTrigNumber(result)} ${getAngleUnitLabel(to)}`,
            ``,
            `Derajat: ${formatTrigNumber(deg)}°`,
            `Radian: ${formatTrigNumber(radian)} rad`,
            `Gradian: ${formatTrigNumber(grad)} grad`
        ].join('\n');

        const steps = [
            `Input: ${formatTrigNumber(value)} ${getAngleUnitLabel(from)}`,
            `Konversi ke radian terlebih dahulu: ${formatTrigNumber(rad)} rad`,
            `Konversi ke ${getAngleUnitLabel(to)}: ${formatTrigNumber(result)} ${getAngleUnitLabel(to)}`
        ];

        setResult(resultText, steps);
        saveToHistory('Konversi Sudut', `${formatTrigNumber(value)} ${from} → ${to}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 5: HUKUM SINUS & COSINUS
// ==========================================
function updateTrigLawFields() {
    const mode = document.getElementById('trig-law-mode').value;
    const fields = document.getElementById('trig-law-fields');
    if (!fields) return;

    if (mode === 'cosine') {
        fields.innerHTML = `
            <div class="input-group">
                <label>Sisi b</label>
                <input type="text" id="law-cos-b" placeholder="5">
            </div>

            <div class="input-group">
                <label>Sisi c</label>
                <input type="text" id="law-cos-c" placeholder="7">
            </div>

            <div class="input-group">
                <label>Sudut A (derajat)</label>
                <input type="text" id="law-cos-a" placeholder="60">
            </div>
        `;
    } else {
        fields.innerHTML = `
            <div class="input-group">
                <label>Sudut A (derajat)</label>
                <input type="text" id="law-sin-a-angle" placeholder="30">
            </div>

            <div class="input-group">
                <label>Sudut B (derajat)</label>
                <input type="text" id="law-sin-b-angle" placeholder="60">
            </div>

            <div class="input-group">
                <label>Sisi a</label>
                <input type="text" id="law-sin-a-side" placeholder="5">
            </div>
        `;
    }
}

function calcTrigLaw() {
    try {
        const mode = document.getElementById('trig-law-mode').value;

        if (mode === 'cosine') {
            const b = getTrigNumber('law-cos-b');
            const c = getTrigNumber('law-cos-c');
            const Adeg = getTrigNumber('law-cos-a');

            if (isNaN(b) || isNaN(c) || isNaN(Adeg)) {
                throw new Error('Input tidak valid');
            }

            if (b <= 0 || c <= 0 || Adeg <= 0 || Adeg >= 180) {
                throw new Error('Sisi harus > 0 dan sudut harus antara 0° dan 180°');
            }

            const Arad = Adeg * Math.PI / 180;
            const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(Arad));

            if (!isFinite(a) || a <= 0) {
                throw new Error('Segitiga tidak valid');
            }

            const cosB = (a * a + c * c - b * b) / (2 * a * c);
            const cosC = (a * a + b * b - c * c) / (2 * a * b);

            const Brad = Math.acos(clampAcos(cosB));
            const Crad = Math.acos(clampAcos(cosC));

            const Bdeg = Brad * 180 / Math.PI;
            const Cdeg = Crad * 180 / Math.PI;

            const resultText = [
                `Sisi a = ${formatTrigNumber(a)}`,
                ``,
                `Sisi b = ${formatTrigNumber(b)}`,
                `Sisi c = ${formatTrigNumber(c)}`,
                ``,
                `Sudut A = ${formatTrigNumber(Adeg)}°`,
                `Sudut B = ${formatTrigNumber(Bdeg)}°`,
                `Sudut C = ${formatTrigNumber(Cdeg)}°`
            ].join('\n');

            const steps = [
                'Hukum Cosinus: a² = b² + c² - 2bc·cos(A)',
                `a² = ${formatTrigNumber(b)}² + ${formatTrigNumber(c)}² - 2·${formatTrigNumber(b)}·${formatTrigNumber(c)}·cos(${formatTrigNumber(Adeg)}°)`,
                `a = ${formatTrigNumber(a)}`,
                `Sudut B dicari dengan hukum cosinus: cos(B) = (a² + c² - b²) / (2ac)`,
                `Sudut C dicari dengan hukum cosinus: cos(C) = (a² + b² - c²) / (2ab)`
            ];

            setResult(resultText, steps);
            saveToHistory('Hukum Cosinus', `a=${formatTrigNumber(a)}`);
        } else {
            const Adeg = getTrigNumber('law-sin-a-angle');
            const Bdeg = getTrigNumber('law-sin-b-angle');
            const a = getTrigNumber('law-sin-a-side');

            if (isNaN(Adeg) || isNaN(Bdeg) || isNaN(a)) {
                throw new Error('Input tidak valid');
            }

            if (a <= 0 || Adeg <= 0 || Bdeg <= 0 || Adeg + Bdeg >= 180) {
                throw new Error('Segitiga tidak valid. Jumlah sudut harus < 180°');
            }

            const Cdeg = 180 - Adeg - Bdeg;

            const Arad = Adeg * Math.PI / 180;
            const Brad = Bdeg * Math.PI / 180;
            const Crad = Cdeg * Math.PI / 180;

            const sinA = Math.sin(Arad);

            if (Math.abs(sinA) < 1e-12) {
                throw new Error('Sudut A tidak valid');
            }

            const b = a * Math.sin(Brad) / sinA;
            const c = a * Math.sin(Crad) / sinA;

            const resultText = [
                `Sisi a = ${formatTrigNumber(a)}`,
                `Sisi b = ${formatTrigNumber(b)}`,
                `Sisi c = ${formatTrigNumber(c)}`,
                ``,
                `Sudut A = ${formatTrigNumber(Adeg)}°`,
                `Sudut B = ${formatTrigNumber(Bdeg)}°`,
                `Sudut C = ${formatTrigNumber(Cdeg)}°`
            ].join('\n');

            const steps = [
                'Hukum Sinus: a/sin(A) = b/sin(B) = c/sin(C)',
                `Sudut C = 180° - A - B = ${formatTrigNumber(Cdeg)}°`,
                `b = a × sin(B) / sin(A)`,
                `b = ${formatTrigNumber(b)}`,
                `c = a × sin(C) / sin(A)`,
                `c = ${formatTrigNumber(c)}`
            ];

            setResult(resultText, steps);
            saveToHistory('Hukum Sinus', `b=${formatTrigNumber(b)}, c=${formatTrigNumber(c)}`);
        }
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

const KONVERSI = { Suhu: { "C to F": x => x * 9 / 5 + 32, "C to K": x => x + 273.15 }, Panjang: { "m to cm": x => x * 100, "km to m": x => x * 1000 }, Berat: { "kg to g": x => x * 1000 } };


// ==========================================
// KONVERSI SATUAN - FULL INTERNATIONAL UNITS
// ==========================================
let converterCategory = 'suhu';

const CONVERTER_SYSTEM = {
    suhu: {
        label: 'Suhu',
        icon: '🌡️',
        type: 'temp',
        defaults: ['C', 'F'],
        units: {
            C: { label: 'Celsius (°C)' },
            F: { label: 'Fahrenheit (°F)' },
            K: { label: 'Kelvin (K)' },
            R: { label: 'Reaumur (°Re)' },
            Ra: { label: 'Rankine (°Ra)' },
            N: { label: 'Newton (°N)' },
            D: { label: 'Delisle (°De)' }
        }
    },

    panjang: {
        label: 'Panjang',
        icon: '📏',
        type: 'linear',
        base: 'm',
        defaults: ['m', 'km'],
        range: [-12, 8],
        units: {
            nm: { label: 'Nanometer (nm)', factor: 1e-9 },
            um: { label: 'Mikrometer (µm)', factor: 1e-6 },
            mm: { label: 'Milimeter (mm)', factor: 0.001 },
            cm: { label: 'Sentimeter (cm)', factor: 0.01 },
            dm: { label: 'Desimeter (dm)', factor: 0.1 },
            m: { label: 'Meter (m)', factor: 1 },
            dam: { label: 'Dekameter (dam)', factor: 10 },
            hm: { label: 'Hektometer (hm)', factor: 100 },
            km: { label: 'Kilometer (km)', factor: 1000 },
            in: { label: 'Inch (in)', factor: 0.0254 },
            ft: { label: 'Foot (ft)', factor: 0.3048 },
            yd: { label: 'Yard (yd)', factor: 0.9144 },
            mi: { label: 'Mile (mi)', factor: 1609.344 },
            nmi: { label: 'Nautical Mile (nmi)', factor: 1852 }
        }
    },

    berat: {
        label: 'Berat',
        icon: '⚖️',
        type: 'linear',
        base: 'kg',
        defaults: ['kg', 'lb'],
        range: [-9, 6],
        units: {
            mg: { label: 'Miligram (mg)', factor: 1e-6 },
            g: { label: 'Gram (g)', factor: 0.001 },
            dag: { label: 'Dekagram (dag)', factor: 0.01 },
            hg: { label: 'Hektogram (hg)', factor: 0.1 },
            kg: { label: 'Kilogram (kg)', factor: 1 },
            kuintal: { label: 'Kuintal (q)', factor: 100 },
            ton: { label: 'Ton (t)', factor: 1000 },
            grain: { label: 'Grain (gr)', factor: 0.00006479891 },
            oz: { label: 'Ounce (oz)', factor: 0.028349523125 },
            lb: { label: 'Pound (lb)', factor: 0.45359237 },
            stone: { label: 'Stone (st)', factor: 6.35029318 }
        }
    },

    luas: {
        label: 'Luas',
        icon: '🟩',
        type: 'linear',
        base: 'm²',
        defaults: ['m2', 'ha'],
        range: [-12, 12],
        units: {
            mm2: { label: 'Milimeter persegi (mm²)', factor: 1e-6 },
            cm2: { label: 'Sentimeter persegi (cm²)', factor: 1e-4 },
            dm2: { label: 'Desimeter persegi (dm²)', factor: 0.01 },
            m2: { label: 'Meter persegi (m²)', factor: 1 },
            dam2: { label: 'Dekameter persegi (dam²)', factor: 100 },
            hm2: { label: 'Hektometer persegi (hm²)', factor: 10000 },
            km2: { label: 'Kilometer persegi (km²)', factor: 1e6 },
            are: { label: 'Are (a)', factor: 100 },
            ha: { label: 'Hektar (ha)', factor: 10000 },
            in2: { label: 'Inch persegi (in²)', factor: 0.00064516 },
            ft2: { label: 'Foot persegi (ft²)', factor: 0.09290304 },
            yd2: { label: 'Yard persegi (yd²)', factor: 0.83612736 },
            acre: { label: 'Acre (ac)', factor: 4046.8564224 },
            mi2: { label: 'Mile persegi (mi²)', factor: 2589988.110336 }
        }
    },

    volume: {
        label: 'Volume',
        icon: '🧪',
        type: 'linear',
        base: 'm³',
        defaults: ['l', 'gal'],
        range: [-12, 6],
        units: {
            mm3: { label: 'Milimeter kubik (mm³)', factor: 1e-9 },
            cm3: { label: 'Sentimeter kubik (cm³)', factor: 1e-6 },
            ml: { label: 'Mililiter (mL)', factor: 1e-6 },
            cl: { label: 'Sentiliter (cL)', factor: 1e-5 },
            dl: { label: 'Desiliter (dL)', factor: 1e-4 },
            l: { label: 'Liter (L)', factor: 0.001 },
            dal: { label: 'Dekaliter (daL)', factor: 0.01 },
            hl: { label: 'Hektoliter (hL)', factor: 0.1 },
            kl: { label: 'Kiloliter (kL)', factor: 1 },
            m3: { label: 'Meter kubik (m³)', factor: 1 },
            km3: { label: 'Kilometer kubik (km³)', factor: 1e9 },
            tsp: { label: 'Teaspoon (tsp)', factor: 4.92892159375e-6 },
            tbsp: { label: 'Tablespoon (tbsp)', factor: 1.478676478125e-5 },
            cup: { label: 'Cup (US)', factor: 0.0002365882365 },
            pt: { label: 'Pint (US)', factor: 0.000473176473 },
            qt: { label: 'Quart (US)', factor: 0.000946352946 },
            gal: { label: 'Gallon (US)', factor: 0.003785411784 },
            barrel: { label: 'Barrel (oil)', factor: 0.158987294928 },
            in3: { label: 'Inch kubik (in³)', factor: 1.6387064e-5 },
            ft3: { label: 'Foot kubik (ft³)', factor: 0.028316846592 },
            yd3: { label: 'Yard kubik (yd³)', factor: 0.764554857984 }
        }
    },

    kecepatan: {
        label: 'Kecepatan',
        icon: '🚀',
        type: 'linear',
        base: 'm/s',
        defaults: ['kmh', 'mph'],
        range: [-6, 3],
        units: {
            mps: { label: 'Meter per detik (m/s)', factor: 1 },
            kmh: { label: 'Kilometer per jam (km/h)', factor: 1 / 3.6 },
            mph: { label: 'Mile per jam (mph)', factor: 0.44704 },
            fps: { label: 'Foot per detik (ft/s)', factor: 0.3048 },
            knot: { label: 'Knot (kn)', factor: 0.51444444444 }
        }
    },

    waktu: {
        label: 'Waktu',
        icon: '⏱️',
        type: 'linear',
        base: 's',
        defaults: ['h', 'min'],
        range: [-6, 9],
        units: {
            ns: { label: 'Nanodetik (ns)', factor: 1e-9 },
            ms: { label: 'Milidetik (ms)', factor: 0.001 },
            s: { label: 'Detik (s)', factor: 1 },
            min: { label: 'Menit (min)', factor: 60 },
            h: { label: 'Jam (h)', factor: 3600 },
            day: { label: 'Hari (d)', factor: 86400 },
            week: { label: 'Minggu (wk)', factor: 604800 },
            month: { label: 'Bulan (rata-rata)', factor: 2629746 },
            year: { label: 'Tahun (Gregorian)', factor: 31556952 }
        }
    },

    tekanan: {
        label: 'Tekanan',
        icon: '🎈',
        type: 'linear',
        base: 'Pa',
        defaults: ['atm', 'psi'],
        range: [-6, 10],
        units: {
            Pa: { label: 'Pascal (Pa)', factor: 1 },
            kPa: { label: 'Kilopascal (kPa)', factor: 1000 },
            MPa: { label: 'Megapascal (MPa)', factor: 1e6 },
            bar: { label: 'Bar (bar)', factor: 100000 },
            mbar: { label: 'Milibar (mbar)', factor: 100 },
            atm: { label: 'Atmosphere (atm)', factor: 101325 },
            psi: { label: 'Pound per square inch (psi)', factor: 6894.757293168 },
            mmHg: { label: 'Millimeter mercury (mmHg)', factor: 133.322387415 },
            torr: { label: 'Torr (Torr)', factor: 133.322368421 }
        }
    },

    energi: {
        label: 'Energi',
        icon: '🔋',
        type: 'linear',
        base: 'J',
        defaults: ['kcal', 'kJ'],
        range: [-6, 12],
        units: {
            J: { label: 'Joule (J)', factor: 1 },
            kJ: { label: 'Kilojoule (kJ)', factor: 1000 },
            MJ: { label: 'Megajoule (MJ)', factor: 1e6 },
            cal: { label: 'Calorie (cal)', factor: 4.184 },
            kcal: { label: 'Kilocalorie (kcal)', factor: 4184 },
            Wh: { label: 'Watt-hour (Wh)', factor: 3600 },
            kWh: { label: 'Kilowatt-hour (kWh)', factor: 3.6e6 },
            BTU: { label: 'British Thermal Unit (BTU)', factor: 1055.05585262 },
            eV: { label: 'Electronvolt (eV)', factor: 1.602176634e-19 }
        }
    },

    daya: {
        label: 'Daya',
        icon: '⚡',
        type: 'linear',
        base: 'W',
        defaults: ['kW', 'hp'],
        range: [-6, 9],
        units: {
            W: { label: 'Watt (W)', factor: 1 },
            kW: { label: 'Kilowatt (kW)', factor: 1000 },
            MW: { label: 'Megawatt (MW)', factor: 1e6 },
            hp: { label: 'Horsepower (hp)', factor: 745.699872 },
            PS: { label: 'Pferdestärke (PS)', factor: 735.49875 },
            BTUh: { label: 'BTU per hour (BTU/h)', factor: 0.29307107 }
        }
    },

    data: {
        label: 'Data',
        icon: '💾',
        type: 'linear',
        base: 'bit',
        defaults: ['GB', 'MB'],
        range: [0, 60],
        units: {
            bit: { label: 'Bit (bit)', factor: 1 },
            byte: { label: 'Byte (B)', factor: 8 },
            kB: { label: 'Kilobyte (kB)', factor: 8000 },
            MB: { label: 'Megabyte (MB)', factor: 8e6 },
            GB: { label: 'Gigabyte (GB)', factor: 8e9 },
            TB: { label: 'Terabyte (TB)', factor: 8e12 },
            PB: { label: 'Petabyte (PB)', factor: 8e15 },
            KiB: { label: 'Kibibyte (KiB)', factor: 8192 },
            MiB: { label: 'Mebibyte (MiB)', factor: 8388608 },
            GiB: { label: 'Gibibyte (GiB)', factor: 8589934592 },
            TiB: { label: 'Tebibyte (TiB)', factor: 8796093022208 }
        }
    },

    sudut: {
        label: 'Sudut',
        icon: '📐',
        type: 'linear',
        base: '°',
        defaults: ['deg', 'rad'],
        range: [-3, 3],
        units: {
            deg: { label: 'Derajat (°)', factor: 1 },
            rad: { label: 'Radian (rad)', factor: 57.29577951308232 },
            grad: { label: 'Gradian (grad)', factor: 0.9 },
            arcmin: { label: 'Menit busur (′)', factor: 1 / 60 },
            arcsec: { label: 'Detik busur (″)', factor: 1 / 3600 }
        }
    }
};

function renderConvert() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    container.innerHTML = `
        <div class="converter-dashboard">
            <div class="conv-header-banner">
                <div class="conv-header-icon">🔄</div>
                <div class="conv-header-info">
                    <div class="conv-header-title">KONVERSI SATUAN</div>
                    <div class="conv-header-sub">Suhu • Panjang • Berat • Luas • Volume • Kecepatan • Waktu • Tekanan • Energi • Daya • Data • Sudut</div>
                </div>
                <div class="conv-header-chip">1 km = 1000 m</div>
            </div>
            <div class="converter-category-grid">
                ${Object.entries(CONVERTER_SYSTEM).map(([key, sys]) => `
                    <button type="button"
                            class="converter-cat-btn ${key === converterCategory ? 'active' : ''}"
                            data-cat="${key}">
                        <span>${sys.icon}</span>
                        <small>${sys.label}</small>
                    </button>
                `).join('')}
            </div>
            <div class="conv-card">
                <div class="conv-card-header">
                    <div class="conv-card-icon">⚙️</div>
                    <div class="conv-card-info">
                        <div class="conv-card-title">Universal Converter</div>
                        <div class="conv-card-formula">nilai × faktor = hasil</div>
                    </div>
                </div>
                <div class="converter-form-grid">
                    <div class="converter-field">
                        <label>Dari</label>
                        <select id="conv-from" class="converter-select" onchange="converterLive()"></select>
                    </div>
                    <button type="button" class="converter-swap" id="conv-swap-btn">⇄</button>
                    <div class="converter-field">
                        <label>Ke</label>
                        <select id="conv-to" class="converter-select" onchange="converterLive()"></select>
                    </div>
                </div>
                <div class="converter-field">
                    <label>Nilai</label>
                    <input type="text" id="conv-value" class="converter-input" placeholder="0" oninput="converterLive()">
                </div>
                <button class="btn-calc" onclick="calcConvert()">Konversi</button>
                <div id="unit-visual" class="unit-visual"></div>
            </div>
        </div>
    `;
    // ✅ FIX gaya lama: bind kategori & swap pakai addEventListener, anti bug "tidak bisa dipencet"
    container.querySelectorAll('.converter-cat-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            setConverterCategory(btn.dataset.cat);
        });
    });
    const swapBtn = document.getElementById('conv-swap-btn');
    if (swapBtn) swapBtn.addEventListener('click', swapConverterUnits);
    setConverterCategory(converterCategory);
}

function setConverterCategory(cat) {
    if (!CONVERTER_SYSTEM[cat]) cat = 'suhu';

    converterCategory = cat;

    document.querySelectorAll('.converter-cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === cat);
    });

    const sys = CONVERTER_SYSTEM[cat];
    const fromEl = document.getElementById('conv-from');
    const toEl = document.getElementById('conv-to');

    if (!fromEl || !toEl) return;

    const options = Object.entries(sys.units)
        .map(([code, unit]) => `<option value="${code}">${unit.label}</option>`)
        .join('');

    fromEl.innerHTML = options;
    toEl.innerHTML = options;

    if (sys.defaults && sys.units[sys.defaults[0]] && sys.units[sys.defaults[1]]) {
        fromEl.value = sys.defaults[0];
        toEl.value = sys.defaults[1];
    } else {
        const keys = Object.keys(sys.units);
        fromEl.value = keys[0];
        toEl.value = keys[1] || keys[0];
    }

    converterLive();
}

function swapConverterUnits() {
    const fromEl = document.getElementById('conv-from');
    const toEl = document.getElementById('conv-to');

    if (!fromEl || !toEl) return;

    const temp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = temp;

    converterLive();
}

function converterLive() {
    updateConverterResult(false);
}

function calcConvert() {
    updateConverterResult(true);
}

function getConverterValue() {
    const el = document.getElementById('conv-value');
    if (!el) return NaN;

    const raw = el.value.trim().replace(/,/g, '.');
    if (raw === '') return NaN;

    const n = Number(raw);
    return isFinite(n) ? n : NaN;
}

function updateConverterResult(saveHistory) {
    const sys = CONVERTER_SYSTEM[converterCategory];
    const fromEl = document.getElementById('conv-from');
    const toEl = document.getElementById('conv-to');

    if (!sys || !fromEl || !toEl) return;

    const from = fromEl.value;
    const to = toEl.value;
    const value = getConverterValue();

    if (!sys.units[from] || !sys.units[to]) return;

    if (isNaN(value)) {
        const rv = document.getElementById('result-value');
        if (rv) rv.innerText = '—';

        const step = document.getElementById('step-by-step');
        if (step) step.classList.add('hidden');

        updateConverterVisual(NaN, NaN, from, to);
        return;
    }

    let converted = convertBySystem(converterCategory, value, from, to);

    if (!isFinite(converted)) {
        setResult('Error');
        updateConverterVisual(value, NaN, from, to);
        return;
    }

    const resultText =
        `${formatConversionNumber(value)} ${sys.units[from].label} = ` +
        `${formatConversionNumber(converted)} ${sys.units[to].label}`;

    const steps = [
        `Kategori: ${sys.label}`,
        `Dari: ${sys.units[from].label}`,
        `Ke: ${sys.units[to].label}`,
        sys.type === 'temp'
            ? 'Konversi suhu dilakukan melalui Celsius sebagai basis.'
            : `Faktor konversi: 1 ${from} = ${formatConversionNumber(sys.units[from].factor / sys.units[to].factor)} ${to}`,
        `Hasil: ${formatConversionNumber(converted)} ${to}`
    ];

    setResult(resultText, steps);
    updateConverterVisual(value, converted, from, to);

    if (saveHistory) {
        saveToHistory('Konversi Satuan', resultText);
    }
}

function convertBySystem(cat, value, from, to) {
    const sys = CONVERTER_SYSTEM[cat];
    if (!sys) return NaN;

    if (sys.type === 'temp') {
        return convertTemperature(value, from, to);
    }

    if (!sys.units[from] || !sys.units[to]) return NaN;

    return value * sys.units[from].factor / sys.units[to].factor;
}

function convertTemperature(value, from, to) {
    const toC = {
        C: v => v,
        F: v => (v - 32) * 5 / 9,
        K: v => v - 273.15,
        R: v => v * 5 / 4,
        Ra: v => (v - 491.67) * 5 / 9,
        N: v => v * 100 / 33,
        D: v => 100 - v * 2 / 3
    };

    const fromC = {
        C: v => v,
        F: v => v * 9 / 5 + 32,
        K: v => v + 273.15,
        R: v => v * 4 / 5,
        Ra: v => v * 9 / 5 + 491.67,
        N: v => v * 33 / 100,
        D: v => (100 - v) * 3 / 2
    };

    if (!toC[from] || !fromC[to]) return NaN;

    return fromC[to](toC[from](value));
}

function getConverterBaseValue(cat, value, from) {
    const sys = CONVERTER_SYSTEM[cat];
    if (!sys) return NaN;

    if (sys.type === 'temp') {
        return convertTemperature(value, from, 'C');
    }

    if (!sys.units[from]) return NaN;

    return value * sys.units[from].factor;
}

function formatConversionNumber(x) {
    if (!isFinite(x)) return 'Error';
    if (x === 0) return '0';

    const abs = Math.abs(x);

    if (abs >= 1e15 || abs < 1e-9) {
        return x.toExponential(6);
    }

    return parseFloat(x.toPrecision(12)).toLocaleString('id-ID', {
        maximumFractionDigits: 8
    });
}

function clampNumber(v, min, max) {
    if (!isFinite(v)) return min;
    return Math.min(max, Math.max(min, v));
}

function logPercent(value, minLog, maxLog) {
    if (!isFinite(value) || value <= 0) return 0;

    const p = (Math.log10(value) - minLog) / (maxLog - minLog) * 100;
    return clampNumber(p, 0, 100);
}

function updateConverterVisual(value, converted, from, to) {
    const visual = document.getElementById('unit-visual');
    if (!visual) return;

    const sys = CONVERTER_SYSTEM[converterCategory];
    if (!sys) return;

    if (isNaN(value)) {
        visual.innerHTML = `
            <div class="unit-visual-card">
                <div class="unit-generic-icon">${sys.icon}</div>
                <div class="unit-generic-title">${sys.label}</div>
                <div class="unit-visual-sub">Masukkan nilai untuk melihat visual.</div>
            </div>
        `;
        return;
    }

    const targetText = isFinite(converted)
        ? `${formatConversionNumber(converted)} ${sys.units[to].label}`
        : '—';

    const baseValue = getConverterBaseValue(converterCategory, value, from);

    if (converterCategory === 'suhu') {
        visual.innerHTML = buildThermoVisual(baseValue, value, from, targetText);
    } else if (converterCategory === 'panjang') {
        visual.innerHTML = buildRulerVisual(baseValue, value, from, targetText);
    } else if (converterCategory === 'berat') {
        visual.innerHTML = buildScaleVisual(baseValue, value, from, targetText);
    } else {
        visual.innerHTML = buildGenericVisual(sys, baseValue, value, from, targetText);
    }
}

function buildThermoVisual(celsius, originalValue, fromUnit, targetText) {
    let percent = 0;

    if (isFinite(celsius)) {
        percent = clampNumber(((celsius + 50) / 200) * 100, 0, 100);
    }

    return `
        <div class="unit-visual-card">
            <div class="unit-visual-title">🌡️ Termometer</div>

            <div class="unit-thermo">
                <div class="thermo-column">
                    <div class="thermo-track">
                        <div class="thermo-fill" style="height:${percent}%"></div>
                    </div>
                    <div class="thermo-bulb"></div>
                </div>

                <div class="thermo-scale">
                    <span>150°C</span>
                    <span>100°C</span>
                    <span>50°C</span>
                    <span>0°C</span>
                    <span>-50°C</span>
                </div>
            </div>

            <div class="unit-visual-caption">
                ${formatConversionNumber(originalValue)} ${CONVERTER_SYSTEM.suhu.units[fromUnit].label}
                ≈ ${formatConversionNumber(celsius)} °C
            </div>

            <div class="unit-visual-sub">
                Hasil: ${targetText}
            </div>
        </div>
    `;
}

function buildRulerVisual(meters, originalValue, fromUnit, targetText) {
    const percent = logPercent(Math.abs(meters), -12, 8);

    return `
        <div class="unit-visual-card">
            <div class="unit-visual-title">📏 Meteran Panjang</div>

            <div class="unit-ruler">
                <div class="ruler-track">
                    <div class="ruler-marker" style="left:${percent}%"></div>
                </div>

                <div class="ruler-base">
                    <span>1 nm</span>
                    <span>1 mm</span>
                    <span>1 m</span>
                    <span>1 km</span>
                    <span>100 Mm</span>
                </div>
            </div>

            <div class="unit-visual-caption">
                ${formatConversionNumber(originalValue)} ${CONVERTER_SYSTEM.panjang.units[fromUnit].label}
                ≈ ${formatConversionNumber(meters)} m
            </div>

            <div class="unit-visual-sub">
                Hasil: ${targetText}
            </div>
        </div>
    `;
}

function buildScaleVisual(kilograms, originalValue, fromUnit, targetText) {
    const percent = logPercent(Math.abs(kilograms), -9, 6);
    const deg = clampNumber(-90 + percent * 1.8, -85, 85);

    return `
        <div class="unit-visual-card">
            <div class="unit-visual-title">⚖️ Timbangan</div>

            <div class="unit-scale">
                <div class="scale-dial">
                    <div class="scale-needle" style="transform:translateX(-50%) rotate(${deg}deg)"></div>
                    <div class="scale-center"></div>
                </div>

                <div class="scale-label">
                    <span>µg</span>
                    <span>g</span>
                    <span>kg</span>
                    <span>ton</span>
                </div>
            </div>

            <div class="unit-visual-caption">
                ${formatConversionNumber(originalValue)} ${CONVERTER_SYSTEM.berat.units[fromUnit].label}
                ≈ ${formatConversionNumber(kilograms)} kg
            </div>

            <div class="unit-visual-sub">
                Hasil: ${targetText}
            </div>
        </div>
    `;
}

function buildGenericVisual(sys, baseValue, originalValue, fromUnit, targetText) {
    const range = sys.range || [-12, 12];
    const percent = logPercent(Math.abs(baseValue), range[0], range[1]);

    return `
        <div class="unit-visual-card">
            <div class="unit-generic">
                <div class="unit-generic-icon">${sys.icon}</div>
                <div class="unit-generic-title">${sys.label}</div>

                <div class="unit-generic-bar">
                    <div class="unit-generic-fill" style="width:${percent}%"></div>
                </div>

                <div class="unit-visual-caption">
                    ${formatConversionNumber(originalValue)} ${sys.units[fromUnit].label}
                    ≈ ${formatConversionNumber(baseValue)} ${sys.base || ''}
                </div>

                <div class="unit-visual-sub">
                    Hasil: ${targetText}
                </div>
            </div>
        </div>
    `;
}

const KURS_IDR = { USD: 16250, EUR: 17600, SGD: 12050, JPY: 107 };
function renderCurrency() { const codes = [...Object.keys(KURS_IDR), 'IDR']; document.getElementById('dynamic-inputs').innerHTML = `${mkSelect('cur-from', 'Dari', codes.map(c => ({ v: c, l: c })))}${mkSelect('cur-to', 'Ke', codes.map(c => ({ v: c, l: c })))}${mkInput('cur-amt', 'Jumlah', '')}${mkBtn('calcCurrency')}`; }
function calcCurrency() { const from = document.getElementById('cur-from').value, to = document.getElementById('cur-to').value, amt = getVal('cur-amt'); const toIdr = (code, amount) => code === 'IDR' ? amount : amount * KURS_IDR[code]; const fromIdr = (code, amount) => code === 'IDR' ? amount : amount / KURS_IDR[code]; const res = fromIdr(to, toIdr(from, amt)); let steps = isLearningMode ? [`Konversi ${from} ke IDR`, `Konversi IDR ke ${to}`, `= ${res.toFixed(2)}`] : null; setResult(res.toFixed(2), steps); saveToHistory('Kurs', res.toFixed(2)); }
function renderFlat() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const shapes = [
        { v: 'sq', l: 'Persegi' },
        { v: 'rect', l: 'Persegi Panjang' },
        { v: 'circ', l: 'Lingkaran' },
        { v: 'tri', l: 'Segitiga' },
        { v: 'para', l: 'Jajar Genjang' },
        { v: 'trap', l: 'Trapesium' },
        { v: 'rhomb', l: 'Belah Ketupat' },
        { v: 'kite', l: 'Layang-layang' }
    ];
    container.innerHTML = `
        <div class="flat-dashboard">
            <div class="flat-header-banner">
                <div class="flat-header-icon">⬛</div>
                <div class="flat-header-info">
                    <div class="flat-header-title">BANGUN DATAR</div>
                    <div class="flat-header-sub">Luas & Keliling • 8 Bangun • Visual SVG</div>
                </div>
                <div class="flat-header-chip">L & K = f(sisi)</div>
            </div>
            <div class="flat-card">
                <div class="flat-card-header">
                    <div class="flat-card-icon">📐</div>
                    <div class="flat-card-info">
                        <div class="flat-card-title">2D Shape Engine</div>
                        <div class="flat-card-formula">Luas • Keliling per bangun</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Bangun Datar</label>
                    <select id="flat-type">
                        ${shapes.map(s => `<option value="${s.v}">${s.l}</option>`).join('')}
                    </select>
                </div>
                <div class="flat-chips">
                    ${shapes.map(s => `<button type="button" class="flat-chip" data-shape="${s.v}">${s.l}</button>`).join('')}
                </div>
                <div id="flat-fields"></div>
                <button type="button" class="btn-calc" id="flat-calc-btn">Hitung</button>
                <div class="flat-note">
                    Pilih bangun (dropdown atau chip) → isi dimensi → Hitung.<br>
                    Visual bangun + rumus tampil di panel tengah.
                </div>
            </div>
        </div>
    `;
    // ✅ bind aman pakai addEventListener (anti bug "tidak bisa dipencet")
    document.getElementById('flat-type').addEventListener('change', function () {
        updateFlatFields();
        updateFlatShape(this.value);
        syncFlatChips(this.value);
    });
    const btn = document.getElementById('flat-calc-btn');
    if (btn) btn.addEventListener('click', calcFlat);
    container.querySelectorAll('.flat-chip').forEach(ch => {
        ch.addEventListener('click', function () {
            const sel = document.getElementById('flat-type');
            if (!sel) return;
            sel.value = ch.dataset.shape;
            updateFlatFields();
            updateFlatShape(ch.dataset.shape);
            syncFlatChips(ch.dataset.shape);
        });
    });
    updateFlatFields();
    updateFlatShape('sq');
    syncFlatChips('sq');
}

// Helper UI murni (bukan algoritma): sinkronkan chip aktif
function syncFlatChips(active) {
    document.querySelectorAll('.flat-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.shape === active);
    });
}

function updateFlatShape(type) {
    let svg = '', label = '', dims = '';
    if (type === 'sq') { svg = `<svg viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" rx="2"/></svg>`; label = 'Persegi'; dims = 'Luas = s × s | Keliling = 4 × s'; }
    else if (type === 'rect') { svg = `<svg viewBox="0 0 120 80"><rect x="10" y="20" width="100" height="40" rx="2"/></svg>`; label = 'Persegi Panjang'; dims = 'Luas = p × l | Keliling = 2 × (p + l)'; }
    else if (type === 'circ') { svg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="35"/></svg>`; label = 'Lingkaran'; dims = 'Luas = π × r² | Keliling = 2 × π × r'; }
    else if (type === 'tri') { svg = `<svg viewBox="0 0 100 100"><polygon points="50,15 85,85 15,85"/></svg>`; label = 'Segitiga'; dims = 'Luas = ½ × a × t'; }
    else if (type === 'para') { svg = `<svg viewBox="0 0 120 80"><polygon points="30,60 90,60 70,20 10,20"/></svg>`; label = 'Jajar Genjang'; dims = 'Luas = a × t | Keliling = 2 × (a + s)'; }
    else if (type === 'trap') { svg = `<svg viewBox="0 0 120 80"><polygon points="25,60 95,60 75,20 45,20"/></svg>`; label = 'Trapesium'; dims = 'Luas = ½ × (a + b) × t'; }
    else if (type === 'rhomb') { svg = `<svg viewBox="0 0 100 100"><polygon points="50,10 90,50 50,90 10,50"/></svg>`; label = 'Belah Ketupat'; dims = 'Luas = ½ × d1 × d2 | Keliling = 4 × s'; }
    else if (type === 'kite') { svg = `<svg viewBox="0 0 100 100"><polygon points="50,10 80,45 50,90 20,45"/></svg>`; label = 'Layang-layang'; dims = 'Luas = ½ × d1 × d2 | Keliling = 2 × (a + b)'; }
    document.getElementById('three-container').classList.add('hidden'); document.getElementById('chart-container').classList.add('hidden');
    const svgContainer = document.getElementById('svg-shape-container'); svgContainer.classList.remove('hidden'); svgContainer.innerHTML = svg;
    document.getElementById('shape-label').innerText = label; document.getElementById('shape-dims').innerText = dims;
}
function updateFlatFields() {
    const t = document.getElementById('flat-type').value; const c = document.getElementById('flat-fields');
    if (t === 'sq') c.innerHTML = mkInput('f-s1', 'Sisi', ''); else if (t === 'rect') c.innerHTML = mkInput('f-s1', 'Panjang', '') + mkInput('f-s2', 'Lebar', ''); else if (t === 'circ') c.innerHTML = mkInput('f-s1', 'Jari-jari', ''); else if (t === 'tri') c.innerHTML = mkInput('f-s1', 'Alas', '') + mkInput('f-s2', 'Tinggi', '');
    else if (t === 'para') c.innerHTML = mkInput('f-s1', 'Alas (a)', '') + mkInput('f-s2', 'Tinggi (t)', '') + mkInput('f-s3', 'Sisi Miring (s)', '');
    else if (t === 'trap') c.innerHTML = mkInput('f-s1', 'Sisi Atas (a)', '') + mkInput('f-s2', 'Sisi Bawah (b)', '') + mkInput('f-s3', 'Tinggi (t)', '');
    else if (t === 'rhomb') c.innerHTML = mkInput('f-s1', 'Diagonal 1 (d1)', '') + mkInput('f-s2', 'Diagonal 2 (d2)', '') + mkInput('f-s3', 'Sisi (s)', '');
    else if (t === 'kite') c.innerHTML = mkInput('f-s1', 'Diagonal 1 (d1)', '') + mkInput('f-s2', 'Diagonal 2 (d2)', '') + mkInput('f-s3', 'Sisi Pendek (a)', '') + mkInput('f-s4', 'Sisi Panjang (b)', '');
}
function calcFlat() {
    const t = document.getElementById('flat-type').value; let res, steps = [];
    if (t === 'sq') { const s = getVal('f-s1'); res = `Luas: ${s ** 2}\nKeliling: ${4 * s}`; if (isLearningMode) steps = [`Rumus: L = s × s`, `= ${s} × ${s}`, `= ${s ** 2}`, `K = 4 × s = ${4 * s}`]; }
    else if (t === 'rect') { const p = getVal('f-s1'), l = getVal('f-s2'); res = `Luas: ${p * l}\nKeliling: ${2 * (p + l)}`; if (isLearningMode) steps = [`Rumus: L = p × l`, `= ${p} × ${l}`, `= ${p * l}`, `K = 2 × (p + l) = ${2 * (p + l)}`]; }
    else if (t === 'circ') { const r = getVal('f-s1'); res = `Luas: ${(Math.PI * r ** 2).toFixed(2)}\nKeliling: ${(2 * Math.PI * r).toFixed(2)}`; if (isLearningMode) steps = [`Rumus: L = π × r²`, `= π × ${r}²`, `= ${(Math.PI * r ** 2).toFixed(2)}`, `K = 2 × π × r = ${(2 * Math.PI * r).toFixed(2)}`]; }
    else if (t === 'tri') { const a = getVal('f-s1'), t_ = getVal('f-s2'); res = `Luas: ${0.5 * a * t_}`; if (isLearningMode) steps = [`Rumus: L = ½ × a × t`, `= ½ × ${a} × ${t_}`, `= ${0.5 * a * t_}`]; }
    else if (t === 'para') { const a = getVal('f-s1'), t_ = getVal('f-s2'), s = getVal('f-s3'); res = `Luas: ${a * t_}\nKeliling: ${2 * (a + s)}`; if (isLearningMode) steps = [`Rumus: L = a × t`, `= ${a} × ${t_}`, `= ${a * t_}`, `K = 2 × (a + s) = ${2 * (a + s)}`]; }
    else if (t === 'trap') { const a = getVal('f-s1'), b = getVal('f-s2'), t_ = getVal('f-s3'); res = `Luas: ${0.5 * (a + b) * t_}`; if (isLearningMode) steps = [`Rumus: L = ½ × (a + b) × t`, `= ½ × (${a} + ${b}) × ${t_}`, `= ${0.5 * (a + b) * t_}`]; }
    else if (t === 'rhomb') { const d1 = getVal('f-s1'), d2 = getVal('f-s2'), s = getVal('f-s3'); res = `Luas: ${0.5 * d1 * d2}\nKeliling: ${4 * s}`; if (isLearningMode) steps = [`Rumus: L = ½ × d1 × d2`, `= ½ × ${d1} × ${d2}`, `= ${0.5 * d1 * d2}`, `K = 4 × s = ${4 * s}`]; }
    else if (t === 'kite') { const d1 = getVal('f-s1'), d2 = getVal('f-s2'), a = getVal('f-s3'), b = getVal('f-s4'); res = `Luas: ${0.5 * d1 * d2}\nKeliling: ${2 * (a + b)}`; if (isLearningMode) steps = [`Rumus: L = ½ × d1 × d2`, `= ½ × ${d1} × ${d2}`, `= ${0.5 * d1 * d2}`, `K = 2 × (a + b) = ${2 * (a + b)}`]; }
    setResult(res, steps); saveToHistory('Bangun Datar', res);
}
function renderSpace() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const shapes = [
        { v: 'cube', l: 'Kubus' },
        { v: 'box', l: 'Balok' },
        { v: 'sphere', l: 'Bola' },
        { v: 'cyl', l: 'Tabung' },
        { v: 'cone', l: 'Kerucut' },
        { v: 'prism3', l: 'Prisma Segi 3' },
        { v: 'prism4', l: 'Prisma Segi 4' },
        { v: 'limas4', l: 'Limas Segi 4' },
        { v: 'limas3', l: 'Limas Segi 3' }
    ];
    container.innerHTML = `
        <div class="space-dashboard">
            <div class="space-header-banner">
                <div class="space-header-icon">🧊</div>
                <div class="space-header-info">
                    <div class="space-header-title">BANGUN RUANG</div>
                    <div class="space-header-sub">Volume & Luas Permukaan • 9 Bangun • Visual 3D</div>
                </div>
                <div class="space-header-chip">V & LP = f(sisi)</div>
            </div>
            <div class="space-card">
                <div class="space-card-header">
                    <div class="space-card-icon">🧊</div>
                    <div class="space-card-info">
                        <div class="space-card-title">3D Shape Engine</div>
                        <div class="space-card-formula">Volume • Luas Permukaan per bangun</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Bangun Ruang</label>
                    <select id="space-type">
                        ${shapes.map(s => `<option value="${s.v}">${s.l}</option>`).join('')}
                    </select>
                </div>
                <div class="space-chips">
                    ${shapes.map(s => `<button type="button" class="space-chip" data-shape="${s.v}">${s.l}</button>`).join('')}
                </div>
                <div id="space-fields"></div>
                <button type="button" class="btn-calc" id="space-calc-btn">Hitung</button>
                <div class="space-note">
                    Pilih bangun (dropdown atau chip) → isi dimensi → Hitung.<br>
                    Visual 3D interaktif tampil di panel tengah (drag untuk memutar).
                </div>
            </div>
        </div>
    `;
    // ✅ bind aman pakai addEventListener (anti bug "tidak bisa dipencet")
    document.getElementById('space-type').addEventListener('change', function () {
        updateSpaceFields();
        updateSpaceShape3D(this.value);
        syncSpaceChips(this.value);
    });
    const btn = document.getElementById('space-calc-btn');
    if (btn) btn.addEventListener('click', calcSpace);
    container.querySelectorAll('.space-chip').forEach(ch => {
        ch.addEventListener('click', function () {
            const sel = document.getElementById('space-type');
            if (!sel) return;
            sel.value = ch.dataset.shape;
            updateSpaceFields();
            updateSpaceShape3D(ch.dataset.shape);
            syncSpaceChips(ch.dataset.shape);
        });
    });
    updateSpaceFields();
    document.getElementById('svg-shape-container').classList.add('hidden');
    document.getElementById('chart-container').classList.add('hidden');
    document.getElementById('three-container').classList.remove('hidden');
    setTimeout(() => { initThreeJS(); updateSpaceShape3D('cube'); }, 100);
    syncSpaceChips('cube');
}

// Helper UI murni (bukan algoritma): sinkronkan chip aktif
function syncSpaceChips(active) {
    document.querySelectorAll('.space-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.shape === active);
    });
}

function updateSpaceFields() {
    const t = document.getElementById('space-type').value; const c = document.getElementById('space-fields');
    if (t === 'cube') c.innerHTML = mkInput('sp-s1', 'Sisi', ''); else if (t === 'box') c.innerHTML = mkInput('sp-s1', 'Panjang', '') + mkInput('sp-s2', 'Lebar', '') + mkInput('sp-s3', 'Tinggi', ''); else if (t === 'sphere') c.innerHTML = mkInput('sp-s1', 'Jari-jari', ''); else if (t === 'cyl' || t === 'cone') c.innerHTML = mkInput('sp-s1', 'Jari-jari', '') + mkInput('sp-s3', 'Tinggi', '');
    else if (t === 'prism3') c.innerHTML = mkInput('sp-s1', 'Alas Segitiga (a)', '') + mkInput('sp-s2', 'Tinggi Segitiga (t_s)', '') + mkInput('sp-s3', 'Tinggi Prisma (t_p)', '');
    else if (t === 'prism4') c.innerHTML = mkInput('sp-s1', 'Panjang Alas (p)', '') + mkInput('sp-s2', 'Lebar Alas (l)', '') + mkInput('sp-s3', 'Tinggi Prisma (t)', '');
    else if (t === 'limas4') c.innerHTML = mkInput('sp-s1', 'Sisi Alas (s)', '') + mkInput('sp-s3', 'Tinggi Limas (t)', '');
    else if (t === 'limas3') c.innerHTML = mkInput('sp-s1', 'Alas Segitiga (a)', '') + mkInput('sp-s2', 'Tinggi Segitiga (t_s)', '') + mkInput('sp-s3', 'Tinggi Limas (t_l)', '');
}

function calcSpace() {
    const t = document.getElementById('space-type').value; let res, steps = [];
    if (t === 'cube') { const s = getVal('sp-s1'); res = `Volume: ${s ** 3}\nLP: ${6 * s ** 2}`; if (isLearningMode) steps = [`Rumus: V = s³`, `= ${s}³`, `= ${s ** 3}`, `LP = 6 × s² = ${6 * s ** 2}`]; }
    else if (t === 'box') { const p = getVal('sp-s1'), l = getVal('sp-s2'), t_ = getVal('sp-s3'); res = `Volume: ${p * l * t_}`; if (isLearningMode) steps = [`Rumus: V = p × l × t`, `= ${p} × ${l} × ${t_}`, `= ${p * l * t_}`]; }
    else if (t === 'sphere') { const r = getVal('sp-s1'); res = `Volume: ${(4 / 3 * Math.PI * r ** 3).toFixed(2)}`; if (isLearningMode) steps = [`Rumus: V = 4/3 × π × r³`, `= 4/3 × π × ${r}³`, `= ${(4 / 3 * Math.PI * r ** 3).toFixed(2)}`]; }
    else if (t === 'cyl') { const r = getVal('sp-s1'), t_ = getVal('sp-s3'); res = `Volume: ${(Math.PI * r ** 2 * t_).toFixed(2)}`; if (isLearningMode) steps = [`Rumus: V = π × r² × t`, `= π × ${r}² × ${t_}`, `= ${(Math.PI * r ** 2 * t_).toFixed(2)}`]; }
    else if (t === 'cone') { const r = getVal('sp-s1'), t_ = getVal('sp-s3'); res = `Volume: ${(1 / 3 * Math.PI * r ** 2 * t_).toFixed(2)}`; if (isLearningMode) steps = [`Rumus: V = 1/3 × π × r² × t`, `= 1/3 × π × ${r}² × ${t_}`, `= ${(1 / 3 * Math.PI * r ** 2 * t_).toFixed(2)}`]; }
    else if (t === 'prism3') { const a = getVal('sp-s1'), t_s = getVal('sp-s2'), t_p = getVal('sp-s3'); const luas_alas = 0.5 * a * t_s; res = `Luas Alas: ${luas_alas}\nVolume: ${(luas_alas * t_p).toFixed(2)}`; if (isLearningMode) steps = [`Luas Alas = ½ × a × t_s = ½ × ${a} × ${t_s} = ${luas_alas}`, `V = Luas Alas × t_p`, `= ${luas_alas} × ${t_p}`, `= ${(luas_alas * t_p).toFixed(2)}`]; }
    else if (t === 'prism4') { const p = getVal('sp-s1'), l = getVal('sp-s2'), t_ = getVal('sp-s3'); res = `Volume: ${(p * l * t_).toFixed(2)}`; if (isLearningMode) steps = [`Luas Alas = p × l = ${p} × ${l} = ${p * l}`, `V = Luas Alas × t`, `= ${p * l} × ${t_}`, `= ${(p * l * t_).toFixed(2)}`]; }
    else if (t === 'limas4') { const s = getVal('sp-s1'), t_ = getVal('sp-s3'); res = `Volume: ${(1 / 3 * s ** 2 * t_).toFixed(2)}`; if (isLearningMode) steps = [`Luas Alas = s² = ${s}² = ${s ** 2}`, `V = 1/3 × Luas Alas × t`, `= 1/3 × ${s ** 2} × ${t_}`, `= ${(1 / 3 * s ** 2 * t_).toFixed(2)}`]; }
    else if (t === 'limas3') { const a = getVal('sp-s1'), t_s = getVal('sp-s2'), t_l = getVal('sp-s3'); const luas_alas = 0.5 * a * t_s; res = `Luas Alas: ${luas_alas}\nVolume: ${(1 / 3 * luas_alas * t_l).toFixed(2)}`; if (isLearningMode) steps = [`Luas Alas = ½ × a × t_s = ½ × ${a} × ${t_s} = ${luas_alas}`, `V = 1/3 × Luas Alas × t_l`, `= 1/3 × ${luas_alas} × ${t_l}`, `= ${(1 / 3 * luas_alas * t_l).toFixed(2)}`]; }
    setResult(res, steps); saveToHistory('Bangun Ruang', res);
}

// ==========================================
// ROOT & POWERS - NEW LAYOUT (LIGHT THEME)
// ==========================================
let currentRootTab = 'akar'; // 'akar' | 'pangkat' | 'riwayat'
let rootHistory = JSON.parse(localStorage.getItem('root_history') || '[]');

function renderRoot() {
  
    document.getElementById('three-container').classList.add('hidden');
    document.getElementById('svg-shape-container').classList.add('hidden');
    document.getElementById('chart-container').classList.add('hidden');
    document.getElementById('middle-panel').classList.add('hidden');


   
    const layout = document.querySelector('.calc-layout');
    if (layout) {
        layout.classList.remove('three-col', 'stats-layout');
        layout.classList.add('root-layout');
    }


    const container = document.getElementById('dynamic-inputs');
    if (!container) return;

    container.innerHTML = `
        <div class="root-dashboard">
            <!-- TOP NAVIGATION TABS -->
            <div class="root-top-nav">
                <button class="root-nav-btn ${currentRootTab === 'akar' ? 'active' : ''}" onclick="switchRootTab('akar')">
                    <span class="root-nav-icon">√</span>
                    <span class="root-nav-text">Hitung Akar</span>
                </button>
                <button class="root-nav-btn ${currentRootTab === 'pangkat' ? 'active' : ''}" onclick="switchRootTab('pangkat')">
                    <span class="root-nav-icon">x</span>
                    <span class="root-nav-text">Hitung Pangkat</span>
                </button>
                <button class="root-nav-btn ${currentRootTab === 'riwayat' ? 'active' : ''}" onclick="switchRootTab('riwayat')">
                    <span class="root-nav-icon"></span>
                    <span class="root-nav-text">Riwayat</span>
                </button>
            </div>
            
            <!-- CONTENT AREA -->
            <div class="root-content" id="root-content">
                ${getRootContentHTML()}
            </div>
        </div>
    `;

  
    const resultPanel = document.querySelector('.result-panel');
    if (resultPanel) {
        resultPanel.innerHTML = `
            <div class="result-header">
                <div class="result-label">Hasil</div>
            </div>
            <div class="result-content">
                <div id="result-value" class="result-value">—</div>
            </div>
            <div id="step-by-step" class="step-by-step hidden">
                <div class="step-header">Langkah Pengerjaan</div>
                <div id="steps-content" class="steps-content"></div>
            </div>
            <div class="result-footer">
                <span>Jarvis Engine•v3.0</span>
            </div>
        `;
    }
}

function switchRootTab(tab) {
    currentRootTab = tab;
    const content = document.getElementById('root-content');
    if (content) content.innerHTML = getRootContentHTML();

   
    document.querySelectorAll('.root-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`.root-nav-btn[onclick="switchRootTab('${tab}')"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

function getRootContentHTML() {
    if (currentRootTab === 'akar') {
        return `
            <div class="root-calc-card">
                <div class="root-card-header">
                    <div class="root-card-icon">√</div>
                    <div class="root-card-info">
                        <h3>Perhitungan Akar (√)</h3>
                        <span>Masukkan angka & orde akar</span>
                    </div>
                </div>
                <div class="root-card-body">
                    <div class="root-input-group">
                        <label>Angka (n)</label>
                        <input type="number" id="root-angka" placeholder="25" class="root-input">
                    </div>
                    <div class="root-input-group">
                        <label>Akar ke-m (m)</label>
                        <input type="number" id="root-orde" placeholder="2" value="2" class="root-input">
                        <span class="root-input-hint">Kosongkan = akar kuadrat (√)</span>
                    </div>
                    <button class="root-btn root-btn-primary" onclick="hitungAkar()">
                        <span>√</span> HITUNG AKAR
                    </button>
                    <div class="root-result-box" id="root-akar-result">
                        <div class="root-result-placeholder">Hasil akan muncul di sini...</div>
                    </div>
                </div>
            </div>
        `;
    } else if (currentRootTab === 'pangkat') {
        return `
            <div class="root-calc-card root-calc-card-alt">
                <div class="root-card-header">
                    <div class="root-card-icon root-icon-alt">xⁿ</div>
                    <div class="root-card-info">
                        <h3>Perhitungan Pangkat (xⁿ)</h3>
                        <span>Masukkan basis & pangkat</span>
                    </div>
                </div>
                <div class="root-card-body">
                    <div class="root-input-group">
                        <label>Basis (a)</label>
                        <input type="number" id="pangkat-basis" placeholder="2" class="root-input">
                    </div>
                    <div class="root-input-group">
                        <label>Pangkat (b)</label>
                        <input type="number" id="pangkat-eksponen" placeholder="5" class="root-input">
                    </div>
                    <button class="root-btn root-btn-alt" onclick="hitungPangkat()">
                        <span>xⁿ</span> HITUNG PANGKAT
                    </button>
                    <div class="root-result-box" id="root-pangkat-result">
                        <div class="root-result-placeholder">Hasil akan muncul di sini...</div>
                    </div>
                </div>
            </div>
        `;
    } else if (currentRootTab === 'riwayat') {
        return `
            <div class="root-calc-card">
                <div class="root-card-header">
                    <div class="root-card-icon"></div>
                    <div class="root-card-info">
                        <h3>Riwayat Perhitungan</h3>
                        <span>${rootHistory.length} perhitungan tersimpan</span>
                    </div>
                </div>
                <div class="root-card-body">
                    ${rootHistory.length === 0 ? `
                        <div class="root-empty-state">
                            <div class="root-empty-icon">📝</div>
                            <div>Belum ada riwayat perhitungan</div>
                        </div>
                    ` : `
                        <div class="root-history-list">
                            ${rootHistory.map((item, idx) => `
                                <div class="root-history-item">
                                    <div class="root-history-formula">${item.formula}</div>
                                    <div class="root-history-result">${item.result}</div>
                                    <div class="root-history-time">${item.time}</div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="root-btn root-btn-danger" onclick="clearRootHistory()">
                            Hapus Semua Riwayat
                        </button>
                    `}
                </div>
            </div>
        `;
    }
    return '';
}

function hitungAkar() {
    const angka = parseFloat(document.getElementById('root-angka').value);
    const orde = parseFloat(document.getElementById('root-orde').value) || 2;

    if (isNaN(angka)) {
        document.getElementById('root-akar-result').innerHTML = `
            <div class="root-error">⚠️ Masukkan angka yang valid!</div>
        `;
        return;
    }

    if (angka < 0 && orde % 2 === 0) {
        document.getElementById('root-akar-result').innerHTML = `
            <div class="root-error">⚠️ Akar genap dari bilangan negatif tidak terdefinisi!</div>
        `;
        return;
    }

    const result = Math.pow(angka, 1 / orde);
    const formula = orde === 2 ? `√${angka}` : `√[${orde}]${angka}`;
    const resultStr = Number.isInteger(result) ? result.toString() : result.toFixed(6);

  
    document.getElementById('root-akar-result').innerHTML = `
        <div class="root-success">
            <div class="root-formula-display">${formula} = ${resultStr}</div>
            <div class="root-steps">
                <div class="root-step-title">Langkah Perhitungan:</div>
                <div class="root-step-item">1. Rumus: ${formula} = ${angka}^(1/${orde})</div>
                <div class="root-step-item">2. Hitung: ${angka}^(1/${orde}) = ${resultStr}</div>
            </div>
        </div>
    `;

  
    document.getElementById('result-value').textContent = resultStr;
    document.getElementById('step-by-step').classList.remove('hidden');
    document.getElementById('steps-content').innerHTML = `
        <div class="step-item"><span class="step-number">1</span><span class="step-formula">${formula} = ${angka}^(1/${orde})</span></div>
        <div class="step-item"><span class="step-number">2</span><span class="step-formula">= ${resultStr}</span></div>
    `;

  
    saveToRootHistory(formula, resultStr);
}

function hitungPangkat() {
    const basis = parseFloat(document.getElementById('pangkat-basis').value);
    const eksponen = parseFloat(document.getElementById('pangkat-eksponen').value);

    if (isNaN(basis) || isNaN(eksponen)) {
        document.getElementById('root-pangkat-result').innerHTML = `
            <div class="root-error">⚠️ Masukkan basis dan pangkat yang valid!</div>
        `;
        return;
    }

    const result = Math.pow(basis, eksponen);
    const formula = `${basis}^${eksponen}`;
    const resultStr = Number.isInteger(result) ? result.toLocaleString('id-ID') : result.toFixed(6);

  
    document.getElementById('root-pangkat-result').innerHTML = `
        <div class="root-success">
            <div class="root-formula-display">${basis}<sup>${eksponen}</sup> = ${resultStr}</div>
            <div class="root-steps">
                <div class="root-step-title">Langkah Perhitungan:</div>
                <div class="root-step-item">1. Rumus: ${basis}^${eksponen}</div>
                <div class="root-step-item">2. Hitung: ${basis} × ${basis} ${eksponen > 2 ? '× ... ' : ''}(${eksponen} kali) = ${resultStr}</div>
            </div>
        </div>
    `;

   
    document.getElementById('result-value').textContent = resultStr;
    document.getElementById('step-by-step').classList.remove('hidden');
    document.getElementById('steps-content').innerHTML = `
        <div class="step-item"><span class="step-number">1</span><span class="step-formula">${basis}^${eksponen}</span></div>
        <div class="step-item"><span class="step-number">2</span><span class="step-formula">= ${resultStr}</span></div>
    `;

  
    saveToRootHistory(formula, resultStr);
}

function saveToRootHistory(formula, result) {
    const item = {
        formula,
        result,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    rootHistory.unshift(item);
    if (rootHistory.length > 20) rootHistory.pop();
    localStorage.setItem('root_history', JSON.stringify(rootHistory));
}

function clearRootHistory() {
    if (confirm('Hapus semua riwayat perhitungan?')) {
        rootHistory = [];
        localStorage.removeItem('root_history');
        switchRootTab('riwayat');
    }
}

function updateRootFields() { const t = document.getElementById('root-type').value; const c = document.getElementById('root-fields'); if (t === 'pow') c.innerHTML = mkInput('r-base', 'Basis', '') + mkInput('r-exp', 'Pangkat', ''); else c.innerHTML = mkInput('r-base', 'Angka', ''); }
function calcRoot() { const t = document.getElementById('root-type').value; let res, steps = []; if (t === 'pow') { const base = getVal('r-base'), exp = getVal('r-exp'); res = base ** exp; if (isLearningMode) steps = [`Rumus: x^n`, `= ${base}^${exp}`, `= ${res}`]; } else if (t === 'sqrt') { const x = getVal('r-base'); res = Math.sqrt(x); if (isLearningMode) steps = [`Rumus: √x`, `= √${x}`, `= ${res.toFixed(4)}`]; } setResult(res, steps); saveToHistory('Akar/Pangkat', res); }

// ==========================================
// ALJABAR LENGKAP
// ==========================================
let currentAlgebraTab = 'operasi';
const ALGEBRA_EPS = 1e-12;

function renderAlgebra() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const threeContainer = document.getElementById('three-container');
    if (threeContainer) threeContainer.classList.add('hidden');
    const svgContainer = document.getElementById('svg-shape-container');
    if (svgContainer) svgContainer.classList.add('hidden');
    const chartContainer = document.getElementById('chart-container');
    if (chartContainer) chartContainer.classList.add('hidden');
    const middlePanel = document.getElementById('middle-panel');
    if (middlePanel) middlePanel.classList.add('hidden');
    const layout = document.querySelector('.calc-layout');
    if (layout) layout.classList.remove('root-layout');
    const resultPanel = document.querySelector('.result-panel');
    if (resultPanel) {
        resultPanel.classList.remove('hidden', 'geo-3d-active');
        if (!document.getElementById('result-value')) {
            resultPanel.style.cssText = '';
            resultPanel.innerHTML = `
                <div class="result-header">
                    <div class="result-label">Hasil</div>
                    <div class="result-actions">
                        <button class="copy-btn" onclick="copyResult()">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            <span id="copy-text">Salin</span>
                        </button>
                        <button class="export-btn" onclick="toggleExportMenu()">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Export
                        </button>
                    </div>
                </div>
                <div class="result-content">
                    <div id="result-value" class="result-value">—</div>
                </div>
                <div id="step-by-step" class="step-by-step hidden">
                    <div class="step-header">Langkah Pengerjaan</div>
                    <div id="steps-content" class="steps-content"></div>
                </div>
                <div class="result-footer">
                    <span>Jarvis Engine•v3.0</span>
                </div>
            `;
        }
    }
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const tabs = [
        { id: 'operasi', label: 'Operasi' },
        { id: 'faktor', label: 'Faktorisasi' },
        { id: 'plsv', label: 'PLSV' },
        { id: 'spldv', label: 'SPLDV' },
        { id: 'kuadrat', label: 'Kuadrat' }
    ];
    container.innerHTML = `
        <div class="algebra-dashboard">
            <div class="alg-header-banner">
                <div class="alg-header-icon">x</div>
                <div class="alg-header-info">
                    <div class="alg-header-title">ALJABAR</div>
                    <div class="alg-header-sub">Operasi • Faktorisasi • PLSV • SPLDV • Kuadrat</div>
                </div>
                <div class="alg-header-chip">ax² + bx + c = 0</div>
            </div>
            <div class="algebra-tabs">
                ${tabs.map(t => `
                    <button type="button"
                            class="algebra-tab-btn ${t.id === currentAlgebraTab ? 'active' : ''}"
                            data-tab="${t.id}">
                        ${t.label}
                    </button>
                `).join('')}
            </div>
            <div id="algebra-content">
                ${getAlgebraTabHTML()}
            </div>
        </div>
    `;
    // ✅ FIX gaya lama: bind tab pakai addEventListener, anti bug "tidak bisa dipencet"
    container.querySelectorAll('.algebra-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchAlgebraTab(btn.dataset.tab);
        });
    });
}

function switchAlgebraTab(tab) {
    currentAlgebraTab = tab;

    const content = document.getElementById('algebra-content');
    if (content) content.innerHTML = getAlgebraTabHTML();

    document.querySelectorAll('.algebra-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
}

function getAlgebraTabHTML() {
    if (currentAlgebraTab === 'operasi') {
        return `
            <div class="algebra-card">
                <div class="algebra-card-header">
                    <div class="algebra-card-icon">➕</div>
                    <div class="algebra-card-info">
                        <div class="algebra-card-title">Operasi Suku Banyak</div>
                        <div class="algebra-card-formula">P(x) ± × ÷ Q(x)</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Operasi</label>
                    <select id="alg-op">
                        <option value="add">Penjumlahan</option>
                        <option value="sub">Pengurangan</option>
                        <option value="mul">Perkalian</option>
                        <option value="div">Pembagian</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Suku Banyak 1</label>
                    <input type="text" id="alg-expr1" placeholder="2x^2+3x-5">
                </div>
                <div class="input-group">
                    <label>Suku Banyak 2</label>
                    <input type="text" id="alg-expr2" placeholder="x-2">
                </div>
                <button class="btn-calc" onclick="calcAlgebraOperation()">Hitung</button>
                <div class="algebra-note">
                    Format yang didukung:<br>
                    <span class="algebra-example">3x^2+2x-1</span>
                    <span class="algebra-example">x-2</span>
                    <span class="algebra-example">-4x^3+5</span><br><br>
                    Catatan: tanda kurung belum didukung.
                </div>
            </div>
        `;
    }
    if (currentAlgebraTab === 'faktor') {
        return `
            <div class="algebra-card">
                <div class="algebra-card-header">
                    <div class="algebra-card-icon">🧩</div>
                    <div class="algebra-card-info">
                        <div class="algebra-card-title">Faktorisasi</div>
                        <div class="algebra-card-formula">(x+p)(x+q)</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Ekspresi / Persamaan</label>
                    <input type="text" id="alg-factor-expr" placeholder="x^2+5x+6">
                </div>
                <button class="btn-calc" onclick="calcAlgebraFactor()">Faktorkan</button>
                <div class="algebra-note">
                    Contoh:<br>
                    <span class="algebra-example">x^2+5x+6</span>
                    <span class="algebra-example">x^2-9</span>
                    <span class="algebra-example">2x^2+5x+3</span>
                    <span class="algebra-example">x^2+5x+6=0</span>
                </div>
            </div>
        `;
    }
    if (currentAlgebraTab === 'plsv') {
        return `
            <div class="algebra-card">
                <div class="algebra-card-header">
                    <div class="algebra-card-icon">⚖️</div>
                    <div class="algebra-card-info">
                        <div class="algebra-card-title">PLSV</div>
                        <div class="algebra-card-formula">ax + b = c</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Persamaan Linear Satu Variabel</label>
                    <input type="text" id="alg-plsv-eq" placeholder="2x+5=11">
                </div>
                <button class="btn-calc" onclick="calcAlgebraPLSV()">Selesaikan</button>
                <div class="algebra-note">
                    Contoh:<br>
                    <span class="algebra-example">2x+5=11</span>
                    <span class="algebra-example">3x-7=x+5</span>
                    <span class="algebra-example">5x=20</span>
                </div>
            </div>
        `;
    }
    if (currentAlgebraTab === 'spldv') {
        return `
            <div class="algebra-card">
                <div class="algebra-card-header">
                    <div class="algebra-card-icon">🔗</div>
                    <div class="algebra-card-info">
                        <div class="algebra-card-title">SPLDV</div>
                        <div class="algebra-card-formula">a₁x + b₁y = c₁</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Persamaan 1</label>
                    <input type="text" id="alg-spldv-eq1" placeholder="2x+3y=12">
                </div>
                <div class="input-group">
                    <label>Persamaan 2</label>
                    <input type="text" id="alg-spldv-eq2" placeholder="x-y=1">
                </div>
                <button class="btn-calc" onclick="calcAlgebraSPLDV()">Selesaikan</button>
                <div class="algebra-note">
                    Contoh:<br>
                    <span class="algebra-example">2x+3y=12</span>
                    <span class="algebra-example">x-y=1</span><br><br>
                    Variabel yang didukung: x dan y.
                </div>
            </div>
        `;
    }
    if (currentAlgebraTab === 'kuadrat') {
        return `
            <div class="algebra-card">
                <div class="algebra-card-heder">
                    <div class="algebra-card-icon">📈</div>
                    <div class="algebra-card-info">
                        <div class="algebra-card-title">Persamaan Kuadrat</div>
                        <div class="algebra-card-formula">x = (−b ± √D) / 2a</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Persamaan Kuadrat</label>
                    <input type="text" id="alg-quad-eq" placeholder="x^2-5x+6=0">
                </div>
                <button class="btn-calc" onclick="calcAlgebraQuadratic()">Selesaikan</button>
                <div class="algebra-note">
                    Contoh:<br>
                    <span class="algebra-example">x^2-5x+6=0</span>
                    <span class="algebra-example">2x^2+4x-6</span>
                    <span class="algebra-example">x^2+4x+5=0</span>
                </div>
            </div>
        `;
    }
    return '';
}

// ==========================================
// ALJABAR HELPERS
// ==========================================
function normalizeAlgebraExpression(expr) {
    return String(expr || '')
        .toLowerCase()
        .replace(/\s+/g, '')
        .replace(/−/g, '-')
        .replace(/×/g, '')
        .replace(/\*/g, '')
        .replace(/,/g, '.');
}

function trimPolynomial(coeffs) {
    const arr = [...(coeffs || [])];

    if (arr.length === 0) return [0];

    for (let i = 0; i < arr.length; i++) {
        if (Math.abs(arr[i]) < ALGEBRA_EPS) arr[i] = 0;
    }

    while (arr.length > 1 && Math.abs(arr[arr.length - 1]) < ALGEBRA_EPS) {
        arr.pop();
    }

    return arr;
}

function parsePolynomial(expr) {
    expr = normalizeAlgebraExpression(expr);

    if (!expr) throw new Error('Ekspresi kosong');
    if (/[(){}[\]]/.test(expr)) throw new Error('Tanda kurung belum didukung');

    if (expr[0] !== '+' && expr[0] !== '-') {
        expr = '+' + expr;
    }

    if (/[^0-9x^+.\-]/.test(expr)) {
        throw new Error('Karakter tidak valid');
    }

    const coeffs = [];
    const termRegex = /([+-])([^+-]+)/g;
    let m;

    while ((m = termRegex.exec(expr)) !== null) {
        const sign = m[1] === '+' ? 1 : -1;
        const term = m[2];

        if (!term) throw new Error('Format suku tidak valid');

        if (term.includes('x')) {
            const parts = term.split('x');

            if (parts.length > 2) throw new Error('Format x tidak valid');

            const coefStr = parts[0];
            const expStr = parts[1] || '';

            let coef = coefStr === '' ? 1 : Number(coefStr);
            if (isNaN(coef)) throw new Error('Koefisien tidak valid');

            let exp = 1;

            if (expStr) {
                if (!expStr.startsWith('^') || expStr.length <= 1) {
                    throw new Error('Pangkat harus memakai ^');
                }

                exp = Number(expStr.slice(1));

                if (!Number.isInteger(exp) || exp < 0) {
                    throw new Error('Pangkat harus bilangan bulat non-negatif');
                }
            }

            coeffs[exp] = (coeffs[exp] || 0) + sign * coef;
        } else {
            const constant = Number(term);
            if (isNaN(constant)) throw new Error('Konstanta tidak valid');
            coeffs[0] = (coeffs[0] || 0) + sign * constant;
        }
    }

    return trimPolynomial(coeffs);
}

function splitAlgebraEquation(eq) {
    eq = normalizeAlgebraExpression(eq);

    if (!eq) throw new Error('Persamaan kosong');
    if (!eq.includes('=')) throw new Error('Persamaan harus memakai tanda =');

    const parts = eq.split('=');

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        throw new Error('Format persamaan tidak valid');
    }

    return {
        left: parts[0],
        right: parts[1]
    };
}

function formatAlgebraNumber(x) {
    if (!isFinite(x)) return 'Error';
    if (Math.abs(x) < ALGEBRA_EPS) return '0';

    const rounded = parseFloat(x.toFixed(8));
    return String(rounded);
}

function formatPolynomial(coeffs) {
    coeffs = trimPolynomial(coeffs);

    if (coeffs.length === 1 && Math.abs(coeffs[0]) < ALGEBRA_EPS) {
        return '0';
    }

    let out = '';

    for (let deg = coeffs.length - 1; deg >= 0; deg--) {
        const c = coeffs[deg] || 0;
        if (Math.abs(c) < ALGEBRA_EPS) continue;

        const isFirst = out === '';
        const sign = c < 0
            ? (isFirst ? '-' : ' - ')
            : (isFirst ? '' : ' + ');

        const abs = Math.abs(c);
        let term = '';

        if (deg === 0) {
            term = formatAlgebraNumber(abs);
        } else {
            const coefText = Math.abs(abs - 1) < ALGEBRA_EPS
                ? ''
                : formatAlgebraNumber(abs);

            const xText = deg === 1 ? 'x' : `x^${deg}`;
            term = coefText + xText;
        }

        out += sign + term;
    }

    return out || '0';
}

function isZeroPoly(poly) {
    const p = trimPolynomial(poly);
    return p.length === 1 && Math.abs(p[0] || 0) < ALGEBRA_EPS;
}

function polyDegree(poly) {
    return trimPolynomial(poly).length - 1;
}

function polyAdd(a, b) {
    const len = Math.max(a.length, b.length);
    const result = [];

    for (let i = 0; i < len; i++) {
        result[i] = (a[i] || 0) + (b[i] || 0);
    }

    return trimPolynomial(result);
}

function polySub(a, b) {
    const len = Math.max(a.length, b.length);
    const result = [];

    for (let i = 0; i < len; i++) {
        result[i] = (a[i] || 0) - (b[i] || 0);
    }

    return trimPolynomial(result);
}

function polyMul(a, b) {
    a = trimPolynomial(a);
    b = trimPolynomial(b);

    if (isZeroPoly(a) || isZeroPoly(b)) return [0];

    const result = new Array(a.length + b.length - 1).fill(0);

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
            result[i + j] += a[i] * b[j];
        }
    }

    return trimPolynomial(result);
}

function polyDiv(a, b) {
    a = trimPolynomial([...a]);
    b = trimPolynomial([...b]);

    if (isZeroPoly(b)) throw new Error('Pembagi nol');

    if (polyDegree(a) < polyDegree(b)) {
        return {
            quotient: [0],
            remainder: a
        };
    }

    const quotient = new Array(Math.max(1, polyDegree(a) - polyDegree(b) + 1)).fill(0);
    let remainder = [...a];
    const leadDiv = b[b.length - 1];

    while (!isZeroPoly(remainder) && polyDegree(remainder) >= polyDegree(b)) {
        const degDiff = polyDegree(remainder) - polyDegree(b);
        const lead = remainder[remainder.length - 1] / leadDiv;

        quotient[degDiff] = lead;

        for (let i = 0; i < b.length; i++) {
            remainder[degDiff + i] -= lead * b[i];
        }

        remainder = trimPolynomial(remainder);
    }

    return {
        quotient: trimPolynomial(quotient),
        remainder: trimPolynomial(remainder)
    };
}

// ==========================================
// OPERASI ALJABAR
// ==========================================
function calcAlgebraOperation() {
    try {
        const op = document.getElementById('alg-op').value;
        const expr1 = getText('alg-expr1');
        const expr2 = getText('alg-expr2');

        const p1 = parsePolynomial(expr1);
        const p2 = parsePolynomial(expr2);

        let resultText = '';
        let steps = [];

        if (op === 'add') {
            const result = polyAdd(p1, p2);

            resultText =
                `(${formatPolynomial(p1)}) + (${formatPolynomial(p2)})\n` +
                `= ${formatPolynomial(result)}`;

            steps = [
                `Suku banyak pertama: ${formatPolynomial(p1)}`,
                `Suku banyak kedua: ${formatPolynomial(p2)}`,
                `Jumlahkan suku-suku sejenis`,
                `Hasil: ${formatPolynomial(result)}`
            ];
        } else if (op === 'sub') {
            const result = polySub(p1, p2);

            resultText =
                `(${formatPolynomial(p1)}) - (${formatPolynomial(p2)})\n` +
                `= ${formatPolynomial(result)}`;

            steps = [
                `Suku banyak pertama: ${formatPolynomial(p1)}`,
                `Suku banyak kedua: ${formatPolynomial(p2)}`,
                `Kurangkan suku-suku sejenis`,
                `Hasil: ${formatPolynomial(result)}`
            ];
        } else if (op === 'mul') {
            const result = polyMul(p1, p2);

            resultText =
                `(${formatPolynomial(p1)}) × (${formatPolynomial(p2)})\n` +
                `= ${formatPolynomial(result)}`;

            steps = [
                `Suku banyak pertama: ${formatPolynomial(p1)}`,
                `Suku banyak kedua: ${formatPolynomial(p2)}`,
                `Kalikan setiap suku lalu jumlahkan hasil yang sejenis`,
                `Hasil: ${formatPolynomial(result)}`
            ];
        } else if (op === 'div') {
            const { quotient, remainder } = polyDiv(p1, p2);

            resultText =
                `(${formatPolynomial(p1)}) ÷ (${formatPolynomial(p2)})\n` +
                `Hasil bagi: ${formatPolynomial(quotient)}\n` +
                `Sisa: ${formatPolynomial(remainder)}`;

            steps = [
                `Suku banyak pertama: ${formatPolynomial(p1)}`,
                `Pembagi: ${formatPolynomial(p2)}`,
                `Lakukan pembagian suku banyak`,
                `Hasil bagi: ${formatPolynomial(quotient)}`,
                `Sisa: ${formatPolynomial(remainder)}`
            ];

            if (isZeroPoly(remainder)) {
                resultText += '\nPembagian habis (sisa nol).';
            }
        }

        setResult(resultText, steps);
        saveToHistory('Aljabar Operasi', resultText.replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// FAKTORISASI
// ==========================================
function isIntegerish(v) {
    return Math.abs(v - Math.round(v)) < 1e-9;
}

function getDivisorsInt(n) {
    n = Math.abs(Math.round(n));
    if (n === 0) return [0];

    const divs = [];

    for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            divs.push(i);
            divs.push(-i);

            if (i !== n / i) {
                divs.push(n / i);
                divs.push(-(n / i));
            }
        }
    }

    return divs;
}

function formatLinearFactor(coef, constant) {
    coef = coef || 0;
    constant = constant || 0;

    let out = '';

    if (Math.abs(coef) > ALGEBRA_EPS) {
        if (Math.abs(coef - 1) < ALGEBRA_EPS) {
            out = 'x';
        } else if (Math.abs(coef + 1) < ALGEBRA_EPS) {
            out = '-x';
        } else {
            out = formatAlgebraNumber(coef) + 'x';
        }
    }

    if (Math.abs(constant) > ALGEBRA_EPS) {
        const sign = constant < 0
            ? (out ? ' - ' : '-')
            : (out ? ' + ' : '');

        out += sign + formatAlgebraNumber(Math.abs(constant));
    }

    return out || '0';
}

function formatLeadingMultiplier(a) {
    if (Math.abs(a - 1) < ALGEBRA_EPS) return '';
    if (Math.abs(a + 1) < ALGEBRA_EPS) return '-';
    return formatAlgebraNumber(a);
}

function formatRootFactor(root) {
    if (Math.abs(root) < ALGEBRA_EPS) return '(x)';

    if (root > 0) {
        return `(x - ${formatAlgebraNumber(root)})`;
    }

    return `(x + ${formatAlgebraNumber(-root)})`;
}

function formatComplex(re, im) {
    const reStr = formatAlgebraNumber(re);
    const imAbs = formatAlgebraNumber(Math.abs(im));

    if (Math.abs(im) < ALGEBRA_EPS) return reStr;

    if (Math.abs(re) < ALGEBRA_EPS) {
        return `${im >= 0 ? '' : '-'}${imAbs}i`;
    }

    return `${reStr} ${im >= 0 ? '+' : '-'} ${imAbs}i`;
}

function factorQuadraticInteger(a, b, c) {
    if (!isIntegerish(a) || !isIntegerish(b) || !isIntegerish(c)) return null;

    a = Math.round(a);
    b = Math.round(b);
    c = Math.round(c);

    if (a === 0 || c === 0) return null;

    const divA = getDivisorsInt(a);
    const divC = getDivisorsInt(c);

    for (const p of divA) {
        if (p === 0) continue;

        const q = a / p;
        if (!Number.isInteger(q)) continue;

        for (const r of divC) {
            if (r === 0) continue;

            const s = c / r;
            if (!Number.isInteger(s)) continue;

            if (p * s + q * r === b) {
                return [[p, r], [q, s]];
            }
        }
    }

    return null;
}

function factorPolynomial(poly) {
    poly = trimPolynomial(poly);
    const deg = polyDegree(poly);
    const steps = [];

    if (deg === 0) {
        return {
            text: formatPolynomial(poly),
            steps: ['Ekspresi konstan, tidak perlu difaktorkan.']
        };
    }

    if (deg === 1) {
        const a = poly[1] || 0;
        const b = poly[0] || 0;

        steps.push(`Bentuk linear: ${formatPolynomial(poly)}`);

        if (Math.abs(a) > ALGEBRA_EPS) {
            const root = -b / a;
            const lead = formatLeadingMultiplier(a);
            const factor = root >= 0
                ? `${lead}(x - ${formatAlgebraNumber(root)})`
                : `${lead}(x + ${formatAlgebraNumber(-root)})`;

            steps.push(`Akar: x = ${formatAlgebraNumber(root)}`);
            steps.push(`Faktor: ${factor}`);

            return {
                text: factor,
                steps
            };
        }

        return {
            text: formatPolynomial(poly),
            steps
        };
    }

    if (deg > 2) {
        throw new Error('Faktorisasi otomatis saat ini mendukung sampai derajat 2');
    }

    const a = poly[2] || 0;
    const b = poly[1] || 0;
    const c = poly[0] || 0;

    steps.push(`Bentuk: ${formatPolynomial(poly)}`);

    if (Math.abs(a) < ALGEBRA_EPS) {
        return factorPolynomial([b, c]);
    }

    if (Math.abs(c) < ALGEBRA_EPS) {
        const inner = formatPolynomial([b, a]);
        const text = `x(${inner})`;

        steps.push('Konstanta nol, faktor x dapat dikeluarkan.');
        steps.push(`Hasil: ${text}`);

        return {
            text,
            steps
        };
    }

    const intFactor = factorQuadraticInteger(a, b, c);

    if (intFactor) {
        const [[p, r], [q, s]] = intFactor;
        const f1 = formatLinearFactor(p, r);
        const f2 = formatLinearFactor(q, s);
        const text = `(${f1})(${f2})`;

        steps.push(`Faktor integer ditemukan: (${p}x + ${r})(${q}x + ${s})`);
        steps.push(`Hasil: ${text}`);

        return {
            text,
            steps
        };
    }

    const D = b * b - 4 * a * c;
    steps.push(`Diskriminan D = b² - 4ac = ${formatAlgebraNumber(D)}`);

    const lead = formatLeadingMultiplier(a);

    if (D >= 0) {
        const sqrtD = Math.sqrt(D);
        const r1 = (-b + sqrtD) / (2 * a);
        const r2 = (-b - sqrtD) / (2 * a);

        steps.push(`x1 = ${formatAlgebraNumber(r1)}`);
        steps.push(`x2 = ${formatAlgebraNumber(r2)}`);

        const text = `${lead}${formatRootFactor(r1)}${formatRootFactor(r2)}`;

        steps.push(`Faktor dari akar: ${text}`);

        return {
            text,
            steps
        };
    }

    const real = -b / (2 * a);
    const imag = Math.sqrt(-D) / (2 * a);

    steps.push('D < 0, tidak dapat difaktorkan atas bilangan real.');

    const complexText =
        `${lead}(x - (${formatComplex(real, imag)}))(x - (${formatComplex(real, -imag)}))`;

    steps.push(`Faktor kompleks: ${complexText}`);

    return {
        text: `Tidak dapat difaktorkan atas real\nBentuk kompleks: ${complexText}`,
        steps
    };
}

function calcAlgebraFactor() {
    try {
        const expr = getText('alg-factor-expr');
        const isEquation = expr.includes('=');

        let poly;

        if (isEquation) {
            const { left, right } = splitAlgebraEquation(expr);
            poly = polySub(parsePolynomial(left), parsePolynomial(right));
        } else {
            poly = parsePolynomial(expr);
        }

        const factor = factorPolynomial(poly);
        const suffix = isEquation ? ' = 0' : '';

        setResult(factor.text + suffix, factor.steps);
        saveToHistory('Aljabar Faktorisasi', (factor.text + suffix).replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// PLSV
// ==========================================
function calcAlgebraPLSV() {
    try {
        const eq = getText('alg-plsv-eq');
        const { left, right } = splitAlgebraEquation(eq);

        const L = parsePolynomial(left);
        const R = parsePolynomial(right);
        const poly = polySub(L, R);

        if (polyDegree(poly) > 1) {
            throw new Error('PLSV harus berderajat 1');
        }

        const a = poly[1] || 0;
        const c = poly[0] || 0;

        const steps = [
            `Persamaan: ${eq}`,
            `Bentuk standar: ${formatPolynomial(poly)} = 0`
        ];

        if (Math.abs(a) < ALGEBRA_EPS) {
            if (Math.abs(c) < ALGEBRA_EPS) {
                setResult('Tak hingga solusi', [...steps, 'Persamaan selalu benar.']);
            } else {
                setResult('Tidak ada solusi', [...steps, 'Persamaan tidak mungkin benar.']);
            }
            return;
        }

        const x = -c / a;

        steps.push(`${formatAlgebraNumber(a)}x + ${formatAlgebraNumber(c)} = 0`);
        steps.push(`${formatAlgebraNumber(a)}x = ${formatAlgebraNumber(-c)}`);
        steps.push(`x = ${formatAlgebraNumber(-c)} / ${formatAlgebraNumber(a)}`);
        steps.push(`x = ${formatAlgebraNumber(x)}`);

        setResult(`x = ${formatAlgebraNumber(x)}`, steps);
        saveToHistory('Aljabar PLSV', `x = ${formatAlgebraNumber(x)}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// SPLDV
// ==========================================
function parseLinearExpression2Var(expr) {
    expr = normalizeAlgebraExpression(expr);

    if (!expr) throw new Error('Ekspresi kosong');
    if (/[(){}[\]]/.test(expr)) throw new Error('Tanda kurung belum didukung');
    if (expr.includes('^')) throw new Error('Hanya persamaan linear');
    if (expr.includes('xy') || expr.includes('yx')) throw new Error('Suku xy tidak didukung');

    if (expr[0] !== '+' && expr[0] !== '-') {
        expr = '+' + expr;
    }

    if (/[^0-9xy+.\-]/.test(expr)) {
        throw new Error('Karakter tidak valid');
    }

    const result = { x: 0, y: 0, c: 0 };
    const termRegex = /([+-])([^+-]+)/g;
    let m;

    while ((m = termRegex.exec(expr)) !== null) {
        const sign = m[1] === '+' ? 1 : -1;
        const term = m[2];

        if (!term) throw new Error('Format suku tidak valid');

        if (term.includes('x') && term.includes('y')) {
            throw new Error('Suku xy tidak didukung');
        }

        if (term.includes('x')) {
            const parts = term.split('x');
            if (parts.length > 2 || parts[1]) throw new Error('Format x tidak valid');

            const coefStr = parts[0];
            let coef = coefStr === '' ? 1 : Number(coefStr);

            if (isNaN(coef)) throw new Error('Koefisien x tidak valid');

            result.x += sign * coef;
        } else if (term.includes('y')) {
            const parts = term.split('y');
            if (parts.length > 2 || parts[1]) throw new Error('Format y tidak valid');

            const coefStr = parts[0];
            let coef = coefStr === '' ? 1 : Number(coefStr);

            if (isNaN(coef)) throw new Error('Koefisien y tidak valid');

            result.y += sign * coef;
        } else {
            const constant = Number(term);
            if (isNaN(constant)) throw new Error('Konstanta tidak valid');
            result.c += sign * constant;
        }
    }

    return result;
}

function parseLinearEquation2Var(eq) {
    const { left, right } = splitAlgebraEquation(eq);

    const L = parseLinearExpression2Var(left);
    const R = parseLinearExpression2Var(right);

    return {
        a: L.x - R.x,
        b: L.y - R.y,
        c: L.c - R.c
    };
}

function calcAlgebraSPLDV() {
    try {
        const eq1 = getText('alg-spldv-eq1');
        const eq2 = getText('alg-spldv-eq2');

        const e1 = parseLinearEquation2Var(eq1);
        const e2 = parseLinearEquation2Var(eq2);

        const D = e1.a * e2.b - e2.a * e1.b;

        const steps = [
            `Persamaan 1: ${eq1}`,
            `Persamaan 2: ${eq2}`,
            `Bentuk standar 1: ${formatAlgebraNumber(e1.a)}x + ${formatAlgebraNumber(e1.b)}y + ${formatAlgebraNumber(e1.c)} = 0`,
            `Bentuk standar 2: ${formatAlgebraNumber(e2.a)}x + ${formatAlgebraNumber(e2.b)}y + ${formatAlgebraNumber(e2.c)} = 0`,
            `Determinan D = a1*b2 - a2*b1 = ${formatAlgebraNumber(D)}`
        ];

        if (Math.abs(D) < ALGEBRA_EPS) {
            const proportional =
                Math.abs(e1.a * e2.b - e2.a * e1.b) < ALGEBRA_EPS &&
                Math.abs(e1.a * e2.c - e2.a * e1.c) < ALGEBRA_EPS &&
                Math.abs(e1.b * e2.c - e2.b * e1.c) < ALGEBRA_EPS;

            if (proportional) {
                setResult('Tak hingga solusi', [...steps, 'Kedua persamaan setara.']);
            } else {
                setResult('Tidak ada solusi', [...steps, 'Kedua persamaan sejajar/tidak konsisten.']);
            }

            return;
        }

        const x = (e2.c * e1.b - e1.c * e2.b) / D;
        const y = (e2.a * e1.c - e1.a * e2.c) / D;

        steps.push(`x = (c2*b1 - c1*b2) / D`);
        steps.push(`x = ${formatAlgebraNumber(x)}`);
        steps.push(`y = (a2*c1 - a1*c2) / D`);
        steps.push(`y = ${formatAlgebraNumber(y)}`);

        const resultText =
            `x = ${formatAlgebraNumber(x)}\n` +
            `y = ${formatAlgebraNumber(y)}`;

        setResult(resultText, steps);
        saveToHistory('Aljabar SPLDV', resultText.replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// PERSAMAAN KUADRAT
// ==========================================
function calcAlgebraQuadratic() {
    try {
        const eq = getText('alg-quad-eq');

        let poly;

        if (eq.includes('=')) {
            const { left, right } = splitAlgebraEquation(eq);
            poly = polySub(parsePolynomial(left), parsePolynomial(right));
        } else {
            poly = parsePolynomial(eq);
        }

        if (polyDegree(poly) > 2) {
            throw new Error('Maksimal derajat 2');
        }

        while (poly.length < 3) poly.push(0);

        const a = poly[2] || 0;
        const b = poly[1] || 0;
        const c = poly[0] || 0;

        const steps = [
            `Persamaan: ${eq}`,
            `Bentuk standar: ${formatAlgebraNumber(a)}x² + ${formatAlgebraNumber(b)}x + ${formatAlgebraNumber(c)} = 0`
        ];

        if (Math.abs(a) < ALGEBRA_EPS) {
            if (Math.abs(b) < ALGEBRA_EPS) {
                if (Math.abs(c) < ALGEBRA_EPS) {
                    setResult('Tak hingga solusi', [...steps, 'Persamaan selalu benar.']);
                } else {
                    setResult('Tidak ada solusi', [...steps, 'Persamaan tidak mungkin benar.']);
                }
            } else {
                const x = -c / b;
                steps.push(`Karena a = 0, persamaan menjadi linear.`);
                steps.push(`x = ${formatAlgebraNumber(x)}`);
                setResult(`x = ${formatAlgebraNumber(x)}`, steps);
            }

            return;
        }

        const D = b * b - 4 * a * c;
        steps.push(`Diskriminan D = b² - 4ac = ${formatAlgebraNumber(D)}`);

        if (Math.abs(D) < ALGEBRA_EPS) {
            const x = -b / (2 * a);

            steps.push(`D = 0, akar kembar.`);
            steps.push(`x = -b / 2a = ${formatAlgebraNumber(x)}`);

            setResult(`x = ${formatAlgebraNumber(x)}`, steps);
            saveToHistory('Aljabar Kuadrat', `x = ${formatAlgebraNumber(x)}`);
            return;
        }

        if (D > 0) {
            const sqrtD = Math.sqrt(D);
            const x1 = (-b + sqrtD) / (2 * a);
            const x2 = (-b - sqrtD) / (2 * a);

            steps.push(`D > 0, dua akar real berbeda.`);
            steps.push(`x1 = (-b + √D) / 2a = ${formatAlgebraNumber(x1)}`);
            steps.push(`x2 = (-b - √D) / 2a = ${formatAlgebraNumber(x2)}`);

            const resultText =
                `x1 = ${formatAlgebraNumber(x1)}\n` +
                `x2 = ${formatAlgebraNumber(x2)}`;

            setResult(resultText, steps);
            saveToHistory('Aljabar Kuadrat', resultText.replace(/\n/g, ' | '));
            return;
        }

        const real = -b / (2 * a);
        const imag = Math.sqrt(-D) / (2 * a);

        steps.push(`D < 0, akar kompleks.`);
        steps.push(`x = ${formatComplex(real, imag)} atau x = ${formatComplex(real, -imag)}`);

        const resultText =
            `x1 = ${formatComplex(real, imag)}\n` +
            `x2 = ${formatComplex(real, -imag)}`;

        setResult(resultText, steps);
        saveToHistory('Aljabar Kuadrat', resultText.replace(/\n/g, ' | '));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

function renderStats() {
    document.getElementById('svg-shape-container').classList.add('hidden'); document.getElementById('three-container').classList.add('hidden'); document.getElementById('chart-container').classList.remove('hidden');
    document.getElementById('shape-label').innerText = ''; document.getElementById('shape-dims').innerText = ''; document.getElementById('shape-hint').innerText = '';
    const oldCards = document.getElementById('middle-panel').querySelector('.stats-cards-wrapper'); if (oldCards) oldCards.remove();
    document.getElementById('dynamic-inputs').innerHTML = `<div class="input-group"><label>Data</label><textarea id="stat-data" rows="4"></textarea></div><div class="input-group"><label>Jenis Diagram</label><select id="chart-type"><option value="bar">Batang</option><option value="line">Garis</option><option value="pie">Lingkaran</option></select></div>${mkBtn('calcStats')}`;
}
function calcStats() {
    const raw = getText('stat-data'); if (!raw.trim()) { setResult("Masukkan data!"); return; }
    const lines = raw.trim().split('\n'); const data = []; const labels = []; let counter = 1;
    for (const line of lines) { const trimmed = line.trim(); if (!trimmed) continue; const match = trimmed.match(/(-?\d+(?:[.,]\d+)?)\s*%?\s*$/); if (match) { let val = parseFloat(match[1].replace(',', '.')); let lbl = trimmed.substring(0, match.index).trim().replace(/:$/, ''); if (!lbl) lbl = `Data ${counter}`; labels.push(lbl); data.push(val); counter++; } }
    if (data.length < 2) { setResult("Minimal 2 angka!"); return; }
    const n = data.length; const sorted = [...data].sort((a, b) => a - b); const sum = data.reduce((a, b) => a + b, 0); const mean = sum / n;
    const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
    const freq = {}; data.forEach(x => freq[x] = (freq[x] || 0) + 1); const maxFreq = Math.max(...Object.values(freq)); const modus = Object.keys(freq).filter(k => freq[k] === maxFreq).join(', ');
    const range = sorted[n - 1] - sorted[0]; const variance = data.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n; const stdDev = Math.sqrt(variance);
    setResult(`Mean : ${mean.toFixed(2)}\nMedian : ${median}\nModus : ${modus}\nRange : ${range.toFixed(2)}`);
    const middlePanel = document.getElementById('middle-panel'); const oldCards = middlePanel.querySelector('.stats-cards-wrapper'); if (oldCards) oldCards.remove();
    let dataListHtml = ''; data.forEach((val, idx) => { dataListHtml += `<div class="data-item"><span>${labels[idx]}</span><span>${val}</span></div>`; });
    const cardsWrapper = document.createElement('div'); cardsWrapper.className = 'stats-cards-wrapper';
    cardsWrapper.innerHTML = `<div class="stats-cards"><div class="stat-card"><div class="stat-label">Mean</div><div class="stat-value">${mean.toFixed(2)}</div></div><div class="stat-card"><div class="stat-label">Median</div><div class="stat-value">${median}</div></div><div class="stat-card"><div class="stat-label">Modus</div><div class="stat-value" style="font-size:14px">${modus}</div></div><div class="stat-card"><div class="stat-label">Range</div><div class="stat-value">${range.toFixed(2)}</div></div><div class="stat-card"><div class="stat-label">Std Dev</div><div class="stat-value">${stdDev.toFixed(2)}</div></div><div class="stat-card"><div class="stat-label">Jumlah</div><div class="stat-value">${n}</div></div></div><div class="data-list">${dataListHtml}</div>`;
    middlePanel.appendChild(cardsWrapper); const chartType = document.getElementById('chart-type').value; renderStatsChart(data, labels, chartType); saveToHistory('Statistika', `Mean: ${mean.toFixed(2)}`);
}

function ensureDefaultResultPanel() {
    const resultPanel = document.querySelector('.result-panel');
    if (!resultPanel) return;

    const layout = document.querySelector('.calc-layout');
    if (layout) layout.classList.remove('root-layout');

    resultPanel.classList.remove('hidden', 'geo-3d-active');

    if (document.getElementById('result-value')) return;

    resultPanel.style.cssText = '';
    resultPanel.innerHTML = `
        <div class="result-header">
            <div class="result-label">Hasil</div>
            <div class="result-actions">
                <button class="copy-btn" onclick="copyResult()">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span id="copy-text">Salin</span>
                </button>
                <button class="export-btn" onclick="toggleExportMenu()">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Export
                </button>
            </div>
        </div>
        <div class="result-content">
            <div id="result-value" class="result-value">—</div>
        </div>
        <div id="step-by-step" class="step-by-step hidden">
            <div class="step-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                Langkah Pengerjaan
            </div>
            <div id="steps-content" class="steps-content"></div>
        </div>
        <div class="result-footer">
            <span>Jarvis Engine•v3.0</span>
        </div>
    `;
}

function getSmallestDivisor(n) {
    if (n <= 3) return null;
    if (n % 2 === 0) return 2;

    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return i;
    }

    return null;
}

function buildFactorTreeHTML(n) {
    if (n <= 1) return '';

    const divisor = getSmallestDivisor(n);

    if (!divisor) {
        return `<li><span class="kpk-node prime">${n}</span></li>`;
    }

    const left = divisor;
    const right = n / divisor;

    return `
        <li>
            <span class="kpk-node composite">${n}</span>
            <ul>
                ${buildFactorTreeHTML(left)}
                ${buildFactorTreeHTML(right)}
            </ul>
        </li>
    `;
}

function getPrimeFactorMap(n) {
    const map = {};
    let x = n;

    while (x % 2 === 0) {
        map[2] = (map[2] || 0) + 1;
        x /= 2;
    }

    for (let p = 3; p * p <= x; p += 2) {
        while (x % p === 0) {
            map[p] = (map[p] || 0) + 1;
            x /= p;
        }
    }

    if (x > 1) {
        map[x] = (map[x] || 0) + 1;
    }

    return map;
}

function primeFactorsFromMap(map) {
    const result = [];

    Object.keys(map)
        .sort((a, b) => a - b)
        .forEach(p => {
            for (let i = 0; i < map[p]; i++) {
                result.push(Number(p));
            }
        });

    return result;
}

function computeFPBFromMaps(maps) {
    if (!maps.length) return 0n;

    let result = 1n;
    const first = maps[0];

    for (const p in first) {
        let minExp = first[p];
        let common = true;

        for (let i = 1; i < maps.length; i++) {
            if (!(p in maps[i])) {
                common = false;
                break;
            }

            minExp = Math.min(minExp, maps[i][p]);
        }

        if (common) {
            result *= BigInt(p) ** BigInt(minExp);
        }
    }

    return result;
}

function computeKPKFromMaps(maps) {
    const maxExp = {};

    maps.forEach(map => {
        for (const p in map) {
            maxExp[p] = Math.max(maxExp[p] || 0, map[p]);
        }
    });

    let result = 1n;

    for (const p in maxExp) {
        result *= BigInt(p) ** BigInt(maxExp[p]);
    }

    return result;
}

function formatBigNumber(value) {
    if (typeof value === 'bigint') {
        return value.toLocaleString('id-ID');
    }

    return Number(value).toLocaleString('id-ID');
}

function renderKPK() {
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    container.innerHTML = `
        <div class="kpk-dashboard">
            <div class="kpk-header-banner">
                <div class="kpk-header-icon">#</div>
                <div class="kpk-header-info">
                    <div class="kpk-header-title">KPK / FPB</div>
                    <div class="kpk-header-sub">Faktor Prima • Pohon Faktor • Multi-Angka</div>
                </div>
                <div class="kpk-header-chip">N = ∏ p^e</div>
            </div>
            <div class="kpk-card">
                <div class="kpk-card-header">
                    <div class="kpk-card-icon">🌳</div>
                    <div class="kpk-card-info">
                        <div class="kpk-card-title">Factor Tree Engine</div>
                        <div class="kpk-card-formula">FPB = ∏ p^min • KPK = ∏ p^max</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Angka (pisahkan dengan spasi)</label>
                    <input type="text" id="kpk-data" placeholder="12 18 24">
                </div>
                <button type="button" class="btn-calc" id="kpk-calc-btn">Hitung FPB & KPK</button>
                <div class="kpk-note">
                    Contoh cepat (klik untuk mengisi):<br>
                    <button type="button" class="kpk-example" data-kpk="12 18">12 18</button>
                    <button type="button" class="kpk-example" data-kpk="12 18 24">12 18 24</button>
                    <button type="button" class="kpk-example" data-kpk="36 48 60">36 48 60</button>
                    <button type="button" class="kpk-example" data-kpk="7 14 21 28">7 14 21 28</button>
                    <br><br>
                    Pohon faktor setiap angka akan muncul di panel kanan.
                </div>
            </div>
        </div>
    `;
    // ✅ FIX gaya lama: bind pakai addEventListener, anti bug "tidak bisa dipencet"
    const btn = document.getElementById('kpk-calc-btn');
    if (btn) btn.addEventListener('click', calcKPK);
    container.querySelectorAll('.kpk-example').forEach(ch => {
        ch.addEventListener('click', function () {
            const inp = document.getElementById('kpk-data');
            if (inp) { inp.value = ch.dataset.kpk; inp.focus(); }
        });
    });
    // Panel kanan (pohon faktor) — id kpk-tree WAJIB tetap
    const resultPanel = document.querySelector('.result-panel');
    if (!resultPanel) return;
    resultPanel.classList.remove('hidden');
    resultPanel.style.overflow = 'auto';
    resultPanel.innerHTML = `
        <div class="result-header">
            <div class="result-label">Pohon Faktor</div>
        </div>
        <div class="result-content kpk-tree-content" id="kpk-tree">
            <div class="kpk-empty">Masukkan minimal 2 angka, lalu tekan Hitung.</div>
        </div>
        <div class="result-footer">
            <span>Jarvis Engine•v3.0</span>
        </div>
    `;
}

function gcd(a, b) { return b === 0 ? Math.abs(a) : gcd(b, a % b); }

function calcKPK() {
    const raw = getText('kpk-data');
    const nums = raw
        .split(/\s+/)
        .map(Number)
        .filter(n => Number.isInteger(n) && n > 1);

    const treeEl = document.getElementById('kpk-tree');
    if (!treeEl) return;

    if (nums.length < 2) {
        treeEl.innerHTML = `
            <div class="kpk-error">
                Masukkan minimal 2 bilangan bulat lebih dari 1.
            </div>
        `;
        return;
    }

    const maps = nums.map(getPrimeFactorMap);

    const fpb = computeFPBFromMaps(maps);
    const kpk = computeKPKFromMaps(maps);

    treeEl.innerHTML = `
        <div class="kpk-summary">
            <div class="kpk-summary-item">
                <span>FPB</span>
                <strong>${formatBigNumber(fpb)}</strong>
            </div>

            <div class="kpk-summary-item">
                <span>KPK</span>
                <strong>${formatBigNumber(kpk)}</strong>
            </div>
        </div>

        <div class="kpk-trees">
            ${nums.map((n, index) => `
                <div class="kpk-tree-card">
                    <div class="kpk-tree-title">${n}</div>
                    <div class="kpk-factor-line">
                        ${n} = ${primeFactorsFromMap(maps[index]).join(' × ')}
                    </div>
                    <div class="kpk-tree">
                        <ul>
                            ${buildFactorTreeHTML(n)}
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    saveToHistory('KPK / FPB', `FPB: ${formatBigNumber(fpb)}, KPK: ${formatBigNumber(kpk)}`);
}

// ==========================================
// MATRIKS & VEKTOR LENGKAP
// ==========================================
let currentMatrixTab = 'operasi';
const MATRIX_EPS = 1e-10;

function renderMatrix() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const threeContainer = document.getElementById('three-container');
    if (threeContainer) threeContainer.classList.add('hidden');
    const svgContainer = document.getElementById('svg-shape-container');
    if (svgContainer) svgContainer.classList.add('hidden');
    const chartContainer = document.getElementById('chart-container');
    if (chartContainer) chartContainer.classList.add('hidden');
    const middlePanel = document.getElementById('middle-panel');
    if (middlePanel) middlePanel.classList.add('hidden');
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const tabs = [
        { id: 'operasi', label: 'Operasi' },
        { id: 'detinv', label: 'Det & Invers' },
        { id: 'spl', label: 'SPL' },
        { id: 'vektor', label: 'Vektor' },
        { id: 'properti', label: 'Properti' }
    ];
    container.innerHTML = `
        <div class="matrix-dashboard">
            <div class="mtx-header-banner">
                <div class="mtx-header-icon">[ ]</div>
                <div class="mtx-header-info">
                    <div class="mtx-header-title">MATRIKS & VEKTOR</div>
                    <div class="mtx-header-sub">Operasi • Det & Invers • SPL • Vektor • Properti</div>
                </div>
                <div class="mtx-header-chip">A·x = b</div>
            </div>
            <div class="matrix-tabs">
                ${tabs.map(t => `
                    <button type="button"
                            class="matrix-tab-btn ${t.id === currentMatrixTab ? 'active' : ''}"
                            data-tab="${t.id}">
                        ${t.label}
                    </button>
                `).join('')}
            </div>
            <div id="matrix-content">
                ${getMatrixTabHTML()}
            </div>
        </div>
    `;
    // ✅ ANTI-BUG: binding langsung (backup kedua)
    container.querySelectorAll('.matrix-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchMatrixTab(btn.dataset.tab);
        });
    });
    if (currentMatrixTab === 'operasi') updateMatrixOperationFields();
    if (currentMatrixTab === 'spl') updateSPLFields();
    if (currentMatrixTab === 'vektor') updateVectorFields();
}

function switchMatrixTab(tab) {
    currentMatrixTab = tab;
    const content = document.getElementById('matrix-content');
    if (content) content.innerHTML = getMatrixTabHTML();
    document.querySelectorAll('.matrix-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    if (tab === 'operasi') updateMatrixOperationFields();
    if (tab === 'spl') updateSPLFields();
    if (tab === 'vektor') updateVectorFields();
}

function getMatrixTabHTML() {
    if (currentMatrixTab === 'operasi') {
        return `
            <div class="mtx-card">
                <div class="mtx-card-header">
                    <div class="mtx-card-icon">➕</div>
                    <div class="mtx-card-info">
                        <div class="mtx-card-title">Operasi Matriks</div>
                        <div class="mtx-card-formula">A+B, A−B, A×B, k·A, Aᵀ, Aⁿ</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Operasi</label>
                    <select id="mat-op" onchange="updateMatrixOperationFields()">
                        <option value="add">A + B</option>
                        <option value="sub">A − B</option>
                        <option value="mul">A × B</option>
                        <option value="scalar">k × A</option>
                        <option value="transpose">Transpose A</option>
                        <option value="power">A^n</option>
                    </select>
                </div>
                <div id="mat-op-fields"></div>
                <button class="btn-calc" onclick="calcMatrixOperation()">Hitung</button>
                <div class="matrix-note">
                    Format matriks:<br>
                    <span class="matrix-example">1 2 3; 4 5 6</span><br>
                    atau pakai Enter untuk baris baru.<br><br>
                    Kolom dipisahkan spasi atau koma.<br>
                    Baris dipisahkan titik koma atau Enter.<br>
                    Desimal menggunakan titik.
                </div>
            </div>
        `;
    }
    if (currentMatrixTab === 'detinv') {
        return `
            <div class="mtx-card">
                <div class="mtx-card-header">
                    <div class="mtx-card-icon">🧮</div>
                    <div class="mtx-card-info">
                        <div class="mtx-card-title">Determinan & Invers</div>
                        <div class="mtx-card-formula">det(A) • A⁻¹</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Mode</label>
                    <select id="mat-di-mode">
                        <option value="det">Determinan</option>
                        <option value="inv">Invers</option>
                        <option value="both">Determinan + Invers</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Matriks Persegi</label>
                    <textarea id="mat-di-a" class="matrix-textarea" placeholder="1 2; 3 4"></textarea>
                </div>
                <button class="btn-calc" onclick="calcDetInv()">Hitung</button>
                <div class="matrix-note">
                    Contoh:<br>
                    <span class="matrix-example">1 2; 3 4</span><br>
                    <span class="matrix-example">2 0 1; 1 3 2; 1 1 1</span><br><br>
                    Invers hanya ada jika determinan ≠ 0.
                </div>
            </div>
        `;
    }
    if (currentMatrixTab === 'spl') {
        return `
            <div class="mtx-card">
                <div class="mtx-card-header">
                    <div class="mtx-card-icon">🔗</div>
                    <div class="mtx-card-info">
                        <div class="mtx-card-title">Sistem Persamaan Linear</div>
                        <div class="mtx-card-formula">A·x = b</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Mode Input</label>
                    <select id="spl-mode" onchange="updateSPLFields()">
                        <option value="augmented">Matriks Augmented [A|b]</option>
                        <option value="ab">Matriks A dan Vektor b</option>
                    </select>
                </div>
                <div id="spl-fields"></div>
                <button class="btn-calc" onclick="calcSPL()">Selesaikan</button>
                <div class="matrix-note">
                    Contoh augmented:<br>
                    <span class="matrix-example">2 1 | 5; 1 3 | 10</span><br><br>
                    Contoh A dan b:<br>
                    A = <span class="matrix-example">2 1; 1 3</span><br>
                    b = <span class="matrix-example">5; 10</span>
                </div>
            </div>
        `;
    }
    if (currentMatrixTab === 'vektor') {
        return `
            <div class="mtx-card">
                <div class="mtx-card-header">
                    <div class="mtx-card-icon">🧭</div>
                    <div class="mtx-card-info">
                        <div class="mtx-card-title">Vektor</div>
                        <div class="mtx-card-formula">|A|, A·B, A×B, θ, proyeksi</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Operasi Vektor</label>
                    <select id="vec-op" onchange="updateVectorFields()">
                        <option value="magnitude">Panjang Vektor |A|</option>
                        <option value="normalize">Normalisasi A</option>
                        <option value="dot">Dot Product A · B</option>
                        <option value="cross">Cross Product A × B (3D)</option>
                        <option value="angle">Sudut antara A dan B</option>
                        <option value="projection">Proyeksi A pada B</option>
                    </select>
                </div>
                <div id="vec-fields"></div>
                <button class="btn-calc" onclick="calcVector()">Hitung</button>
                <div class="matrix-note">
                    Format vektor:<br>
                    <span class="matrix-example">1, 2, 3</span><br>
                    <span class="matrix-example">4 5 6</span><br>
                    <span class="matrix-example">(2, -1, 5)</span>
                </div>
            </div>
        `;
    }
    if (currentMatrixTab === 'properti') {
        return `
            <div class="mtx-card">
                <div class="mtx-card-header">
                    <div class="mtx-card-icon">📋</div>
                    <div class="mtx-card-info">
                        <div class="mtx-card-title">Properti Matriks</div>
                        <div class="mtx-card-formula">trace • rank • norm Frobenius</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Matriks</label>
                    <textarea id="mat-prop-a" class="matrix-textarea" placeholder="1 0; 0 1"></textarea>
                </div>
                <button class="btn-calc" onclick="calcMatrixProperties()">Analisis</button>
                <div class="matrix-note">
                    Analisis meliputi:<br>
                    ordo, trace, determinan, rank, norm Frobenius,<br>
                    matriks persegi, diagonal, identitas, simetris, singular.
                </div>
            </div>
        `;
    }
    return '';
}

// ==========================================
// DYNAMIC FIELDS
// ==========================================
function updateMatrixOperationFields() {
    const op = document.getElementById('mat-op').value;
    const fields = document.getElementById('mat-op-fields');
    if (!fields) return;

    const areaA = `
        <div class="input-group">
            <label>Matriks A</label>
            <textarea id="mat-op-a" class="matrix-textarea" placeholder="1 2; 3 4"></textarea>
        </div>
    `;

    const areaB = `
        <div class="input-group">
            <label>Matriks B</label>
            <textarea id="mat-op-b" class="matrix-textarea" placeholder="5 6; 7 8"></textarea>
        </div>
    `;

    const scalarInput = `
        <div class="input-group">
            <label>Skalar k</label>
            <input type="text" id="mat-op-k" placeholder="2">
        </div>
    `;

    const powerInput = `
        <div class="input-group">
            <label>Pangkat n</label>
            <input type="text" id="mat-op-n" placeholder="2">
        </div>
    `;

    let html = '';

    if (op === 'add' || op === 'sub' || op === 'mul') {
        html = areaA + areaB;
    } else if (op === 'scalar') {
        html = areaA + scalarInput;
    } else if (op === 'transpose') {
        html = areaA;
    } else if (op === 'power') {
        html = areaA + powerInput;
    }

    fields.innerHTML = html;
}

function updateSPLFields() {
    const mode = document.getElementById('spl-mode').value;
    const fields = document.getElementById('spl-fields');
    if (!fields) return;

    if (mode === 'augmented') {
        fields.innerHTML = `
            <div class="input-group">
                <label>Matriks Augmented [A|b]</label>
                <textarea id="spl-aug" class="matrix-textarea" placeholder="2 1 | 5; 1 3 | 10"></textarea>
            </div>
        `;
    } else {
        fields.innerHTML = `
            <div class="input-group">
                <label>Matriks Koefisien A</label>
                <textarea id="spl-a" class="matrix-textarea" placeholder="2 1; 1 3"></textarea>
            </div>

            <div class="input-group">
                <label>Vektor b</label>
                <textarea id="spl-b" class="matrix-textarea" placeholder="5; 10"></textarea>
            </div>
        `;
    }
}

function updateVectorFields() {
    const op = document.getElementById('vec-op').value;
    const fields = document.getElementById('vec-fields');
    if (!fields) return;

    const vecA = `
        <div class="input-group">
            <label>Vektor A</label>
            <input type="text" id="vec-a" placeholder="1, 2, 3">
        </div>
    `;

    const vecB = `
        <div class="input-group">
            <label>Vektor B</label>
            <input type="text" id="vec-b" placeholder="4, 5, 6">
        </div>
    `;

    if (op === 'magnitude' || op === 'normalize') {
        fields.innerHTML = vecA;
    } else {
        fields.innerHTML = vecA + vecB;
    }
}

// ==========================================
// PARSER & FORMATTER
// ==========================================
function parseMatrixText(raw) {
    const text = String(raw || '')
        .replace(/[\[\]]/g, '')
        .replace(/\|/g, ' ')
        .trim();

    if (!text) throw new Error('Matriks kosong');

    const rows = text
        .split(/\n|;/)
        .map(r => r.trim())
        .filter(Boolean);

    if (!rows.length) throw new Error('Matriks kosong');

    const matrix = rows.map(row => {
        const nums = row
            .split(/[,\s]+/)
            .filter(Boolean)
            .map(Number);

        if (nums.some(isNaN)) {
            throw new Error('Elemen matriks tidak valid');
        }

        return nums;
    });

    const cols = matrix[0].length;

    if (matrix.some(row => row.length !== cols)) {
        throw new Error('Jumlah kolom tidak konsisten');
    }

    return matrix;
}

function parseVectorText(raw) {
    const s = String(raw || '')
        .replace(/[\[\](){}<>]/g, '')
        .trim();

    if (!s) throw new Error('Vektor kosong');

    const nums = s
        .split(/[\n,;\s]+/)
        .filter(Boolean)
        .map(Number);

    if (!nums.length || nums.some(isNaN)) {
        throw new Error('Vektor tidak valid');
    }

    return nums;
}

function formatMatrixNumber(x) {
    if (!isFinite(x)) return '∞';
    if (Math.abs(x) < MATRIX_EPS) return '0';

    if (Math.abs(x) >= 1e12 || Math.abs(x) < 1e-9) {
        return x.toExponential(4);
    }

    return String(parseFloat(x.toFixed(6)));
}

function formatMatrix(M) {
    const strs = M.map(row => row.map(formatMatrixNumber));
    const widths = [];

    for (let j = 0; j < strs[0].length; j++) {
        widths[j] = Math.max(...strs.map(row => row[j].length));
    }

    return strs
        .map(row => '[ ' + row.map((s, j) => s.padStart(widths[j])).join('  ') + ' ]')
        .join('\n');
}

function formatVector(v) {
    return '(' + v.map(formatMatrixNumber).join(', ') + ')';
}

// ==========================================
// MATRIX CORE OPERATIONS
// ==========================================
function isSquareMatrix(M) {
    return M.length > 0 && M.every(row => row.length === M.length);
}

function identityMatrix(n) {
    return Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
    );
}

function matAdd(A, B) {
    if (A.length !== B.length || A[0].length !== B[0].length) {
        throw new Error('Ukuran matriks harus sama');
    }

    return A.map((row, i) => row.map((v, j) => v + B[i][j]));
}

function matSub(A, B) {
    if (A.length !== B.length || A[0].length !== B[0].length) {
        throw new Error('Ukuran matriks harus sama');
    }

    return A.map((row, i) => row.map((v, j) => v - B[i][j]));
}

function matScalar(k, A) {
    return A.map(row => row.map(v => k * v));
}

function matMul(A, B) {
    const rowsA = A.length;
    const colsA = A[0].length;
    const colsB = B[0].length;

    if (colsA !== B.length) {
        throw new Error(`Kolom A (${colsA}) harus sama dengan baris B (${B.length})`);
    }

    const C = Array.from({ length: rowsA }, () => Array(colsB).fill(0));

    for (let i = 0; i < rowsA; i++) {
        for (let k = 0; k < colsA; k++) {
            if (Math.abs(A[i][k]) < MATRIX_EPS) continue;

            for (let j = 0; j < colsB; j++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return C;
}

function matTranspose(A) {
    return A[0].map((_, j) => A.map(row => row[j]));
}

function matPow(M, n) {
    if (!isSquareMatrix(M)) {
        throw new Error('Pangkat matriks hanya untuk matriks persegi');
    }

    if (n < 0) {
        M = inverseMatrix(M);
        n = -n;
    }

    let result = identityMatrix(M.length);
    let base = M.map(row => [...row]);

    while (n > 0) {
        if (n % 2 === 1) result = matMul(result, base);
        base = matMul(base, base);
        n = Math.floor(n / 2);
    }

    return result;
}

function determinantMatrix(M) {
    if (!isSquareMatrix(M)) {
        throw new Error('Determinan hanya untuk matriks persegi');
    }

    const n = M.length;
    const a = M.map(row => [...row]);
    let det = 1;

    for (let i = 0; i < n; i++) {
        let pivot = i;

        for (let r = i + 1; r < n; r++) {
            if (Math.abs(a[r][i]) > Math.abs(a[pivot][i])) pivot = r;
        }

        if (Math.abs(a[pivot][i]) < MATRIX_EPS) return 0;

        if (pivot !== i) {
            [a[i], a[pivot]] = [a[pivot], a[i]];
            det = -det;
        }

        det *= a[i][i];

        const inv = 1 / a[i][i];

        for (let r = i + 1; r < n; r++) {
            const factor = a[r][i] * inv;

            for (let c = i; c < n; c++) {
                a[r][c] -= factor * a[i][c];
            }
        }
    }

    return det;
}

function inverseMatrix(M) {
    if (!isSquareMatrix(M)) {
        throw new Error('Invers hanya untuk matriks persegi');
    }

    const n = M.length;
    const aug = M.map((row, i) => [
        ...row,
        ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
    ]);

    for (let col = 0; col < n; col++) {
        let pivot = col;

        for (let r = col; r < n; r++) {
            if (Math.abs(aug[r][col]) > Math.abs(aug[pivot][col])) pivot = r;
        }

        if (Math.abs(aug[pivot][col]) < MATRIX_EPS) {
            throw new Error('Matriks singular, invers tidak ada');
        }

        [aug[col], aug[pivot]] = [aug[pivot], aug[col]];

        const pv = aug[col][col];

        for (let j = 0; j < 2 * n; j++) {
            aug[col][j] /= pv;
        }

        for (let r = 0; r < n; r++) {
            if (r === col) continue;

            const factor = aug[r][col];

            if (Math.abs(factor) < MATRIX_EPS) continue;

            for (let j = 0; j < 2 * n; j++) {
                aug[r][j] -= factor * aug[col][j];
            }
        }
    }

    return aug.map(row => row.slice(n));
}

function matrixRank(M) {
    const a = M.map(row => [...row]);
    const rows = a.length;
    const cols = a[0].length;
    let rank = 0;

    for (let col = 0; col < cols && rank < rows; col++) {
        let pivot = rank;

        for (let r = rank + 1; r < rows; r++) {
            if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
        }

        if (Math.abs(a[pivot][col]) < MATRIX_EPS) continue;

        [a[rank], a[pivot]] = [a[pivot], a[rank]];

        for (let r = 0; r < rows; r++) {
            if (r === rank) continue;

            const factor = a[r][col] / a[rank][col];

            if (Math.abs(factor) < MATRIX_EPS) continue;

            for (let j = col; j < cols; j++) {
                a[r][j] -= factor * a[rank][j];
            }
        }

        rank++;
    }

    return rank;
}

function solveLinearSystem(A, b) {
    const m = A.length;
    const n = A[0].length;

    if (b.length !== m) {
        throw new Error('Jumlah baris A dan panjang b harus sama');
    }

    const aug = A.map((row, i) => [...row, b[i]]);
    const where = new Array(n).fill(-1);
    let row = 0;

    for (let col = 0; col < n && row < m; col++) {
        let sel = row;

        for (let i = row; i < m; i++) {
            if (Math.abs(aug[i][col]) > Math.abs(aug[sel][col])) sel = i;
        }

        if (Math.abs(aug[sel][col]) < MATRIX_EPS) continue;

        [aug[row], aug[sel]] = [aug[sel], aug[row]];
        where[col] = row;

        const pivot = aug[row][col];

        for (let j = col; j <= n; j++) {
            aug[row][j] /= pivot;
        }

        for (let i = 0; i < m; i++) {
            if (i === row) continue;

            const factor = aug[i][col];

            if (Math.abs(factor) < MATRIX_EPS) continue;

            for (let j = col; j <= n; j++) {
                aug[i][j] -= factor * aug[row][j];
            }
        }

        row++;
    }

    const x = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        if (where[i] !== -1) x[i] = aug[where[i]][n];
    }

    for (let i = 0; i < m; i++) {
        let sum = 0;

        for (let j = 0; j < n; j++) {
            sum += A[i][j] * x[j];
        }

        if (Math.abs(sum - b[i]) > 1e-6) {
            return { type: 'none' };
        }
    }

    if (where.includes(-1)) {
        return { type: 'infinite', x };
    }

    return { type: 'unique', x };
}

// ==========================================
// TAB 1: OPERASI MATRIKS
// ==========================================
function calcMatrixOperation() {
    try {
        const op = document.getElementById('mat-op').value;

        let A = null;
        let B = null;
        let result = null;
        let steps = [];

        if (['add', 'sub', 'mul', 'scalar', 'transpose', 'power'].includes(op)) {
            A = parseMatrixText(getText('mat-op-a'));
        }

        if (['add', 'sub', 'mul'].includes(op)) {
            B = parseMatrixText(getText('mat-op-b'));
        }

        if (op === 'add') {
            result = matAdd(A, B);
            steps = [
                `Ukuran A: ${A.length}×${A[0].length}`,
                `Ukuran B: ${B.length}×${B[0].length}`,
                'Jumlahkan elemen yang seletak'
            ];
        } else if (op === 'sub') {
            result = matSub(A, B);
            steps = [
                `Ukuran A: ${A.length}×${A[0].length}`,
                `Ukuran B: ${B.length}×${B[0].length}`,
                'Kurangkan elemen yang seletak'
            ];
        } else if (op === 'mul') {
            result = matMul(A, B);
            steps = [
                `Ukuran A: ${A.length}×${A[0].length}`,
                `Ukuran B: ${B.length}×${B[0].length}`,
                'Perkalian baris × kolom'
            ];
        } else if (op === 'scalar') {
            const kRaw = getText('mat-op-k');
            if (!kRaw) throw new Error('Skalar k harus diisi');

            const k = Number(kRaw);
            if (isNaN(k)) throw new Error('Skalar tidak valid');

            result = matScalar(k, A);
            steps = [
                `Skalar k = ${formatMatrixNumber(k)}`,
                `Ukuran A: ${A.length}×${A[0].length}`,
                'Kalikan setiap elemen dengan k'
            ];
        } else if (op === 'transpose') {
            result = matTranspose(A);
            steps = [
                `Ukuran A: ${A.length}×${A[0].length}`,
                'Baris menjadi kolom, kolom menjadi baris'
            ];
        } else if (op === 'power') {
            const nRaw = getText('mat-op-n');
            if (!nRaw) throw new Error('Pangkat n harus diisi');

            const n = Number(nRaw);
            if (!Number.isInteger(n)) throw new Error('Pangkat harus bilangan bulat');

            result = matPow(A, n);
            steps = [
                `Ukuran A: ${A.length}×${A[0].length}`,
                `Pangkat n = ${n}`,
                n < 0
                    ? 'Pangkat negatif dihitung sebagai invers(A)^|n|'
                    : 'Pangkat dihitung dengan perkalian matriks berulang'
            ];
        } else {
            throw new Error('Operasi tidak valid');
        }

        const resultText = `Hasil:\n${formatMatrix(result)}`;

        setResult(resultText, steps);
        saveToHistory('Matriks Operasi', op.toUpperCase());
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 2: DETERMINAN & INVERS
// ==========================================
function calcDetInv() {
    try {
        const mode = document.getElementById('mat-di-mode').value;
        const M = parseMatrixText(getText('mat-di-a'));

        if (!isSquareMatrix(M)) {
            throw new Error('Matriks harus persegi');
        }

        const det = determinantMatrix(M);
        let resultText = '';
        let steps = [
            `Ukuran matriks: ${M.length}×${M.length}`,
            `Determinan = ${formatMatrixNumber(det)}`
        ];

        if (mode === 'det') {
            resultText = `Determinan = ${formatMatrixNumber(det)}`;
        } else if (mode === 'inv') {
            if (Math.abs(det) < MATRIX_EPS) {
                throw new Error('Determinan = 0, matriks singular, invers tidak ada');
            }

            const inv = inverseMatrix(M);

            resultText = `Invers:\n${formatMatrix(inv)}`;
            steps.push('Invers dihitung dengan Gauss-Jordan');
        } else {
            if (Math.abs(det) < MATRIX_EPS) {
                resultText =
                    `Determinan = ${formatMatrixNumber(det)}\n` +
                    `Invers tidak ada karena matriks singular`;
            } else {
                const inv = inverseMatrix(M);

                resultText =
                    `Determinan = ${formatMatrixNumber(det)}\n\n` +
                    `Invers:\n${formatMatrix(inv)}`;

                steps.push('Invers dihitung dengan Gauss-Jordan');
            }
        }

        setResult(resultText, steps);
        saveToHistory('Matriks Det/Inv', `det=${formatMatrixNumber(det)}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 3: SISTEM PERSAMAAN LINEAR
// ==========================================
function calcSPL() {
    try {
        const mode = document.getElementById('spl-mode').value;

        let A;
        let b;

        if (mode === 'augmented') {
            const M = parseMatrixText(getText('spl-aug'));

            if (M[0].length < 2) {
                throw new Error('Matriks augmented minimal punya 2 kolom');
            }

            A = M.map(row => row.slice(0, -1));
            b = M.map(row => row[row.length - 1]);
        } else {
            A = parseMatrixText(getText('spl-a'));
            b = parseVectorText(getText('spl-b'));
        }

        const solution = solveLinearSystem(A, b);

        let resultText = '';
        let steps = [
            `Jumlah persamaan: ${A.length}`,
            `Jumlah variabel: ${A[0].length}`,
            'Metode: eliminasi Gauss-Jordan'
        ];

        if (solution.type === 'none') {
            resultText = 'Tidak ada solusi';
            steps.push('Sistem tidak konsisten');
        } else if (solution.type === 'infinite') {
            resultText =
                'Tak hingga solusi\n' +
                'Salah satu solusi dasar:\n' +
                solution.x.map((v, i) => `x${i + 1} = ${formatMatrixNumber(v)}`).join('\n');

            steps.push('Ada variabel bebas');
        } else {
            resultText = solution.x
                .map((v, i) => `x${i + 1} = ${formatMatrixNumber(v)}`)
                .join('\n');

            steps.push('Sistem memiliki solusi unik');
        }

        setResult(resultText, steps);
        saveToHistory('Matriks SPL', solution.type);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 4: VEKTOR
// ==========================================
function vectorMagnitude(v) {
    return Math.sqrt(v.reduce((sum, x) => sum + x * x, 0));
}

function vectorDot(A, B) {
    if (A.length !== B.length) {
        throw new Error('Dimensi vektor harus sama');
    }

    return A.reduce((sum, x, i) => sum + x * B[i], 0);
}

function vectorCross(A, B) {
    if (A.length !== 3 || B.length !== 3) {
        throw new Error('Cross product hanya untuk vektor 3D');
    }

    return [
        A[1] * B[2] - A[2] * B[1],
        A[2] * B[0] - A[0] * B[2],
        A[0] * B[1] - A[1] * B[0]
    ];
}

function calcVector() {
    try {
        const op = document.getElementById('vec-op').value;
        const A = parseVectorText(getText('vec-a'));

        let resultText = '';
        let steps = [`Vektor A = ${formatVector(A)}`];

        if (op === 'magnitude') {
            const mag = vectorMagnitude(A);

            resultText = `|A| = ${formatMatrixNumber(mag)}`;
            steps.push('|A| = √(Σ komponen²)');
        } else if (op === 'normalize') {
            const mag = vectorMagnitude(A);

            if (mag < MATRIX_EPS) {
                throw new Error('Vektor nol tidak bisa dinormalisasi');
            }

            const unit = A.map(x => x / mag);

            resultText = `Vektor satuan A = ${formatVector(unit)}`;
            steps.push(`|A| = ${formatMatrixNumber(mag)}`);
            steps.push('Setiap komponen dibagi |A|');
        } else {
            const B = parseVectorText(getText('vec-b'));
            steps.push(`Vektor B = ${formatVector(B)}`);

            if (op === 'dot') {
                const dot = vectorDot(A, B);

                resultText = `A · B = ${formatMatrixNumber(dot)}`;
                steps.push('Dot product = Σ(Aᵢ × Bᵢ)');
            } else if (op === 'cross') {
                const cross = vectorCross(A, B);

                resultText = `A × B = ${formatVector(cross)}`;
                steps.push('Cross product hanya berlaku di 3D');
            } else if (op === 'angle') {
                const magA = vectorMagnitude(A);
                const magB = vectorMagnitude(B);

                if (magA < MATRIX_EPS || magB < MATRIX_EPS) {
                    throw new Error('Vektor nol tidak memiliki sudut');
                }

                let cos = vectorDot(A, B) / (magA * magB);
                cos = Math.min(1, Math.max(-1, cos));

                const rad = Math.acos(cos);
                const deg = rad * 180 / Math.PI;

                resultText =
                    `Sudut = ${formatMatrixNumber(deg)}°\n` +
                    `Sudut = ${formatMatrixNumber(rad)} rad`;

                steps.push('cos θ = (A · B) / (|A| |B|)');
            } else if (op === 'projection') {
                const dotBB = vectorDot(B, B);

                if (dotBB < MATRIX_EPS) {
                    throw new Error('Vektor B tidak boleh nol');
                }

                const scalar = vectorDot(A, B) / dotBB;
                const proj = B.map(x => x * scalar);

                resultText =
                    `Proyeksi skalar = ${formatMatrixNumber(scalar)}\n` +
                    `Proyeksi vektor = ${formatVector(proj)}`;

                steps.push('proj_B(A) = ((A · B) / (B · B)) × B');
            } else {
                throw new Error('Operasi vektor tidak valid');
            }
        }

        setResult(resultText, steps);
        saveToHistory('Vektor', op);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TAB 5: PROPERTI MATRIKS
// ==========================================
function calcMatrixProperties() {
    try {
        const M = parseMatrixText(getText('mat-prop-a'));

        const rows = M.length;
        const cols = M[0].length;
        const square = rows === cols;

        let det = null;
        let trace = null;

        if (square) {
            det = determinantMatrix(M);
            trace = M.reduce((sum, row, i) => sum + row[i], 0);
        }

        const rank = matrixRank(M);
        const norm = Math.sqrt(M.flat().reduce((sum, x) => sum + x * x, 0));

        const isZero = M.flat().every(x => Math.abs(x) < MATRIX_EPS);

        let types = [];

        if (square) {
            types.push('Persegi');

            const isDiagonal = M.every((row, i) =>
                row.every((v, j) => (i === j ? true : Math.abs(v) < MATRIX_EPS))
            );

            const isIdentity = isDiagonal && M.every((row, i) =>
                Math.abs(row[i] - 1) < MATRIX_EPS
            );

            const isSymmetric = M.every((row, i) =>
                row.every((v, j) => Math.abs(v - M[j][i]) < MATRIX_EPS)
            );

            if (isIdentity) types.push('Identitas');
            else if (isDiagonal) types.push('Diagonal');

            if (isSymmetric) types.push('Simetris');

            if (Math.abs(det) < MATRIX_EPS) types.push('Singular');
            else types.push('Non-singular');
        } else {
            types.push('Persegi Panjang');
        }

        if (isZero) types.push('Matriks Nol');

        const resultText = [
            `Ordo: ${rows}×${cols}`,
            square ? `Trace: ${formatMatrixNumber(trace)}` : 'Trace: -',
            square ? `Determinan: ${formatMatrixNumber(det)}` : 'Determinan: -',
            `Rank: ${rank}`,
            `Norm Frobenius: ${formatMatrixNumber(norm)}`,
            `Jenis: ${types.join(', ')}`
        ].join('\n');

        const steps = [
            `Ordo matriks: ${rows}×${cols}`,
            'Rank dihitung dengan eliminasi Gauss',
            square
                ? 'Determinan dihitung dengan eliminasi Gauss'
                : 'Determinan hanya untuk matriks persegi'
        ];

        setResult(resultText, steps);
        saveToHistory('Matriks Properti', `${rows}×${cols}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

function evalExpr(expr, xVal) { try { const s = expr.replace(/x/g, `(${xVal})`).replace(/\^/g, '**').replace(/sin/g, 'Math.sin').replace(/cos/g, 'Math.cos').replace(/tan/g, 'Math.tan').replace(/exp/g, 'Math.exp').replace(/pi/g, 'Math.PI').replace(/log/g, 'Math.log').replace(/sqrt/g, 'Math.sqrt').replace(/abs/g, 'Math.abs'); return Function('"use strict";return (' + s + ')')(); } catch (e) { return null; } }

// ==========================================
// KALKULUS LENGKAP
// ==========================================
let currentCalcTab = 'limit';

function renderCalc() {
    const oldStatsCards = document.querySelector('.stats-cards-wrapper');
    if (oldStatsCards) oldStatsCards.remove();
    const threeContainer = document.getElementById('three-container');
    if (threeContainer) threeContainer.classList.add('hidden');
    const svgContainer = document.getElementById('svg-shape-container');
    if (svgContainer) svgContainer.classList.add('hidden');
    const chartContainer = document.getElementById('chart-container');
    if (chartContainer) chartContainer.classList.add('hidden');
    const middlePanel = document.getElementById('middle-panel');
    if (middlePanel) middlePanel.classList.add('hidden');
    calcEnsureResultPanel();
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const tabs = [
        { id: 'limit', label: 'Limit' },
        { id: 'turunan', label: 'Turunan' },
        { id: 'integral', label: 'Integral' },
        { id: 'aplikasi', label: 'Aplikasi' },
        { id: 'taylor', label: 'Taylor' }
    ];
    container.innerHTML = `
        <div class="calc-dashboard">
            <div class="clc-header-banner">
                <div class="clc-header-icon">∫</div>
                <div class="clc-header-info">
                    <div class="clc-header-title">KALKULUS</div>
                    <div class="clc-header-sub">Limit • Turunan • Integral • Aplikasi • Taylor</div>
                </div>
                <div class="clc-header-chip">d/dx ∫ f(x) dx = f(x)</div>
            </div>
            <div class="calc-tabs">
                ${tabs.map(t => `
                    <button type="button"
                            class="calc-tab-btn ${t.id === currentCalcTab ? 'active' : ''}"
                            data-tab="${t.id}">
                        ${t.label}
                    </button>
                `).join('')}
            </div>
            <div id="calc-content">
                ${getCalcTabHTML()}
            </div>
        </div>
    `;
    // ✅ ANTI-BUG: binding tab langsung di sini
    container.querySelectorAll('.calc-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchCalcTab(btn.dataset.tab);
        });
    });
    if (currentCalcTab === 'aplikasi') updateCalcAppFields();
}

function switchCalcTab(tab) {
    currentCalcTab = tab;
    const content = document.getElementById('calc-content');
    if (content) content.innerHTML = getCalcTabHTML();
    document.querySelectorAll('.calc-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    if (tab === 'aplikasi') updateCalcAppFields();
}

function getCalcTabHTML() {
    if (currentCalcTab === 'limit') {
        return `
            <div class="clc-card">
                <div class="clc-card-header">
                    <div class="clc-card-icon">∞</div>
                    <div class="clc-card-info">
                        <div class="clc-card-title">Limit Fungsi</div>
                        <div class="clc-card-formula">lim x→a f(x)</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi f(x)</label>
                    <input type="text" id="calc-limit-expr" placeholder="sin(x)/x">
                </div>
                <div class="input-group">
                    <label>x mendekati</label>
                    <input type="text" id="calc-limit-a" placeholder="0">
                </div>
                <div class="input-group">
                    <label>Arah Limit</label>
                    <select id="calc-limit-dir">
                        <option value="two">Dua Arah</option>
                        <option value="left">Limit Kiri</option>
                        <option value="right">Limit Kanan</option>
                    </select>
                </div>
                <button class="btn-calc" onclick="calcLimit()">Hitung Limit</button>
                <div class="calc-note">
                    Contoh fungsi:<br>
                    <span class="calc-example">sin(x)/x</span>
                    <span class="calc-example">(x^2-1)/(x-1)</span>
                    <span class="calc-example">exp(x)</span>
                    <span class="calc-example">1/x</span><br><br>
                    Konstanta yang didukung: <span class="calc-example">pi</span>, <span class="calc-example">e</span>
                </div>
            </div>
        `;
    }
    if (currentCalcTab === 'turunan') {
        return `
            <div class="clc-card">
                <div class="clc-card-header">
                    <div class="clc-card-icon">📉</div>
                    <div class="clc-card-info">
                        <div class="clc-card-title">Turunan Numerik</div>
                        <div class="clc-card-formula">f'(a) ≈ (f(a+h) − f(a−h)) / 2h</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi f(x)</label>
                    <input type="text" id="calc-deriv-expr" placeholder="x^2 + 3x">
                </div>
                <div class="input-group">
                    <label>Titik x = a</label>
                    <input type="text" id="calc-deriv-a" placeholder="2">
                </div>
                <button class="btn-calc" onclick="calcDerivative()">Hitung Turunan</button>
                <div class="calc-note">
                    Hasil meliputi:<br>
                    - f(a)<br>
                    - f'(a)<br>
                    - f''(a)<br>
                    - garis singgung<br>
                    - klasifikasi titik<br><br>
                    Contoh: <span class="calc-example">x^3 - 2x + 1</span>
                </div>
            </div>
        `;
    }
    if (currentCalcTab === 'integral') {
        return `
            <div class="clc-card">
                <div class="clc-card-header">
                    <div class="clc-card-icon">∫</div>
                    <div class="clc-card-info">
                        <div class="clc-card-title">Integral Tentu</div>
                        <div class="clc-card-formula">∫ₐᵇ f(x) dx</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi f(x)</label>
                    <input type="text" id="calc-int-expr" placeholder="x^2">
                </div>
                <div class="input-group">
                    <label>Batas bawah a</label>
                    <input type="text" id="calc-int-a" placeholder="0">
                </div>
                <div class="input-group">
                    <label>Batas atas b</label>
                    <input type="text" id="calc-int-b" placeholder="1">
                </div>
                <div class="input-group">
                    <label>Metode Numerik</label>
                    <select id="calc-int-method">
                        <option value="simpson">Simpson</option>
                        <option value="trapezoid">Trapesium</option>
                        <option value="midpoint">Titik Tengah</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Jumlah Subinterval</label>
                    <select id="calc-int-n">
                        <option value="100">100</option>
                        <option value="500">500</option>
                        <option value="1000" selected>1000</option>
                        <option value="5000">5000</option>
                    </select>
                </div>
                <button class="btn-calc" onclick="calcIntegral()">Hitung Integral</button>
                <div class="calc-note">
                    Integral dihitung secara numerik.<br><br>
                    Contoh:<br>
                    <span class="calc-example">x^2</span>
                    <span class="calc-example">sin(x)</span>
                    <span class="calc-example">exp(-x^2)</span>
                </div>
            </div>
        `;
    }
    if (currentCalcTab === 'aplikasi') {
        return `
            <div class="clc-card">
                <div class="clc-card-header">
                    <div class="clc-card-icon">🎯</div>
                    <div class="clc-card-info">
                        <div class="clc-card-title">Aplikasi Turunan</div>
                        <div class="clc-card-formula">y = f(a) + f'(a)(x − a)</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Mode Aplikasi Turunan</label>
                    <select id="calc-app-mode" onchange="updateCalcAppFields()">
                        <option value="titik">Analisis Titik & Garis Singgung</option>
                        <option value="ekstrem">Maksimum & Minimum pada Interval</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Fungsi f(x)</label>
                    <input type="text" id="calc-app-expr" placeholder="x^3 - 3x">
                </div>
                <div id="calc-app-fields"></div>
                <button class="btn-calc" onclick="calcApplication()">Hitung</button>
                <div class="calc-note">
                    Mode analisis titik menghitung:<br>
                    - f'(a), f''(a)<br>
                    - naik/turun<br>
                    - cekung ke atas/bawah<br>
                    - garis singgung<br><br>
                    Mode ekstrem mencari nilai maksimum dan minimum pada interval [a, b].
                </div>
            </div>
        `;
    }
    if (currentCalcTab === 'taylor') {
        return `
            <div class="clc-card">
                <div class="clc-card-header">
                    <div class="clc-card-icon">🧮</div>
                    <div class="clc-card-info">
                        <div class="clc-card-title">Deret Taylor</div>
                        <div class="clc-card-formula">P(x) = Σ cₖ (x − a)ᵏ</div>
                    </div>
                </div>
                <div class="input-group">
                    <label>Fungsi f(x)</label>
                    <input type="text" id="calc-taylor-expr" placeholder="exp(x)">
                </div>
                <div class="input-group">
                    <label>Pusat a</label>
                    <input type="text" id="calc-taylor-a" placeholder="0">
                </div>
                <div class="input-group">
                    <label>Orde Taylor</label>
                    <input type="text" id="calc-taylor-order" placeholder="4">
                </div>
                <div class="input-group">
                    <label>Evaluasi pada x</label>
                    <input type="text" id="calc-taylor-x" placeholder="0.5">
                </div>
                <button class="btn-calc" onclick="calcTaylor()">Hitung Taylor</button>
                <div class="calc-note">
                    Deret Taylor dihitung sebagai hampiran numerik di sekitar pusat a.<br><br>
                    Contoh:<br>
                    <span class="calc-example">exp(x)</span>
                    <span class="calc-example">sin(x)</span>
                    <span class="calc-example">cos(x)</span>
                    <span class="calc-example">ln(1+x)</span>
                </div>
            </div>
        `;
    }
    return '';
}

function updateCalcAppFields() {
    const mode = document.getElementById('calc-app-mode').value;
    const fields = document.getElementById('calc-app-fields');
    if (!fields) return;

    if (mode === 'titik') {
        fields.innerHTML = `
            <div class="input-group">
                <label>Titik x = a</label>
                <input type="text" id="calc-app-a" placeholder="1">
            </div>
        `;
    } else {
        fields.innerHTML = `
            <div class="input-group">
                <label>Batas bawah a</label>
                <input type="text" id="calc-app-a" placeholder="-2">
            </div>

            <div class="input-group">
                <label>Batas atas b</label>
                <input type="text" id="calc-app-b" placeholder="2">
            </div>
        `;
    }
}

function calcEnsureResultPanel() {
    const resultPanel = document.querySelector('.result-panel');
    if (!resultPanel) return;

    const layout = document.querySelector('.calc-layout');
    if (layout) layout.classList.remove('root-layout');

    resultPanel.classList.remove('hidden', 'geo-3d-active');

    if (document.getElementById('result-value')) return;

    resultPanel.style.cssText = '';
    resultPanel.innerHTML = `
        <div class="result-header">
            <div class="result-label">Hasil</div>
        </div>

        <div class="result-content">
            <div id="result-value" class="result-value">—</div>
        </div>

        <div id="step-by-step" class="step-by-step hidden">
            <div class="step-header">Langkah Pengerjaan</div>
            <div id="steps-content" class="steps-content"></div>
        </div>

        <div class="result-footer">
            <span>Jarvis Engine•v3.0</span>
        </div>
    `;
}

// ==========================================
// EVALUASI FUNGSI
// ==========================================
function calcEval(rawExpr, xValue) {
    try {
        let s = String(rawExpr || '').toLowerCase().trim();

        if (!s) return NaN;

        s = s.replace(/\s+/g, '');

        const funcs = [
            'sinh', 'cosh', 'tanh',
            'asin', 'acos', 'atan',
            'sin', 'cos', 'tan',
            'sqrt', 'abs', 'ln', 'log', 'exp',
            'sec', 'csc', 'cot'
        ];

        funcs.forEach((f, i) => {
            s = s.split(f).join('§' + i + '§');
        });

        s = s.split('pi').join('§PI§');
        s = s.replace(/\be\b/g, '§E§');
        s = s.replace(/\^/g, '**');

        funcs.forEach((f, i) => {
            const token = '§' + i + '§';

            s = s.replace(new RegExp(token + 'x', 'g'), token + '(x)');
            s = s.replace(new RegExp(token + '(\\d+(?:\\.\\d+)?)', 'g'), token + '($1)');
            s = s.replace(new RegExp(token + '§PI§', 'g'), token + '(pi)');
            s = s.replace(new RegExp(token + '§E§', 'g'), token + '(e)');
        });

        s = s.replace(/(\d)(x|§|\()/g, '$1*$2');
        s = s.replace(/(x)(\d|§|\()/g, '$1*$2');
        s = s.replace(/(\))(\d|x|§|\()/g, '$1*$2');
        s = s.replace(/(§PI§|§E§)(x|\d|\()/g, '$1*$2');
        s = s.replace(/§§/g, '§*§');

        funcs.forEach((f, i) => {
            s = s.split('§' + i + '§').join(f);
        });

        s = s.split('§PI§').join('pi');
        s = s.split('§E§').join('e');

        const sec = v => 1 / Math.cos(v);
        const csc = v => 1 / Math.sin(v);
        const cot = v => Math.cos(v) / Math.sin(v);

        const fn = new Function(
            'x',
            'sin', 'cos', 'tan',
            'asin', 'acos', 'atan',
            'sinh', 'cosh', 'tanh',
            'sqrt', 'abs', 'ln', 'log', 'exp',
            'sec', 'csc', 'cot',
            'pi', 'e',
            '"use strict"; return (' + s + ');'
        );

        const val = fn(
            xValue,
            Math.sin, Math.cos, Math.tan,
            Math.asin, Math.acos, Math.atan,
            Math.sinh, Math.cosh, Math.tanh,
            Math.sqrt, Math.abs, Math.log, Math.log, Math.exp,
            sec, csc, cot,
            Math.PI, Math.E
        );

        if (typeof val === 'number') return val;

        return NaN;
    } catch (err) {
        return NaN;
    }
}

function formatCalcNumber(x) {
    if (!isFinite(x)) {
        if (x === Infinity) return '∞';
        if (x === -Infinity) return '-∞';
        return 'Error';
    }

    if (Math.abs(x) < 1e-12) return '0';

    const abs = Math.abs(x);

    if (abs >= 1e12 || abs < 1e-9) {
        return x.toExponential(6);
    }

    return parseFloat(x.toFixed(8)).toString();
}

// ==========================================
// LIMIT
// ==========================================
function estimateLimitSide(expr, a, side) {
    const hs = [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8];
    let last = NaN;

    for (const h of hs) {
        const x = side === 'left' ? a - h : a + h;
        const v = calcEval(expr, x);

        if (isFinite(v)) {
            last = v;
        }
    }

    if (!isFinite(last)) return last;

    if (Math.abs(last) > 1e12) {
        return last > 0 ? Infinity : -Infinity;
    }

    return last;
}

function calcLimit() {
    try {
        const expr = getText('calc-limit-expr');
        const a = getVal('calc-limit-a');
        const dir = document.getElementById('calc-limit-dir').value;

        if (!expr) throw new Error('Fungsi kosong');
        if (isNaN(a)) throw new Error('Titik limit tidak valid');

        const left = dir === 'right' ? NaN : estimateLimitSide(expr, a, 'left');
        const right = dir === 'left' ? NaN : estimateLimitSide(expr, a, 'right');

        let result;
        const steps = [
            `f(x) = ${expr}`,
            `x → ${formatCalcNumber(a)}`
        ];

        if (dir === 'left') {
            result = left;
            steps.push(`Limit kiri ≈ ${formatCalcNumber(left)}`);
        } else if (dir === 'right') {
            result = right;
            steps.push(`Limit kanan ≈ ${formatCalcNumber(right)}`);
        } else {
            steps.push(`Limit kiri ≈ ${formatCalcNumber(left)}`);
            steps.push(`Limit kanan ≈ ${formatCalcNumber(right)}`);

            if (isFinite(left) && isFinite(right)) {
                const tol = 1e-6 * Math.max(1, Math.abs(left), Math.abs(right));

                if (Math.abs(left - right) <= tol) {
                    result = (left + right) / 2;
                } else {
                    throw new Error('Limit tidak ada karena limit kiri ≠ limit kanan');
                }
            } else if (left === right) {
                result = left;
            } else if (
                (left === Infinity && right === Infinity) ||
                (left === -Infinity && right === -Infinity)
            ) {
                result = left;
            } else {
                throw new Error('Limit tidak ada');
            }
        }

        const resultText = `Limit = ${formatCalcNumber(result)}`;

        setResult(resultText, steps);
        saveToHistory('Kalkulus Limit', resultText);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// TURUNAN NUMERIK
// ==========================================
function calcDerivativeValue(expr, a, order) {
    const f = x => calcEval(expr, x);

    const hs = order <= 2
        ? [1e-4, 1e-5, 1e-6]
        : [1e-2, 1e-3, 1e-4];

    for (const h of hs) {
        const fm2 = f(a - 2 * h);
        const fm1 = f(a - h);
        const f0 = f(a);
        const fp1 = f(a + h);
        const fp2 = f(a + 2 * h);

        let val = NaN;

        if (order === 1) {
            val = (-fp2 + 8 * fp1 - 8 * fm1 + fm2) / (12 * h);

            if (!isFinite(val)) {
                val = (fp1 - fm1) / (2 * h);
            }
        } else if (order === 2) {
            val = (-fp2 + 16 * fp1 - 30 * f0 + 16 * fm1 - fm2) / (12 * h * h);

            if (!isFinite(val)) {
                val = (fp1 - 2 * f0 + fm1) / (h * h);
            }
        } else if (order === 3) {
            val = (fp2 - 2 * fp1 + 2 * fm1 - fm2) / (2 * h * h * h);
        } else if (order === 4) {
            val = (fp2 - 4 * fp1 + 6 * f0 - 4 * fm1 + fm2) / Math.pow(h, 4);
        }

        if (isFinite(val)) return val;
    }

    return NaN;
}

function calcDerivative() {
    try {
        const expr = getText('calc-deriv-expr');
        const a = getVal('calc-deriv-a');

        if (!expr) throw new Error('Fungsi kosong');
        if (isNaN(a)) throw new Error('Titik tidak valid');

        const f = calcEval(expr, a);

        if (!isFinite(f)) throw new Error('Fungsi tidak terdefinisi di titik ini');

        const f1 = calcDerivativeValue(expr, a, 1);
        const f2 = calcDerivativeValue(expr, a, 2);

        if (!isFinite(f1)) throw new Error('Turunan pertama tidak dapat dihitung');

        const intercept = f - f1 * a;

        const tangent =
            `y = ${formatCalcNumber(f1)}x ` +
            `${intercept >= 0 ? '+' : '-'} ${formatCalcNumber(Math.abs(intercept))}`;

        let classification = 'Tidak dapat diklasifikasikan';

        if (isFinite(f2)) {
            if (Math.abs(f1) < 1e-7) {
                if (f2 > 0) classification = 'Titik minimum lokal';
                else if (f2 < 0) classification = 'Titik maksimum lokal';
                else classification = 'Kemungkinan titik belok';
            } else {
                classification = f2 > 0
                    ? 'Fungsi naik dan cekung ke atas'
                    : f2 < 0
                        ? 'Fungsi naik/turun dan cekung ke bawah'
                        : 'Konkavitas nol';
            }
        }

        const resultText = [
            `f(${formatCalcNumber(a)}) = ${formatCalcNumber(f)}`,
            `f'(${formatCalcNumber(a)}) = ${formatCalcNumber(f1)}`,
            `f''(${formatCalcNumber(a)}) = ${formatCalcNumber(f2)}`,
            `Garis singgung: ${tangent}`,
            `Analisis: ${classification}`
        ].join('\n');

        const steps = [
            `f(x) = ${expr}`,
            `Turunan dihitung dengan metode selisih hingga di x = ${formatCalcNumber(a)}`,
            `f'(${formatCalcNumber(a)}) ≈ ${formatCalcNumber(f1)}`,
            `f''(${formatCalcNumber(a)}) ≈ ${formatCalcNumber(f2)}`,
            `Garis singgung: y - f(a) = f'(a)(x - a)`
        ];

        setResult(resultText, steps);
        saveToHistory('Kalkulus Turunan', `f'(${formatCalcNumber(a)})=${formatCalcNumber(f1)}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// INTEGRAL NUMERIK
// ==========================================
function numericIntegral(expr, a, b, n, method) {
    const f = x => calcEval(expr, x);
    const h = (b - a) / n;

    let sum = 0;

    if (method === 'midpoint') {
        for (let i = 0; i < n; i++) {
            const x = a + (i + 0.5) * h;
            const y = f(x);

            if (!isFinite(y)) throw new Error('Fungsi tidak terdefinisi pada interval');

            sum += y;
        }

        return sum * h;
    }

    if (method === 'trapezoid') {
        const fa = f(a);
        const fb = f(b);

        if (!isFinite(fa) || !isFinite(fb)) {
            throw new Error('Fungsi tidak terdefinisi di batas interval');
        }

        sum = (fa + fb) / 2;

        for (let i = 1; i < n; i++) {
            const x = a + i * h;
            const y = f(x);

            if (!isFinite(y)) throw new Error('Fungsi tidak terdefinisi pada interval');

            sum += y;
        }

        return sum * h;
    }

    if (method === 'simpson') {
        if (n % 2 !== 0) n++;

        const hS = (b - a) / n;
        const fa = f(a);
        const fb = f(b);

        if (!isFinite(fa) || !isFinite(fb)) {
            throw new Error('Fungsi tidak terdefinisi di batas interval');
        }

        sum = fa + fb;

        for (let i = 1; i < n; i++) {
            const x = a + i * hS;
            const y = f(x);

            if (!isFinite(y)) throw new Error('Fungsi tidak terdefinisi pada interval');

            sum += (i % 2 === 0 ? 2 : 4) * y;
        }

        return sum * hS / 3;
    }

    throw new Error('Metode tidak valid');
}

function calcIntegral() {
    try {
        const expr = getText('calc-int-expr');
        let a = getVal('calc-int-a');
        let b = getVal('calc-int-b');
        const method = document.getElementById('calc-int-method').value;
        let n = parseInt(document.getElementById('calc-int-n').value, 10);

        if (!expr) throw new Error('Fungsi kosong');
        if (isNaN(a) || isNaN(b)) throw new Error('Batas integral tidak valid');
        if (!Number.isInteger(n) || n <= 0) throw new Error('Jumlah subinterval tidak valid');

        let sign = 1;

        if (b < a) {
            const temp = a;
            a = b;
            b = temp;
            sign = -1;
        }

        if (a === b) {
            setResult('Integral = 0', [
                `Batas bawah dan batas atas sama`,
                `Sehingga ∫ f(x) dx dari a ke a = 0`
            ]);
            return;
        }

        if (method === 'simpson' && n % 2 !== 0) n++;

        const integral = sign * numericIntegral(expr, a, b, n, method);
        const avg = integral / (b - a);

        const resultText = [
            `Integral ≈ ${formatCalcNumber(integral)}`,
            `Nilai rata-rata fungsi pada interval ≈ ${formatCalcNumber(avg)}`
        ].join('\n');

        const steps = [
            `f(x) = ${expr}`,
            `Interval: [${formatCalcNumber(a)}, ${formatCalcNumber(b)}]`,
            `Metode: ${method}`,
            `Jumlah subinterval: ${n}`,
            sign === -1
                ? 'Batas ditukar, hasil dikalikan -1 sesuai sifat integral tentu'
                : 'Integral dihitung dengan integrasi numerik'
        ];

        setResult(resultText, steps);
        saveToHistory('Kalkulus Integral', formatCalcNumber(integral));
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// APLIKASI TURUNAN
// ==========================================
function calcApplication() {
    try {
        const mode = document.getElementById('calc-app-mode').value;
        const expr = getText('calc-app-expr');

        if (!expr) throw new Error('Fungsi kosong');

        if (mode === 'titik') {
            const a = getVal('calc-app-a');

            if (isNaN(a)) throw new Error('Titik tidak valid');

            const f = calcEval(expr, a);
            const f1 = calcDerivativeValue(expr, a, 1);
            const f2 = calcDerivativeValue(expr, a, 2);

            if (!isFinite(f)) throw new Error('Fungsi tidak terdefinisi di titik ini');
            if (!isFinite(f1)) throw new Error('Turunan tidak dapat dihitung');

            const intercept = f - f1 * a;

            const tangent =
                `y = ${formatCalcNumber(f1)}x ` +
                `${intercept >= 0 ? '+' : '-'} ${formatCalcNumber(Math.abs(intercept))}`;

            let status = '-';

            if (Math.abs(f1) < 1e-7) {
                if (isFinite(f2) && f2 > 0) status = 'Titik minimum lokal';
                else if (isFinite(f2) && f2 < 0) status = 'Titik maksimum lokal';
                else status = 'Titik kritis / kemungkinan belok';
            } else {
                status = f1 > 0 ? 'Fungsi naik' : 'Fungsi turun';
            }

            let concavity = '-';

            if (isFinite(f2)) {
                if (f2 > 0) concavity = 'Cekung ke atas';
                else if (f2 < 0) concavity = 'Cekung ke bawah';
                else concavity = 'Konkavitas nol';
            }

            const linearApprox =
                `f(x) ≈ ${formatCalcNumber(f)} + ${formatCalcNumber(f1)}(x - ${formatCalcNumber(a)})`;

            const resultText = [
                `f(${formatCalcNumber(a)}) = ${formatCalcNumber(f)}`,
                `f'(${formatCalcNumber(a)}) = ${formatCalcNumber(f1)}`,
                `f''(${formatCalcNumber(a)}) = ${formatCalcNumber(f2)}`,
                `Status: ${status}`,
                `Konkavitas: ${concavity}`,
                `Garis singgung: ${tangent}`,
                `Hampiran linear: ${linearApprox}`
            ].join('\n');

            const steps = [
                `f(x) = ${expr}`,
                `Analisis dilakukan di x = ${formatCalcNumber(a)}`,
                `f'(a) menentukan naik/turun atau titik kritis`,
                `f''(a) menentukan konkavitas`,
                `Garis singgung memakai rumus y = f(a) + f'(a)(x - a)`
            ];

            setResult(resultText, steps);
            saveToHistory('Kalkulus Aplikasi', status);
        } else {
            let a = getVal('calc-app-a');
            let b = getVal('calc-app-b');

            if (isNaN(a) || isNaN(b)) throw new Error('Interval tidak valid');

            if (b < a) {
                const temp = a;
                a = b;
                b = temp;
            }

            const N = 600;
            const dx = (b - a) / N;

            const candidates = [a, b];

            let prevX = a;
            let prevD = calcDerivativeValue(expr, a, 1);

            for (let i = 1; i <= N; i++) {
                const x = a + i * dx;
                const d = calcDerivativeValue(expr, x, 1);

                if (isFinite(prevD) && isFinite(d) && prevD * d < 0) {
                    let lo = prevX;
                    let hi = x;

                    for (let k = 0; k < 30; k++) {
                        const mid = (lo + hi) / 2;
                        const dm = calcDerivativeValue(expr, mid, 1);

                        if (!isFinite(dm)) break;

                        const dlo = calcDerivativeValue(expr, lo, 1);

                        if (!isFinite(dlo)) break;

                        if (dlo * dm <= 0) hi = mid;
                        else lo = mid;
                    }

                    candidates.push((lo + hi) / 2);
                }

                prevX = x;
                prevD = d;
            }

            let maxVal = -Infinity;
            let maxPoint = NaN;
            let minVal = Infinity;
            let minPoint = NaN;

            const criticalInfo = [];

            candidates.forEach(x => {
                const y = calcEval(expr, x);

                if (!isFinite(y)) return;

                if (y > maxVal) {
                    maxVal = y;
                    maxPoint = x;
                }

                if (y < minVal) {
                    minVal = y;
                    minPoint = x;
                }

                if (x !== a && x !== b) {
                    const f2 = calcDerivativeValue(expr, x, 2);

                    let type = 'Titik kritis';

                    if (isFinite(f2)) {
                        if (f2 > 0) type = 'Minimum lokal';
                        else if (f2 < 0) type = 'Maksimum lokal';
                    }

                    criticalInfo.push({ x, y, type });
                }
            });

            if (!isFinite(maxVal) || !isFinite(minVal)) {
                throw new Error('Fungsi tidak terdefinisi pada interval ini');
            }

            const resultLines = [
                `Nilai maksimum = ${formatCalcNumber(maxVal)} pada x = ${formatCalcNumber(maxPoint)}`,
                `Nilai minimum = ${formatCalcNumber(minVal)} pada x = ${formatCalcNumber(minPoint)}`
            ];

            if (criticalInfo.length > 0) {
                resultLines.push('');
                resultLines.push('Titik kritis:');

                criticalInfo.slice(0, 5).forEach(c => {
                    resultLines.push(
                        `x = ${formatCalcNumber(c.x)}, f(x) = ${formatCalcNumber(c.y)} → ${c.type}`
                    );
                });
            }

            const steps = [
                `f(x) = ${expr}`,
                `Interval: [${formatCalcNumber(a)}, ${formatCalcNumber(b)}]`,
                `Titik kandidat: ujung interval + titik kritis`,
                `Titik kritis dicari dari perubahan tanda f'(x)`,
                `Nilai fungsi dievaluasi pada semua kandidat`
            ];

            setResult(resultLines.join('\n'), steps);
            saveToHistory('Kalkulus Aplikasi', `Max=${formatCalcNumber(maxVal)}, Min=${formatCalcNumber(minVal)}`);
        }
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

// ==========================================
// DERET TAYLOR
// ==========================================
function solveLinearSystemCalc(A, b) {
    const n = A.length;
    const M = A.map((row, i) => [...row, b[i]]);

    for (let col = 0; col < n; col++) {
        let pivot = col;

        for (let r = col + 1; r < n; r++) {
            if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
        }

        if (Math.abs(M[pivot][col]) < 1e-12) {
            throw new Error('Tidak dapat menghitung koefisien Taylor');
        }

        [M[col], M[pivot]] = [M[pivot], M[col]];

        const pv = M[col][col];

        for (let j = col; j <= n; j++) {
            M[col][j] /= pv;
        }

        for (let r = 0; r < n; r++) {
            if (r === col) continue;

            const factor = M[r][col];

            for (let j = col; j <= n; j++) {
                M[r][j] -= factor * M[col][j];
            }
        }
    }

    return M.map(row => row[n]);
}

function taylorCoefficients(expr, a, order) {
    const n = order;
    const h = 0.1;
    const ts = [];

    for (let j = 0; j <= n; j++) {
        ts.push((j - n / 2) * h);
    }

    const A = [];
    const B = [];

    for (const t of ts) {
        const val = calcEval(expr, a + t);

        if (!isFinite(val)) {
            throw new Error('Fungsi tidak terdefinisi di sekitar pusat Taylor');
        }

        const row = [];

        for (let k = 0; k <= n; k++) {
            row.push(Math.pow(t, k));
        }

        A.push(row);
        B.push(val);
    }

    return solveLinearSystemCalc(A, B);
}

function evaluateTaylor(coeffs, a, x) {
    const dx = x - a;
    let sum = 0;
    let power = 1;

    for (let k = 0; k < coeffs.length; k++) {
        sum += coeffs[k] * power;
        power *= dx;
    }

    return sum;
}

function formatTaylorPolynomial(coeffs, a) {
    const terms = [];

    for (let k = coeffs.length - 1; k >= 0; k--) {
        const c = coeffs[k];

        if (Math.abs(c) < 1e-10) continue;

        let term = '';
        const absC = formatCalcNumber(Math.abs(c));

        if (k === 0) {
            term = absC;
        } else {
            const base = Math.abs(a) < 1e-12
                ? 'x'
                : `(x ${a >= 0 ? '-' : '+'} ${formatCalcNumber(Math.abs(a))})`;

            if (Math.abs(Math.abs(c) - 1) < 1e-10) {
                term = base;
            } else {
                term = `${absC}*${base}`;
            }

            if (k > 1) term += `^${k}`;
        }

        const sign = c < 0
            ? (terms.length ? ' - ' : '-')
            : (terms.length ? ' + ' : '');

        terms.push(sign + term);
    }

    return terms.join('') || '0';
}

function calcTaylor() {
    try {
        const expr = getText('calc-taylor-expr');
        const a = getVal('calc-taylor-a');
        const order = parseInt(getText('calc-taylor-order'), 10);
        const x = getVal('calc-taylor-x');

        if (!expr) throw new Error('Fungsi kosong');
        if (isNaN(a)) throw new Error('Pusat Taylor tidak valid');
        if (isNaN(x)) throw new Error('Titik evaluasi tidak valid');
        if (!Number.isInteger(order) || order < 0 || order > 8) {
            throw new Error('Orde Taylor harus bilangan bulat 0 sampai 8');
        }

        const coeffs = taylorCoefficients(expr, a, order);
        const approx = evaluateTaylor(coeffs, a, x);
        const actual = calcEval(expr, x);
        const error = isFinite(actual) ? Math.abs(actual - approx) : NaN;

        const poly = formatTaylorPolynomial(coeffs, a);

        const resultText = [
            `Polinomial Taylor orde ${order}:`,
            `P(x) = ${poly}`,
            ``,
            `P(${formatCalcNumber(x)}) ≈ ${formatCalcNumber(approx)}`,
            isFinite(actual)
                ? `f(${formatCalcNumber(x)}) ≈ ${formatCalcNumber(actual)}`
                : `f(${formatCalcNumber(x)}) tidak terdefinisi`,
            isFinite(error)
                ? `Error hampiran ≈ ${formatCalcNumber(error)}`
                : `Error hampiran = -`
        ].join('\n');

        const steps = [
            `f(x) = ${expr}`,
            `Pusat Taylor: a = ${formatCalcNumber(a)}`,
            `Orde: ${order}`,
            `Koefisien dihitung secara numerik di sekitar pusat`,
            `Evaluasi dilakukan pada x = ${formatCalcNumber(x)}`
        ];

        setResult(resultText, steps);
        saveToHistory('Kalkulus Taylor', `Orde ${order}, P(${formatCalcNumber(x)})=${formatCalcNumber(approx)}`);
    } catch (err) {
        setResult('Error: ' + err.message);
    }
}

function renderPhysics() { document.getElementById('dynamic-inputs').innerHTML = `${mkSelect('phys-topic', 'Topik', [{ v: 'mek', l: 'Mekanika (F=ma)' }, { v: 'ohm', l: 'Hukum Ohm (V=IR)' }])}<div id="phys-fields"></div>${mkBtn('calcPhysics')}`; updatePhysFields(); document.getElementById('phys-topic').addEventListener('change', updatePhysFields); }
function updatePhysFields() { const sub = document.getElementById('phys-topic').value; const c = document.getElementById('phys-fields'); if (sub === 'mek') c.innerHTML = mkInput('ph-m', 'Massa', '') + mkInput('ph-a', 'Percepatan', ''); else if (sub === 'ohm') c.innerHTML = mkInput('ph-i', 'Arus (I)', '') + mkInput('ph-r', 'Hambatan (R)', ''); }
function calcPhysics() { const sub = document.getElementById('phys-topic').value; let res, steps = []; if (sub === 'mek') { const m = getVal('ph-m'), a = getVal('ph-a'); res = m * a; if (isLearningMode) steps = [`Hukum Newton II: F = m × a`, `= ${m} × ${a}`, `= ${res} N`]; } else if (sub === 'ohm') { const i = getVal('ph-i'), r = getVal('ph-r'); res = i * r; if (isLearningMode) steps = [`Hukum Ohm: V = I × R`, `= ${i} × ${r}`, `= ${res} V`]; } setResult(res, steps); saveToHistory('Fisika', res); }




// ==========================================
// CHEMICAL FORMULA DATABASE (100+ SENYAWA)
// ==========================================
const CHEMICAL_DATABASE = [
    // SENYAWA SANGAT UMUM
    { formula: 'H2O', name: 'Air', category: 'Anorganik', desc: 'Pelarut universal, komponen utama makhluk hidup' },
    { formula: 'NaCl', name: 'Natrium Klorida', category: 'Garam', desc: 'Garam dapur, elektrolit penting' },
    { formula: 'CO2', name: 'Karbon Dioksida', category: 'Anorganik', desc: 'Gas rumah kaca, hasil respirasi' },
    { formula: 'O2', name: 'Oksigen', category: 'Anorganik', desc: 'Gas penting untuk respirasi' },
    { formula: 'N2', name: 'Nitrogen', category: 'Anorganik', desc: 'Gas inert, 78% atmosfer bumi' },
    { formula: 'NH3', name: 'Amonia', category: 'Anorganik', desc: 'Gas berbau tajam, bahan pupuk' },
    { formula: 'CH4', name: 'Metana', category: 'Organik', desc: 'Gas alam, hidrokarbon sederhana' },
    { formula: 'C6H12O6', name: 'Glukosa', category: 'Organik', desc: 'Gula sederhana, sumber energi' },

    // ASAM KUAT & BASA KUAT
    { formula: 'HCl', name: 'Asam Klorida', category: 'Asam', desc: 'Asam kuat, komponen asam lambung' },
    { formula: 'H2SO4', name: 'Asam Sulfat', category: 'Asam', desc: 'Asam kuat, bahan baterai' },
    { formula: 'HNO3', name: 'Asam Nitrat', category: 'Asam', desc: 'Asam kuat, bahan peledak' },
    { formula: 'H3PO4', name: 'Asam Fosfat', category: 'Asam', desc: 'Asam lemah, minuman cola' },
    { formula: 'NaOH', name: 'Natrium Hidroksida', category: 'Basa', desc: 'Basa kuat, soda kaustik' },
    { formula: 'KOH', name: 'Kalium Hidroksida', category: 'Basa', desc: 'Basa kuat, bahan sabun' },
    { formula: 'Ca(OH)2', name: 'Kalsium Hidroksida', category: 'Basa', desc: 'Air kapur, bahan bangunan' },
    { formula: 'Mg(OH)2', name: 'Magnesium Hidroksida', category: 'Basa', desc: 'Antasida, obat maag' },

    // ASAM ORGANIK
    { formula: 'CH3COOH', name: 'Asam Asetat', category: 'Organik', desc: 'Asam cuka' },
    { formula: 'HCOOH', name: 'Asam Format', category: 'Organik', desc: 'Asam semut' },
    { formula: 'C6H8O7', name: 'Asam Sitrat', category: 'Organik', desc: 'Asam jeruk' },
    { formula: 'C4H6O6', name: 'Asam Tartarat', category: 'Organik', desc: 'Asam anggur' },
    { formula: 'C3H6O3', name: 'Asam Laktat', category: 'Organik', desc: 'Asam susu' },

    // GARAM & MINERAL
    { formula: 'CaCO3', name: 'Kalsium Karbonat', category: 'Garam', desc: 'Batu kapur, cangkang kerang' },
    { formula: 'CaSO4', name: 'Kalsium Sulfat', category: 'Garam', desc: 'Gipsum, plaster' },
    { formula: 'NaHCO3', name: 'Natrium Bikarbonat', category: 'Garam', desc: 'Soda kue' },
    { formula: 'Na2CO3', name: 'Natrium Karbonat', category: 'Garam', desc: 'Soda abu' },
    { formula: 'KNO3', name: 'Kalium Nitrat', category: 'Garam', desc: 'Saltpeter, pupuk' },
    { formula: 'NH4Cl', name: 'Amonium Klorida', category: 'Garam', desc: 'Baterai kering' },
    { formula: 'CuSO4', name: 'Tembaga(II) Sulfat', category: 'Garam', desc: 'Terusi, fungisida' },
    { formula: 'ZnSO4', name: 'Seng Sulfat', category: 'Garam', desc: 'Suplemen zinc' },
    { formula: 'AgNO3', name: 'Perak Nitrat', category: 'Garam', desc: 'Fotografi' },
    { formula: 'FeSO4', name: 'Besi(II) Sulfat', category: 'Garam', desc: 'Suplemen zat besi' },
    { formula: 'KMnO4', name: 'Kalium Permanganat', category: 'Oksida', desc: 'Oksidator kuat, disinfektan' },
    { formula: 'K2Cr2O7', name: 'Kalium Dikromat', category: 'Garam', desc: 'Oksidator, pigmen' },

    // OKSIDA LOGAM
    { formula: 'Fe2O3', name: 'Besi(III) Oksida', category: 'Oksida', desc: 'Karat besi, pigmen merah' },
    { formula: 'Fe3O4', name: 'Besi(II,III) Oksida', category: 'Oksida', desc: 'Magnetit, bijih besi' },
    { formula: 'Al2O3', name: 'Aluminium Oksida', category: 'Oksida', desc: 'Korundum, alumina' },
    { formula: 'SiO2', name: 'Silikon Dioksida', category: 'Oksida', desc: 'Pasir, kuarsa' },
    { formula: 'MgO', name: 'Magnesium Oksida', category: 'Oksida', desc: 'Magnesia, refraktori' },
    { formula: 'TiO2', name: 'Titanium Dioksida', category: 'Oksida', desc: 'Pigmen putih, cat' },
    { formula: 'ZnO', name: 'Seng Oksida', category: 'Oksida', desc: 'Salep, tabir surya' },
    { formula: 'CuO', name: 'Tembaga(II) Oksida', category: 'Oksida', desc: 'Pigmen hitam' },
    { formula: 'MnO2', name: 'Mangan Dioksida', category: 'Oksida', desc: 'Baterai, katalis' },
    { formula: 'Cr2O3', name: 'Kromium(III) Oksida', category: 'Oksida', desc: 'Pigmen hijau' },

    // HIDROKARBON
    { formula: 'C2H6', name: 'Etana', category: 'Organik', desc: 'Hidrokarbon jenuh' },
    { formula: 'C3H8', name: 'Propana', category: 'Organik', desc: 'Gas LPG' },
    { formula: 'C4H10', name: 'Butana', category: 'Organik', desc: 'Gas korek api' },
    { formula: 'C2H4', name: 'Etilena', category: 'Organik', desc: 'Hormon tumbuhan' },
    { formula: 'C3H6', name: 'Propilena', category: 'Organik', desc: 'Bahan plastik' },
    { formula: 'C2H2', name: 'Asetilena', category: 'Organik', desc: 'Gas untuk las' },
    { formula: 'C6H6', name: 'Benzena', category: 'Organik', desc: 'Pelarut aromatik' },

    // ALKOHOL & PELARUT
    { formula: 'C2H5OH', name: 'Etanol', category: 'Organik', desc: 'Alkohol, pelarut' },
    { formula: 'CH3OH', name: 'Metanol', category: 'Organik', desc: 'Alkohol kayu, beracun' },
    { formula: 'C3H8O3', name: 'Gliserol', category: 'Organik', desc: 'Gliserin, pelembab' },
    { formula: 'C3H6O', name: 'Aseton', category: 'Organik', desc: 'Pembersih kuteks' },
    { formula: 'C4H10O', name: 'Dietil Eter', category: 'Organik', desc: 'Pelarut, anestesi' },
    { formula: 'CHCl3', name: 'Kloroform', category: 'Organik', desc: 'Pelarut, anestesi' },
    { formula: 'CCl4', name: 'Karbon Tetraklorida', category: 'Organik', desc: 'Pemadam api' },

    // ALDEHIDA & KETON
    { formula: 'HCHO', name: 'Formaldehida', category: 'Organik', desc: 'Formalin, pengawet' },
    { formula: 'CH3CHO', name: 'Asetaldehida', category: 'Organik', desc: 'Metabolisme alkohol' },

    // SENYAWA NITROGEN
    { formula: 'NO', name: 'Nitrogen Monoksida', category: 'Anorganik', desc: 'Gas signaling' },
    { formula: 'NO2', name: 'Nitrogen Dioksida', category: 'Anorganik', desc: 'Polutan udara' },
    { formula: 'N2O', name: 'Dinitrogen Monoksida', category: 'Anorganik', desc: 'Gas tawa' },
    { formula: 'SO2', name: 'Sulfur Dioksida', category: 'Anorganik', desc: 'Polutan, pengawet' },
    { formula: 'SO3', name: 'Sulfur Trioksida', category: 'Anorganik', desc: 'Pembentuk H2SO4' },
    { formula: 'H2S', name: 'Hidrogen Sulfida', category: 'Anorganik', desc: 'Gas telur busuk' },

    // HALOGEN
    { formula: 'Cl2', name: 'Klorin', category: 'Anorganik', desc: 'Disinfektan air' },
    { formula: 'Br2', name: 'Bromin', category: 'Anorganik', desc: 'Cairan coklat-merah' },
    { formula: 'I2', name: 'Iodin', category: 'Anorganik', desc: 'Antiseptik' },
    { formula: 'HF', name: 'Asam Fluorida', category: 'Asam', desc: 'Etsa kaca' },
    { formula: 'HBr', name: 'Asam Bromida', category: 'Asam', desc: 'Asam kuat' },
    { formula: 'HI', name: 'Asam Iodida', category: 'Asam', desc: 'Asam kuat' },

    // SENYAWA FOSFOR
    { formula: 'P4O10', name: 'Fosfor Pentoksida', category: 'Oksida', desc: 'Desikan kuat' },
    { formula: 'P4', name: 'Fosfor Putih', category: 'Anorganik', desc: 'Sangat reaktif' },
    { formula: 'Ca3(PO4)2', name: 'Kalsium Fosfat', category: 'Garam', desc: 'Komponen tulang' },

    // SENYAWA LOGAM TRANSISI
    { formula: 'FeCl3', name: 'Besi(III) Klorida', category: 'Garam', desc: 'Koagulan, etsa PCB' },
    { formula: 'FeCl2', name: 'Besi(II) Klorida', category: 'Garam', desc: 'Garam besi' },
    { formula: 'CuCl2', name: 'Tembaga(II) Klorida', category: 'Garam', desc: 'Pigmen hijau' },
    { formula: 'NiSO4', name: 'Nikel Sulfat', category: 'Garam', desc: 'Elektroplating' },
    { formula: 'CoCl2', name: 'Kobalt(II) Klorida', category: 'Garam', desc: 'Pigmen biru' },

    // SENYAWA BIOLOGI
    { formula: 'C5H9NO4', name: 'Asam Glutamat', category: 'Organik', desc: 'MSG, penyedap' },
    { formula: 'C9H8O4', name: 'Asam Asetilsalisilat', category: 'Organik', desc: 'Aspirin' },
    { formula: 'C8H10N4O2', name: 'Kafein', category: 'Organik', desc: 'Stimulan, kopi' },
    { formula: 'C12H22O11', name: 'Sukrosa', category: 'Organik', desc: 'Gula meja' },
    { formula: 'C6H5OH', name: 'Fenol', category: 'Organik', desc: 'Asam karbol, disinfektan' },
    { formula: 'C6H5NH2', name: 'Anilin', category: 'Organik', desc: 'Pewarna azo' },

    // SENYAWA INDUSTRI
    { formula: 'Na2S', name: 'Natrium Sulfida', category: 'Garam', desc: 'Industri pulp' },
    { formula: 'FeS', name: 'Besi(II) Sulfida', category: 'Garam', desc: 'Pirit, emas palsu' },
    { formula: 'SnO2', name: 'Timah(IV) Oksida', category: 'Oksida', desc: 'Bijih timah' },
    { formula: 'Pb(NO3)2', name: 'Timbal(II) Nitrat', category: 'Garam', desc: 'Garam timbal' },
    { formula: 'Na2CrO4', name: 'Natrium Kromat', category: 'Garam', desc: 'Pigmen kuning' },

    // TANAH LANGKA
    { formula: 'CeO2', name: 'Serium Oksida', category: 'Oksida', desc: 'Pemoles kaca' },
    { formula: 'La2O3', name: 'Lantanum Oksida', category: 'Oksida', desc: 'Lensa optik' },

    // RADIOAKTIF
    { formula: 'UF6', name: 'Uranium Heksafluorida', category: 'Anorganik', desc: 'Pengayaan uranium' },
    { formula: 'RaCl2', name: 'Radium Klorida', category: 'Garam', desc: 'Radioaktif' }
];

// ==========================================
// HELPER: PARSE RUMUS KIMIA (support parentheses)
// ==========================================
function parseFormulaAdvanced(formula) {
    if (!formula) return null;
    const regex = /([A-Z][a-z]?)(\d*)|\(([^)]+)\)(\d*)/g;
    let match;
    let elementCounts = {};

    while ((match = regex.exec(formula)) !== null) {
        if (match[1]) {
            const element = match[1];
            const count = match[2] ? parseInt(match[2]) : 1;
            elementCounts[element] = (elementCounts[element] || 0) + count;
        } else if (match[3]) {
            const inner = match[3];
            const multiplier = match[4] ? parseInt(match[4]) : 1;
            const innerRegex = /([A-Z][a-z]?)(\d*)/g;
            let innerMatch;
            while ((innerMatch = innerRegex.exec(inner)) !== null) {
                const element = innerMatch[1];
                const count = innerMatch[2] ? parseInt(innerMatch[2]) : 1;
                elementCounts[element] = (elementCounts[element] || 0) + (count * multiplier);
            }
        }
    }

    let totalMass = 0;
    let details = [];
    for (const [element, count] of Object.entries(elementCounts)) {
        const elData = Object.values(ELEMENT_DATABASE).find(e => e.symbol === element);
        if (!elData) return null;
        const mass = parseFloat(elData.mass) * count;
        totalMass += mass;
        details.push(`${element}: ${elData.mass} × ${count} = ${mass.toFixed(3)}`);
    }

    return totalMass > 0 ? { mass: totalMass, details, elements: elementCounts } : null;
}

// ==========================================
// HELPER: PARSE PERSAMAAN REAKSI
// ==========================================
function parseReactionEquation(equation) {
    if (!equation) return null;
    equation = equation.replace(/\s+/g, '').replace('→', '=').replace('->', '=').replace('=>', '=');
    const sides = equation.split('=');
    if (sides.length !== 2) return null;

    const parseSide = (side) => {
        const compounds = side.split('+');
        return compounds.map(compound => {
            const match = compound.match(/^(\d*)([A-Za-z0-9()]+)$/);
            if (!match) return null;
            const coefficient = match[1] ? parseInt(match[1]) : 1;
            const formula = match[2];
            const parsed = parseFormulaAdvanced(formula);
            if (!parsed) return null;
            return { coefficient, formula, molarMass: parsed.mass, elements: parsed.elements };
        }).filter(c => c !== null);
    };

    const reactants = parseSide(sides[0]);
    const products = parseSide(sides[1]);

    if (reactants.length === 0 || products.length === 0) return null;
    return { reactants, products, raw: equation };
}

// ==========================================
// FITUR 1: STOICHIOMETRY CALCULATOR
// ==========================================
function renderStoichiometryCard() {
    return `
        <div class="adv-chem-card grid-4-div1">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">⚗️</div>
                <div>
                    <div class="adv-chem-title">Stoichiometry Calculator</div>
                    <div class="adv-chem-subtitle">Pipeline otomatis: Gram ↔ Mol ↔ Ratio</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Persamaan Reaksi</label>
                    <input type="text" class="adv-chem-input" id="stoich-equation" placeholder="2H2 + O2 -> 2H2O">
                </div>
                <div class="adv-chem-input-group">
                    <label>Zat Diketahui (Rumus)</label>
                    <input type="text" class="adv-chem-input" id="stoich-known" placeholder="H2">
                </div>
                <div class="adv-chem-input-group">
                    <label>Nilai Diketahui</label>
                    <input type="number" class="adv-chem-input" id="stoich-value" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Satuan Diketahui</label>
                    <select class="adv-chem-input" id="stoich-unit-in">
                        <option value="mol">Mol</option>
                        <option value="gram">Gram</option>
                    </select>
                </div>
                <div class="adv-chem-input-group">
                    <label>Zat Dicari (Rumus)</label>
                    <input type="text" class="adv-chem-input" id="stoich-target" placeholder="H2O">
                </div>
                <div class="adv-chem-input-group">
                    <label>Satuan Hasil</label>
                    <select class="adv-chem-input" id="stoich-unit-out">
                        <option value="mol">Mol</option>
                        <option value="gram">Gram</option>
                    </select>
                </div>
                <button class="adv-chem-btn" onclick="calculateStoichiometry()">Hitung Stoikiometri</button>
                <div class="adv-chem-result" id="stoich-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculateStoichiometry() {
    const equation = document.getElementById('stoich-equation').value.trim();
    const knownFormula = document.getElementById('stoich-known').value.trim();
    const value = parseFloat(document.getElementById('stoich-value').value);
    const unitIn = document.getElementById('stoich-unit-in').value;
    const targetFormula = document.getElementById('stoich-target').value.trim();
    const unitOut = document.getElementById('stoich-unit-out').value;
    const resultBox = document.getElementById('stoich-result');

    if (!equation || !knownFormula || isNaN(value) || !targetFormula) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Lengkapi semua input!</span>';
        return;
    }

    const parsed = parseReactionEquation(equation);
    if (!parsed) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Format persamaan salah! Gunakan: 2H2 + O2 -> 2H2O</span>';
        return;
    }

    const allCompounds = [...parsed.reactants, ...parsed.products];
    const known = allCompounds.find(c => c.formula === knownFormula);
    const target = allCompounds.find(c => c.formula === targetFormula);

    if (!known || !target) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Zat tidak ditemukan dalam persamaan!</span>';
        return;
    }

    let steps = [];
    steps.push('<strong>1. Data Diketahui:</strong>');
    steps.push(`   Persamaan: ${parsed.raw}`);
    steps.push(`   Zat diketahui: ${knownFormula} = ${value} ${unitIn}`);
    steps.push(`   Zat dicari: ${targetFormula} (${unitOut})`);

  
    let knownMoles = value;
    if (unitIn === 'gram') {
        knownMoles = value / known.molarMass;
        steps.push(`<strong>2. Konversi ke Mol:</strong>`);
        steps.push(`   Massa molar ${knownFormula} = ${known.molarMass.toFixed(3)} g/mol`);
        steps.push(`   n = ${value} ÷ ${known.molarMass.toFixed(3)} = ${knownMoles.toFixed(4)} mol`);
    } else {
        steps.push(`<strong>2. Mol Diketahui:</strong>`);
        steps.push(`   n(${knownFormula}) = ${knownMoles.toFixed(4)} mol`);
    }

    // Step 3: Hitung mol target via rasio koefisien
    const ratio = target.coefficient / known.coefficient;
    const targetMoles = knownMoles * ratio;
    steps.push(`<strong>3. Hitung Mol Target (Rasio Koefisien):</strong>`);
    steps.push(`   Koefisien ${targetFormula}:${knownFormula} = ${target.coefficient}:${known.coefficient}`);
    steps.push(`   n(${targetFormula}) = ${knownMoles.toFixed(4)} × (${target.coefficient}/${known.coefficient}) = ${targetMoles.toFixed(4)} mol`);


    let finalResult = targetMoles;
    let finalUnit = 'mol';
    if (unitOut === 'gram') {
        finalResult = targetMoles * target.molarMass;
        finalUnit = 'gram';
        steps.push(`<strong>4. Konversi ke Gram:</strong>`);
        steps.push(`   Massa molar ${targetFormula} = ${target.molarMass.toFixed(3)} g/mol`);
        steps.push(`   m = ${targetMoles.toFixed(4)} × ${target.molarMass.toFixed(3)} = ${finalResult.toFixed(4)} gram`);
    }

    steps.push(`<strong>5. Hasil Akhir:</strong>`);
    steps.push(`   ${targetFormula} = <span style="color:#00ff88;font-weight:bold;">${finalResult.toFixed(4)} ${finalUnit}</span>`);

    resultBox.innerHTML = `
        <div style="color:#00ff88;font-weight:bold;font-size:16px;margin-bottom:10px;">${finalResult.toFixed(4)} ${finalUnit}</div>
        <div class="adv-chem-steps">
            <div class="step-title">Langkah Perhitungan:</div>
            ${steps.map(s => `<div class="step-item">${s}</div>`).join('')}
        </div>
    `;
}

// ==========================================
// FITUR 2: LIMITING REAGENT CALCULATOR
// ==========================================
function renderLimitingReagentCard() {
    return `
        <div class="adv-chem-card grid-4-div2">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">🎯</div>
                <div>
                    <div class="adv-chem-title">Limiting Reagent</div>
                    <div class="adv-chem-subtitle">Auto-detect pereaksi pembatas</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Persamaan Reaksi</label>
                    <input type="text" class="adv-chem-input" id="limit-equation" placeholder="2H2 + O2 -> 2H2O">
                </div>
                <div class="adv-chem-input-group">
                    <label>Zat A (Rumus)</label>
                    <input type="text" class="adv-chem-input" id="limit-a" placeholder="H2">
                </div>
                <div class="adv-chem-input-group">
                    <label>Jumlah Zat A (mol)</label>
                    <input type="number" class="adv-chem-input" id="limit-a-mol" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Zat B (Rumus)</label>
                    <input type="text" class="adv-chem-input" id="limit-b" placeholder="O2">
                </div>
                <div class="adv-chem-input-group">
                    <label>Jumlah Zat B (mol)</label>
                    <input type="number" class="adv-chem-input" id="limit-b-mol" placeholder="0.00" step="0.01">
                </div>
                <button class="adv-chem-btn" onclick="calculateLimitingReagent()">Hitung Pereaksi Pembatas</button>
                <div class="adv-chem-result" id="limit-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculateLimitingReagent() {
    const equation = document.getElementById('limit-equation').value.trim();
    const aFormula = document.getElementById('limit-a').value.trim();
    const aMoles = parseFloat(document.getElementById('limit-a-mol').value);
    const bFormula = document.getElementById('limit-b').value.trim();
    const bMoles = parseFloat(document.getElementById('limit-b-mol').value);
    const resultBox = document.getElementById('limit-result');

    if (!equation || !aFormula || isNaN(aMoles) || !bFormula || isNaN(bMoles)) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Lengkapi semua input!</span>';
        return;
    }

    const parsed = parseReactionEquation(equation);
    if (!parsed) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Format persamaan salah!</span>';
        return;
    }

    const aComp = parsed.reactants.find(c => c.formula === aFormula);
    const bComp = parsed.reactants.find(c => c.formula === bFormula);

    if (!aComp || !bComp) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Zat harus ada di sisi REAKTAN!</span>';
        return;
    }

    const ratioA = aMoles / aComp.coefficient;
    const ratioB = bMoles / bComp.coefficient;

    let steps = [];
    steps.push('<strong>1. Data Diketahui:</strong>');
    steps.push(`   Persamaan: ${parsed.raw}`);
    steps.push(`   ${aFormula}: ${aMoles} mol (koefisien ${aComp.coefficient})`);
    steps.push(`   ${bFormula}: ${bMoles} mol (koefisien ${bComp.coefficient})`);

    steps.push('<strong>2. Hitung Rasio Mol/Koefisien:</strong>');
    steps.push(`   Rasio ${aFormula} = ${aMoles} ÷ ${aComp.coefficient} = ${ratioA.toFixed(4)}`);
    steps.push(`   Rasio ${bFormula} = ${bMoles} ÷ ${bComp.coefficient} = ${ratioB.toFixed(4)}`);

    let limiting, excess, excessRemaining, limitingComp, excessComp, limitingMoles;

    if (ratioA < ratioB) {
        limiting = aFormula; excess = bFormula;
        limitingComp = aComp; excessComp = bComp; limitingMoles = aMoles;
        const neededB = (bComp.coefficient / aComp.coefficient) * aMoles;
        excessRemaining = bMoles - neededB;
        steps.push(`<strong>3. Kesimpulan:</strong>`);
        steps.push(`   Karena ${ratioA.toFixed(4)} < ${ratioB.toFixed(4)}`);
        steps.push(`   → <span style="color:#ff4444;font-weight:bold;">${aFormula} = PEREAKSI PEMBATAS</span>`);
        steps.push(`<strong>4. Sisa Pereaksi:</strong>`);
        steps.push(`   ${bFormula} dibutuhkan = (${bComp.coefficient}/${aComp.coefficient}) × ${aMoles} = ${neededB.toFixed(4)} mol`);
        steps.push(`   Sisa ${bFormula} = ${bMoles} - ${neededB.toFixed(4)} = ${excessRemaining.toFixed(4)} mol`);
    } else {
        limiting = bFormula; excess = aFormula;
        limitingComp = bComp; excessComp = aComp; limitingMoles = bMoles;
        const neededA = (aComp.coefficient / bComp.coefficient) * bMoles;
        excessRemaining = aMoles - neededA;
        steps.push(`<strong>3. Kesimpulan:</strong>`);
        steps.push(`   Karena ${ratioB.toFixed(4)} ≤ ${ratioA.toFixed(4)}`);
        steps.push(`   → <span style="color:#ff4444;font-weight:bold;">${bFormula} = PEREAKSI PEMBATAS</span>`);
        steps.push(`<strong>4. Sisa Pereaksi:</strong>`);
        steps.push(`   ${aFormula} dibutuhkan = (${aComp.coefficient}/${bComp.coefficient}) × ${bMoles} = ${neededA.toFixed(4)} mol`);
        steps.push(`   Sisa ${aFormula} = ${aMoles} - ${neededA.toFixed(4)} = ${excessRemaining.toFixed(4)} mol`);
    }

  
    const firstProduct = parsed.products[0];
    let productInfo = '';
    if (firstProduct) {
        const productMoles = (firstProduct.coefficient / limitingComp.coefficient) * limitingMoles;
        const productMass = productMoles * firstProduct.molarMass;
        steps.push(`<strong>5. Produk Maksimum (${firstProduct.formula}):</strong>`);
        steps.push(`   n = (${firstProduct.coefficient}/${limitingComp.coefficient}) × ${limitingMoles} = ${productMoles.toFixed(4)} mol`);
        steps.push(`   m = ${productMoles.toFixed(4)} × ${firstProduct.molarMass.toFixed(3)} = ${productMass.toFixed(4)} gram`);
        productInfo = `<div style="margin-top:8px;font-size:11px;color:var(--text-muted);">Produk ${firstProduct.formula}: ${productMoles.toFixed(4)} mol (${productMass.toFixed(4)} g)</div>`;
    }

    resultBox.innerHTML = `
        <div style="color:#ff4444;font-weight:bold;font-size:14px;margin-bottom:6px;">Pereaksi Pembatas: ${limiting}</div>
        <div style="color:#ffcc00;font-size:12px;margin-bottom:10px;">Sisa ${excess}: ${excessRemaining.toFixed(4)} mol</div>
        ${productInfo}
        <div class="adv-chem-steps">
            <div class="step-title">Langkah Perhitungan:</div>
            ${steps.map(s => `<div class="step-item">${s}</div>`).join('')}
        </div>
    `;
}

// ==========================================
// FITUR 3: PERCENT YIELD CALCULATOR
// ==========================================
function renderPercentYieldCard() {
    return `
        <div class="adv-chem-card grid-5-div2">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">📊</div>
                <div>
                    <div class="adv-chem-title">Percent Yield</div>
                    <div class="adv-chem-subtitle">Efisiensi reaksi</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Hasil Teoritis</label>
                    <input type="number" class="adv-chem-input" id="yield-theo" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Hasil Aktual</label>
                    <input type="number" class="adv-chem-input" id="yield-actual" placeholder="0.00" step="0.01">
                </div>
                <button class="adv-chem-btn" onclick="calculatePercentYield()">Hitung % Yield</button>
                <div class="adv-chem-result" id="yield-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculatePercentYield() {
    const theo = parseFloat(document.getElementById('yield-theo').value);
    const actual = parseFloat(document.getElementById('yield-actual').value);
    const resultBox = document.getElementById('yield-result');

    if (isNaN(theo) || isNaN(actual) || theo === 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
        return;
    }

    const percent = (actual / theo) * 100;

    let steps = [];
    steps.push('<strong>1. Data Diketahui:</strong>');
    steps.push(`   Hasil Teoritis = ${theo}`);
    steps.push(`   Hasil Aktual = ${actual}`);
    steps.push('<strong>2. Rumus:</strong>');
    steps.push(`   % Yield = (Aktual ÷ Teoritis) × 100%`);
    steps.push('<strong>3. Perhitungan:</strong>');
    steps.push(`   = (${actual} ÷ ${theo}) × 100%`);
    steps.push(`   = <span style="color:#00ff88;font-weight:bold;">${percent.toFixed(2)}%</span>`);

    resultBox.innerHTML = `
        <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">${percent.toFixed(2)}%</div>
        <div class="adv-chem-steps">
            <div class="step-title">Langkah Perhitungan:</div>
            ${steps.map(s => `<div class="step-item">${s}</div>`).join('')}
        </div>
    `;
}

// ==========================================
// FITUR 4: MOLARITY & DILUTION CALCULATOR
// ==========================================
function renderMolarityDilutionCard() {
    return `
        <div class="adv-chem-card grid-5-div3">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">🧪</div>
                <div>
                    <div class="adv-chem-title">Molarity & Dilution</div>
                    <div class="adv-chem-subtitle">M = mol/V | M₁V₁ = M₂V₂</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Mode</label>
                    <select class="adv-chem-input" id="mol-dil-mode" onchange="updateMolDilUI()">
                        <option value="molarity">Hitung Molaritas (M = mol/V)</option>
                        <option value="mol-from-m">Mol dari Molaritas (mol = M×V)</option>
                        <option value="dilution">Pengenceran (M₁V₁ = M₂V₂)</option>
                    </select>
                </div>
                
                <div id="mol-dil-molarity-inputs">
                    <div class="adv-chem-input-group">
                        <label>Mol Zat Terlarut</label>
                        <input type="number" class="adv-chem-input" id="md-mol" placeholder="0.00" step="0.01">
                    </div>
                    <div class="adv-chem-input-group">
                        <label>Volume Larutan (L)</label>
                        <input type="number" class="adv-chem-input" id="md-vol" placeholder="0.00" step="0.01">
                    </div>
                </div>
                
                <div id="mol-dil-mol-from-m-inputs" style="display:none;">
                    <div class="adv-chem-input-group">
                        <label>Molaritas (M)</label>
                        <input type="number" class="adv-chem-input" id="md-m" placeholder="0.00" step="0.01">
                    </div>
                    <div class="adv-chem-input-group">
                        <label>Volume (L)</label>
                        <input type="number" class="adv-chem-input" id="md-vol2" placeholder="0.00" step="0.01">
                    </div>
                </div>
                
                <div id="mol-dil-dilution-inputs" style="display:none;">
                    <div class="adv-chem-input-group">
                        <label>M₁ (Molaritas Awal)</label>
                        <input type="number" class="adv-chem-input" id="md-m1" placeholder="0.00" step="0.01">
                    </div>
                    <div class="adv-chem-input-group">
                        <label>V₁ (Volume Awal)</label>
                        <input type="number" class="adv-chem-input" id="md-v1" placeholder="0.00" step="0.01">
                    </div>
                    <div class="adv-chem-input-group">
                        <label>M₂ (Molaritas Akhir)</label>
                        <input type="number" class="adv-chem-input" id="md-m2" placeholder="0.00" step="0.01">
                    </div>
                    <div class="adv-chem-input-group">
                        <label>V₂ (Volume Akhir)</label>
                        <input type="number" class="adv-chem-input" id="md-v2" placeholder="0.00" step="0.01">
                    </div>
                    <div style="font-size:10px;color:var(--text-muted);">* Kosongkan 1 nilai yang ingin dihitung</div>
                </div>
                
                <button class="adv-chem-btn" onclick="calculateMolarityDilution()">Hitung</button>
                <div class="adv-chem-result" id="mol-dil-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function updateMolDilUI() {
    const mode = document.getElementById('mol-dil-mode').value;
    document.getElementById('mol-dil-molarity-inputs').style.display = mode === 'molarity' ? 'block' : 'none';
    document.getElementById('mol-dil-mol-from-m-inputs').style.display = mode === 'mol-from-m' ? 'block' : 'none';
    document.getElementById('mol-dil-dilution-inputs').style.display = mode === 'dilution' ? 'block' : 'none';
}

function calculateMolarityDilution() {
    const mode = document.getElementById('mol-dil-mode').value;
    const resultBox = document.getElementById('mol-dil-result');

    if (mode === 'molarity') {
        const mol = parseFloat(document.getElementById('md-mol').value);
        const vol = parseFloat(document.getElementById('md-vol').value);
        if (isNaN(mol) || isNaN(vol) || vol === 0) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }
        const M = mol / vol;
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   mol = ${mol} mol, V = ${vol} L`);
        steps.push('<strong>2. Rumus:</strong>');
        steps.push(`   M = mol ÷ V`);
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   M = ${mol} ÷ ${vol} = <span style="color:#00ff88;font-weight:bold;">${M.toFixed(4)} M</span>`);
        resultBox.innerHTML = `<div style="color:#00ff88;font-weight:bold;font-size:16px;margin-bottom:10px;">${M.toFixed(4)} M</div><div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>`;
    } else if (mode === 'mol-from-m') {
        const M = parseFloat(document.getElementById('md-m').value);
        const V = parseFloat(document.getElementById('md-vol2').value);
        if (isNaN(M) || isNaN(V)) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }
        const mol = M * V;
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   M = ${M} M, V = ${V} L`);
        steps.push('<strong>2. Rumus:</strong>');
        steps.push(`   mol = M × V`);
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   mol = ${M} × ${V} = <span style="color:#00ff88;font-weight:bold;">${mol.toFixed(4)} mol</span>`);
        resultBox.innerHTML = `<div style="color:#00ff88;font-weight:bold;font-size:16px;margin-bottom:10px;">${mol.toFixed(4)} mol</div><div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>`;
    } else {
        const m1 = document.getElementById('md-m1').value;
        const v1 = document.getElementById('md-v1').value;
        const m2 = document.getElementById('md-m2').value;
        const v2 = document.getElementById('md-v2').value;

        const filled = [m1, v1, m2, v2].filter(v => v !== '').length;
        if (filled !== 3) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Isi tepat 3 nilai, kosongkan 1 yang ingin dihitung!</span>';
            return;
        }

        let result, unknown, steps = [];
        steps.push('<strong>1. Rumus:</strong> M₁V₁ = M₂V₂');
        steps.push('<strong>2. Perhitungan:</strong>');

        if (m1 === '') {
            const _v1 = parseFloat(v1), _m2 = parseFloat(m2), _v2 = parseFloat(v2);
            if (isNaN(_v1) || isNaN(_m2) || isNaN(_v2) || _v1 === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
            result = (_m2 * _v2) / _v1;
            unknown = 'M₁';
            steps.push(`   M₁ = (M₂ × V₂) ÷ V₁ = (${_m2} × ${_v2}) ÷ ${_v1}`);
        } else if (v1 === '') {
            const _m1 = parseFloat(m1), _m2 = parseFloat(m2), _v2 = parseFloat(v2);
            if (isNaN(_m1) || isNaN(_m2) || isNaN(_v2) || _m1 === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
            result = (_m2 * _v2) / _m1;
            unknown = 'V₁';
            steps.push(`   V₁ = (M₂ × V₂) ÷ M₁ = (${_m2} × ${_v2}) ÷ ${_m1}`);
        } else if (m2 === '') {
            const _m1 = parseFloat(m1), _v1 = parseFloat(v1), _v2 = parseFloat(v2);
            if (isNaN(_m1) || isNaN(_v1) || isNaN(_v2) || _v2 === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
            result = (_m1 * _v1) / _v2;
            unknown = 'M₂';
            steps.push(`   M₂ = (M₁ × V₁) ÷ V₂ = (${_m1} × ${_v1}) ÷ ${_v2}`);
        } else {
            const _m1 = parseFloat(m1), _v1 = parseFloat(v1), _m2 = parseFloat(m2);
            if (isNaN(_m1) || isNaN(_v1) || isNaN(_m2) || _m2 === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
            result = (_m1 * _v1) / _m2;
            unknown = 'V₂';
            steps.push(`   V₂ = (M₁ × V₁) ÷ M₂ = (${_m1} × ${_v1}) ÷ ${_m2}`);
        }

        steps.push(`   = <span style="color:#00ff88;font-weight:bold;">${result.toFixed(4)}</span>`);
        resultBox.innerHTML = `<div style="color:#00ff88;font-weight:bold;font-size:16px;margin-bottom:10px;">${unknown} = ${result.toFixed(4)}</div><div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>`;
    }
}

// ==========================================
// FITUR 5: IDEAL GAS LAW CALCULATOR
// ==========================================
function renderIdealGasCard() {
    return `
        <div class="adv-chem-card grid-5-div1">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">🌡️</div>
                <div>
                    <div class="adv-chem-title">Ideal Gas Law</div>
                    <div class="adv-chem-subtitle">PV = nRT | R = 0.0821 L·atm/(mol·K)</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Tekanan P (atm)</label>
                    <input type="number" class="adv-chem-input" id="gas-p" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Volume V (L)</label>
                    <input type="number" class="adv-chem-input" id="gas-v" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Mol n</label>
                    <input type="number" class="adv-chem-input" id="gas-n" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Suhu T (Kelvin)</label>
                    <input type="number" class="adv-chem-input" id="gas-t" placeholder="0.00" step="0.01">
                </div>
                <div style="font-size:10px;color:var(--text-muted);">* Isi 3 nilai, kosongkan 1 yang ingin dihitung</div>
                <button class="adv-chem-btn" onclick="calculateIdealGas()">Hitung</button>
                <div class="adv-chem-result" id="gas-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculateIdealGas() {
    const P = document.getElementById('gas-p').value;
    const V = document.getElementById('gas-v').value;
    const n = document.getElementById('gas-n').value;
    const T = document.getElementById('gas-t').value;
    const resultBox = document.getElementById('gas-result');
    const R = 0.0821;

    const filled = [P, V, n, T].filter(v => v !== '').length;
    if (filled !== 3) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Isi tepat 3 nilai, kosongkan 1 yang ingin dihitung!</span>';
        return;
    }

    let result, unknown, steps = [];
    steps.push('<strong>1. Rumus:</strong> PV = nRT (R = 0.0821 L·atm/(mol·K))');
    steps.push('<strong>2. Perhitungan:</strong>');

    if (P === '') {
        const _V = parseFloat(V), _n = parseFloat(n), _T = parseFloat(T);
        if (isNaN(_V) || isNaN(_n) || isNaN(_T) || _V === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        result = (_n * R * _T) / _V;
        unknown = 'P (atm)';
        steps.push(`   P = (n × R × T) ÷ V = (${_n} × 0.0821 × ${_T}) ÷ ${_V}`);
    } else if (V === '') {
        const _P = parseFloat(P), _n = parseFloat(n), _T = parseFloat(T);
        if (isNaN(_P) || isNaN(_n) || isNaN(_T) || _P === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        result = (_n * R * _T) / _P;
        unknown = 'V (L)';
        steps.push(`   V = (n × R × T) ÷ P = (${_n} × 0.0821 × ${_T}) ÷ ${_P}`);
    } else if (n === '') {
        const _P = parseFloat(P), _V = parseFloat(V), _T = parseFloat(T);
        if (isNaN(_P) || isNaN(_V) || isNaN(_T) || _T === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        result = (_P * _V) / (R * _T);
        unknown = 'n (mol)';
        steps.push(`   n = (P × V) ÷ (R × T) = (${_P} × ${_V}) ÷ (0.0821 × ${_T})`);
    } else {
        const _P = parseFloat(P), _V = parseFloat(V), _n = parseFloat(n);
        if (isNaN(_P) || isNaN(_V) || isNaN(_n) || _n === 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        result = (_P * _V) / (_n * R);
        unknown = 'T (K)';
        steps.push(`   T = (P × V) ÷ (n × R) = (${_P} × ${_V}) ÷ (${_n} × 0.0821)`);
    }

    steps.push(`   = <span style="color:#00ff88;font-weight:bold;">${result.toFixed(4)}</span>`);
    resultBox.innerHTML = `<div style="color:#00ff88;font-weight:bold;font-size:16px;margin-bottom:10px;">${unknown} = ${result.toFixed(4)}</div><div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>`;
}

// ==========================================
// CHEMICAL DATABASE RENDER
// ==========================================
function renderChemicalDatabase() {
    return `
        <div class="chem-db-section">
            <div class="chem-db-header">
                <div class="adv-chem-icon">📚</div>
                <div>
                    <div class="chem-db-title">Chemical Formula Database</div>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${CHEMICAL_DATABASE.length} senyawa tersedia</div>
                </div>
            </div>
            <input type="text" class="chem-db-search" id="chem-db-search" placeholder="Cari senyawa (nama/rumus/kategori)...">
            <div class="chem-db-grid" id="chem-db-grid"></div>
        </div>
    `;
}

function renderDatabaseItems(items) {
    const grid = document.getElementById('chem-db-grid');
    if (!grid) return;
    grid.innerHTML = items.map(item => {
        const mm = parseFormulaAdvanced(item.formula);
        return `
            <div class="chem-db-item" onclick="showCompoundDetail('${item.formula}')">
                <div class="chem-db-item-formula">${item.formula}</div>
                <div class="chem-db-item-name">${item.name}</div>
                <div class="chem-db-item-mass">${mm ? mm.mass.toFixed(2) + ' g/mol' : 'N/A'}</div>
            </div>
        `;
    }).join('');
}

function showCompoundDetail(formula) {
    const compound = CHEMICAL_DATABASE.find(c => c.formula === formula);
    if (!compound) return;
    const mm = parseFormulaAdvanced(formula);
    const details = mm ? mm.details.join('<br>') : 'N/A';
    showChatMessage('bot', `
        <strong>${compound.name}</strong><br>
        <span style="font-family:var(--font-mono);color:#00ff88;">${compound.formula}</span><br>
        <span style="font-size:11px;color:var(--text-muted);">Kategori: ${compound.category}</span><br>
        <span style="font-size:11px;color:var(--text-muted);">Massa Molar: ${mm ? mm.mass.toFixed(3) + ' g/mol' : 'N/A'}</span><br>
        <span style="font-size:11px;color:var(--text-muted);margin-top:8px;display:block;">${compound.desc}</span>
        ${mm ? `<div style="margin-top:8px;font-size:10px;color:var(--text-muted);border-top:1px solid var(--border-subtle);padding-top:6px;">${details}</div>` : ''}
    `);
}
// ==========================================
// FITUR BARU: HELPER PARSE MOLAR MASS DARI RUMUS KIMIA
// ==========================================
function parseMolarMass(formula) {
    if (!formula) return null;
    const regex = /([A-Z][a-z]?)(\d*)/g;
    let match; let totalMass = 0; let details = [];
    while ((match = regex.exec(formula)) !== null) {
        const element = match[1];
        const count = match[2] ? parseInt(match[2]) : 1;
        const elData = Object.values(ELEMENT_DATABASE).find(e => e.symbol === element);
        if (elData) {
            const mass = parseFloat(elData.mass) * count;
            totalMass += mass;
            details.push(`${element}: ${elData.mass} × ${count} = ${mass.toFixed(3)}`);
        } else { return null; }
    }
    return totalMass > 0 ? { mass: totalMass, details } : null;
}

function calculateMolarMass() {
    const formula = document.getElementById('molar-formula').value.trim();
    const resultBox = document.getElementById('molar-result');
    if (!formula) { resultBox.innerHTML = '<span style="color:#ff4444;">Masukkan rumus!</span>'; return; }
    const parsed = parseMolarMass(formula);
    if (parsed) {
        resultBox.innerHTML = `<div style="color:#00ff88; font-weight:bold; margin-bottom:8px;">${parsed.mass.toFixed(3)} g/mol</div><div style="font-size:11px; color:var(--text-muted);">${parsed.details.join('<br>')}</div>`;
    } else {
        resultBox.innerHTML = '<span style="color:#ff4444;">Rumus tidak valid atau elemen tidak ditemukan.</span>';
    }
}


function updateConvModeUI() {
    const mode = document.getElementById('conv-mode').value;
    const label = document.getElementById('conv-value-label');
    const input = document.getElementById('conv-value');
    if (mode === 'mol-to-gram') {
        label.textContent = 'Jumlah Mol (n)';
        input.placeholder = '0.00';
    } else {
        label.textContent = 'Massa (gram)';
        input.placeholder = '0.00';
    }
}


function autoFillMolarMass() {
    const formula = document.getElementById('conv-formula').value.trim();
    const hint = document.getElementById('molar-source-hint');
    const molarInput = document.getElementById('conv-molar-mass');
    if (!formula) {
        hint.textContent = '';
        return;
    }
    const parsed = parseMolarMass(formula);
    if (parsed) {
        molarInput.value = parsed.mass.toFixed(3);
        hint.textContent = `(auto dari ${formula})`;
    } else {
        hint.textContent = '(rumus tidak valid)';
        hint.style.color = '#ff4444';
    }
}


function convertMoleMass() {
    const mode = document.getElementById('conv-mode').value;
    const formula = document.getElementById('conv-formula').value.trim();
    const value = parseFloat(document.getElementById('conv-value').value);
    const manualMolarMass = parseFloat(document.getElementById('conv-molar-mass').value);
    const resultBox = document.getElementById('conv-result');

  
    if (isNaN(value)) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Masukkan nilai yang valid!</span>';
        return;
    }

   
    let molarMass = manualMolarMass;
    let molarDetails = [];
    let molarSource = 'Manual';

    if (formula) {
        const parsed = parseMolarMass(formula);
        if (!parsed) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Rumus kimia tidak valid!</span>';
            return;
        }
        molarMass = parsed.mass;
        molarDetails = parsed.details;
        molarSource = `Dari rumus ${formula}`;
       
        document.getElementById('conv-molar-mass').value = molarMass.toFixed(3);
    }

    if (isNaN(molarMass) || molarMass === 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Massa molar harus > 0!</span>';
        return;
    }

    let result, formulaUsed, steps, unit, valueLabel;

    if (mode === 'mol-to-gram') {
      
        result = value * molarMass;
        formulaUsed = 'm = n × M';
        unit = 'gram';
        valueLabel = 'mol';
        steps = [
            `Diketahui: n = ${value} mol, M = ${molarMass.toFixed(3)} g/mol`,
            `Rumus: massa (m) = n × M`,
            `m = ${value} × ${molarMass.toFixed(3)}`,
            `m = ${result.toFixed(4)} gram`
        ];
    } else {
     
        result = value / molarMass;
        formulaUsed = 'n = m ÷ M';
        unit = 'mol';
        valueLabel = 'gram';
        steps = [
            `Diketahui: m = ${value} gram, M = ${molarMass.toFixed(3)} g/mol`,
            `Rumus: mol (n) = m ÷ M`,
            `n = ${value} ÷ ${molarMass.toFixed(3)}`,
            `n = ${result.toFixed(4)} mol`
        ];
    }

  
    let html = `<div style="color:#00ff88; font-weight:bold; font-size:18px; margin-bottom:10px;">${result.toFixed(4)} ${unit}</div>`;
    html += `<div style="font-size:11px; color:var(--text-secondary); margin-bottom:8px; line-height:1.7;">`;
    if (formula) html += `<div>📐 <strong>Rumus Kimia:</strong> <span style="color:#fff;">${formula}</span></div>`;
    html += `<div>⚖️ <strong>Massa Molar:</strong> <span style="color:#fff;">${molarMass.toFixed(3)} g/mol</span> <span style="color:var(--text-muted); font-size:10px;">(${molarSource})</span></div>`;
    html += `<div>📝 <strong>Rumus:</strong> <span style="color:#fff;">${formulaUsed}</span></div>`;
    html += `</div>`;
    html += `<div style="font-size:11px; color:var(--text-secondary); border-top:1px solid var(--border-subtle); padding-top:8px; line-height:1.8;">`;
    html += `<div style="font-weight:600; color:var(--text-primary); margin-bottom:4px;">Langkah Perhitungan:</div>`;
    steps.forEach((s, i) => { html += `<div>${i + 1}. ${s}</div>`; });
    html += `</div>`;

  
    if (molarDetails.length > 0) {
        html += `<div style="font-size:10px; color:var(--text-muted); margin-top:8px; border-top:1px solid var(--border-subtle); padding-top:6px;">`;
        html += `<div style="font-weight:600; margin-bottom:2px; color:var(--text-secondary);">Detail Massa Molar:</div>`;
        molarDetails.forEach(d => { html += `<div>${d}</div>`; });
        html += `</div>`;
    }

    resultBox.innerHTML = html;
}

function calculateRatio() {
    const coefA = parseFloat(document.getElementById('ratio-coef-a').value);
    const coefB = parseFloat(document.getElementById('ratio-coef-b').value);
    const molA = parseFloat(document.getElementById('ratio-mol-a').value);
    const resultBox = document.getElementById('ratio-result');
    if (isNaN(coefA) || isNaN(coefB) || isNaN(molA) || coefA === 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
        return;
    }

    const molB = (coefB / coefA) * molA;
    resultBox.innerHTML = `<div style="color:#00ff88; font-weight:bold;">${molB.toFixed(3)} mol Zat B</div><div style="font-size:11px; color:var(--text-muted); margin-top:4px;">Rasio ${coefA}:${coefB}</div>`;
}

// ==========================================
// FITUR 6: pH CALCULATOR
// ==========================================
function renderpHCard() {
    return `
        <div class="adv-chem-card grid-6-div">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">💧</div>
                <div>
                    <div class="adv-chem-title">pH Calculator</div>
                    <div class="adv-chem-subtitle">pH = -log[H⁺]</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Mode</label>
                    <select class="adv-chem-input" id="ph-mode" onchange="updatepHUI()">
                        <option value="h-to-ph">[H⁺] ke pH</option>
                        <option value="ph-to-h">pH ke [H⁺]</option>
                        <option value="oh-to-ph">[OH⁻] ke pH</option>
                    </select>
                </div>
                <div id="ph-input-h" class="adv-chem-input-group">
                    <label>Konsentrasi H⁺ (M)</label>
                    <input type="number" class="adv-chem-input" id="ph-val-h" placeholder="0.00" step="0.0001">
                </div>
                <div id="ph-input-ph" class="adv-chem-input-group" style="display:none;">
                    <label>Nilai pH</label>
                    <input type="number" class="adv-chem-input" id="ph-val-ph" placeholder="0.00" step="0.01">
                </div>
                <div id="ph-input-oh" class="adv-chem-input-group" style="display:none;">
                    <label>Konsentrasi OH⁻ (M)</label>
                    <input type="number" class="adv-chem-input" id="ph-val-oh" placeholder="0.00" step="0.0001">
                </div>
                <button class="adv-chem-btn" onclick="calculatepH()">Hitung pH</button>
                <div class="adv-chem-result" id="ph-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function updatepHUI() {
    const mode = document.getElementById('ph-mode').value;
    document.getElementById('ph-input-h').style.display = mode === 'h-to-ph' ? 'flex' : 'none';
    document.getElementById('ph-input-ph').style.display = mode === 'ph-to-h' ? 'flex' : 'none';
    document.getElementById('ph-input-oh').style.display = mode === 'oh-to-ph' ? 'flex' : 'none';
}

function calculatepH() {
    const mode = document.getElementById('ph-mode').value;
    const resultBox = document.getElementById('ph-result');
    let html = '';

    if (mode === 'h-to-ph') {
        const h = parseFloat(document.getElementById('ph-val-h').value);
        if (isNaN(h) || h <= 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        const pH = -Math.log10(h);
        html = `<div style="color:#00ff88;font-weight:bold;font-size:18px;">pH = ${pH.toFixed(2)}</div>`;
        html += `<div class="adv-chem-steps"><div class="step-title">Langkah:</div><div class="step-item">pH = -log(${h})</div><div class="step-item">pH = ${pH.toFixed(2)}</div></div>`;
    } else if (mode === 'ph-to-h') {
        const pH = parseFloat(document.getElementById('ph-val-ph').value);
        if (isNaN(pH)) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        const h = Math.pow(10, -pH);
        html = `<div style="color:#00ff88;font-weight:bold;font-size:16px;">[H⁺] = ${h.toExponential(3)} M</div>`;
        html += `<div class="adv-chem-steps"><div class="step-title">Langkah:</div><div class="step-item">[H⁺] = 10^(-${pH})</div><div class="step-item">[H⁺] = ${h.toExponential(3)} M</div></div>`;
    } else {
        const oh = parseFloat(document.getElementById('ph-val-oh').value);
        if (isNaN(oh) || oh <= 0) { resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>'; return; }
        const pOH = -Math.log10(oh);
        const pH = 14 - pOH;
        html = `<div style="color:#00ff88;font-weight:bold;font-size:18px;">pH = ${pH.toFixed(2)}</div>`;
        html += `<div class="adv-chem-steps"><div class="step-title">Langkah:</div><div class="step-item">pOH = -log(${oh}) = ${pOH.toFixed(2)}</div><div class="step-item">pH = 14 - ${pOH.toFixed(2)} = ${pH.toFixed(2)}</div></div>`;
    }
    resultBox.innerHTML = html;
}

// ==========================================
// FITUR 7: REACTION RATE CALCULATOR
// ==========================================
function renderReactionRateCard() {
    return `
        <div class="adv-chem-card grid-6-div">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">️</div>
                <div>
                    <div class="adv-chem-title">Reaction Rate</div>
                    <div class="adv-chem-subtitle">Laju = -Δ[A]/Δt</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Konsentrasi Awal [A]₀ (M)</label>
                    <input type="number" class="adv-chem-input" id="rate-a0" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Konsentrasi Akhir [A]ₜ (M)</label>
                    <input type="number" class="adv-chem-input" id="rate-at" placeholder="0.00" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Waktu (detik)</label>
                    <input type="number" class="adv-chem-input" id="rate-t" placeholder="0.00" step="0.1">
                </div>
                <button class="adv-chem-btn" onclick="calculateReactionRate()">Hitung Laju</button>
                <div class="adv-chem-result" id="rate-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculateReactionRate() {
    const a0 = parseFloat(document.getElementById('rate-a0').value);
    const at = parseFloat(document.getElementById('rate-at').value);
    const t = parseFloat(document.getElementById('rate-t').value);
    const resultBox = document.getElementById('rate-result');

    if (isNaN(a0) || isNaN(at) || isNaN(t) || t === 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
        return;
    }

    const rate = Math.abs((at - a0) / t);
    let html = `<div style="color:#00ff88;font-weight:bold;font-size:16px;">Laju = ${rate.toFixed(4)} M/s</div>`;
    html += `<div class="adv-chem-steps"><div class="step-title">Langkah:</div>`;
    html += `<div class="step-item">Δ[A] = ${at} - ${a0} = ${at - a0} M</div>`;
    html += `<div class="step-item">Laju = |Δ[A]| / Δt = ${Math.abs(at - a0)} / ${t}</div>`;
    html += `<div class="step-item">Laju = ${rate.toFixed(4)} M/s</div></div>`;
    resultBox.innerHTML = html;
}

// ==========================================
// FITUR 8: EMPIRICAL FORMULA CALCULATOR (FINAL & OPTIMIZED)
// ==========================================
function renderEmpiricalFormulaCard() {
    return `<div class="adv-chem-card grid-6-div">
        <div class="adv-chem-header">
            <div class="adv-chem-icon">🧬</div>
            <div>
                <div class="adv-chem-title">Empirical Formula</div>
                <div class="adv-chem-subtitle">Dari % Komposisi (Multi-Step Logic)</div>
            </div>
        </div>
        <div class="adv-chem-body">
            <div class="adv-chem-input-group">
                <label>Data (Format: Simbol Massa% per baris)</label>
                <textarea class="adv-chem-input" id="emp-data" rows="4" placeholder="C 40&#10;H 6.7&#10;O 53.3"></textarea>
            </div>
            <div class="adv-chem-input-group">
                <label>Massa Molar Senyawa (g/mol) - Opsional</label>
                <input type="number" class="adv-chem-input" id="emp-molar" placeholder="Kosongkan jika hanya empiris">
            </div>
            <button class="adv-chem-btn" onclick="calculateEmpirical()">Hitung Rumus</button>
            <div class="adv-chem-result" id="emp-result">Hasil akan muncul di sini...</div>
        </div>
    </div>`;
}

function calculateEmpirical() {
    const rawData = document.getElementById('emp-data').value.trim();
    const molarMass = parseFloat(document.getElementById('emp-molar').value);
    const resultBox = document.getElementById('emp-result');

    if (!rawData) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Masukkan data komposisi!</span>';
        return;
    }

   
    const lines = rawData.split('\n');
    const elements = [];

    for (const line of lines) {
        const parts = line.trim().split(/[\s,]+/);
        if (parts.length >= 2) {
            const symbol = parts[0];
            const mass = parseFloat(parts[1]);
            if (!isNaN(mass)) {
                const elData = Object.values(ELEMENT_DATABASE).find(e => e.symbol === symbol);
                if (elData) {
                    elements.push({ symbol, mass, atomicMass: parseFloat(elData.mass) });
                }
            }
        }
    }

    if (elements.length === 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Format salah atau unsur tidak ditemukan!</span>';
        return;
    }

  
    let minMol = Infinity;
    for (const el of elements) {
        el.moles = el.mass / el.atomicMass;
        if (el.moles < minMol) minMol = el.moles;
    }

   
    const ratios = [];
    for (const el of elements) {
        el.ratio = el.moles / minMol;
        ratios.push(el.ratio);
    }


    let multiplier = 1;
    const tolerance = 0.25;

    for (let m = 1; m <= 5; m++) {
        let allClose = true;
        for (let j = 0; j < ratios.length; j++) {
            const multiplied = ratios[j] * m;
            const rounded = Math.round(multiplied);
            const diff = Math.abs(multiplied - rounded);

         
            if (diff > tolerance) {
                allClose = false;
                break;
            }
        }

        if (allClose) {
            multiplier = m;
            break;
        }
    }

   
    for (const el of elements) {
        el.finalRatio = Math.round(el.ratio * multiplier);
    }

   
    let html = '<div class="adv-chem-steps">';

    html += '<div class="step-title">1. Perhitungan Mol (Massa / Ar):</div>';
    for (const el of elements) {
        html += `<div class="step-item">${el.symbol}: ${el.mass.toFixed(3)}g / ${el.atomicMass} = ${el.moles.toFixed(4)} mol</div>`;
    }

    html += `<div class="step-title">2. Rasio Mol (dibagi mol terkecil = ${minMol.toFixed(4)}):</div>`;
    for (const el of elements) {
        html += `<div class="step-item">${el.symbol}: ${el.moles.toFixed(4)} / ${minMol.toFixed(4)} = ${el.ratio.toFixed(4)}</div>`;
    }

    if (multiplier > 1) {
        html += `<div class="step-title">3. Multiplier Loop (Tolerance = ${tolerance}):</div>`;
        html += `<div class="step-item" style="color:#ffcc00;">Ditemukan pengali terkecil yang valid: <strong>${multiplier}</strong></div>`;
        for (const el of elements) {
            const multVal = el.ratio * multiplier;
            html += `<div class="step-item">${el.symbol}: ${el.ratio.toFixed(4)} × ${multiplier} = ${multVal.toFixed(4)} → <strong>${el.finalRatio}</strong></div>`;
        }
    } else {
        html += '<div class="step-title">3. Rasio sudah mendekati bilangan bulat (Multiplier = 1):</div>';
        for (const el of elements) {
            html += `<div class="step-item">${el.symbol}: ${el.ratio.toFixed(4)} → <strong>${el.finalRatio}</strong></div>`;
        }
    }

  
    let formula = '';
    for (const el of elements) {
        formula += el.symbol + (el.finalRatio > 1 ? `<sub>${el.finalRatio}</sub>` : '');
    }

    html += '<div class="step-title" style="margin-top:10px;">Rumus Empiris:</div>';
    html += `<div class="step-item" style="font-size:18px;font-weight:bold;color:#00ff88;">${formula}</div>`;

 
    if (!isNaN(molarMass) && molarMass > 0) {
        let empMass = 0;
        for (const el of elements) {
            empMass += el.finalRatio * el.atomicMass;
        }
        const n = Math.round(molarMass / empMass);
        let molFormula = '';
        for (const el of elements) {
            const finalR = el.finalRatio * n;
            molFormula += el.symbol + (finalR > 1 ? `<sub>${finalR}</sub>` : '');
        }
        html += `<div class="step-title">Rumus Molekul (n = ${n}):</div>`;
        html += `<div class="step-item" style="font-size:18px;font-weight:bold;color:#00ff88;">${molFormula}</div>`;
    }

    html += '</div>';
    resultBox.innerHTML = html;
}

function renderThermochemistryCard() {
    return `
        <div class="adv-chem-card grid-7-div">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">🔥</div>
                <div>
                    <div class="adv-chem-title">Thermochemistry</div>
                    <div class="adv-chem-subtitle">ΔG = ΔH - TΔS</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Mode</label>
                    <select class="adv-chem-input" id="thermo-mode" onchange="updateThermoUI()">
                        <option value="delta-g">Hitung ΔG (Reaksi Umum)</option>
                        <option value="delta-h">Hitung ΔH (Reaksi Umum)</option>
                        <option value="delta-h-phase">Hitung ΔH (Perubahan Fasa/Kesetimbangan)</option>
                        <option value="delta-s">Hitung ΔS</option>
                    </select>
                </div>
                
                <div id="thermo-delta-h-inputs">
                    <div class="adv-chem-input-group">
                        <label>ΔH (kJ/mol)</label>
                        <input type="number" class="adv-chem-input" id="thermo-dh" placeholder="-285.8" step="0.1">
                    </div>
                </div>
                
                <div id="thermo-delta-g-inputs">
                    <div class="adv-chem-input-group">
                        <label>ΔG (kJ/mol)</label>
                        <input type="number" class="adv-chem-input" id="thermo-dg" placeholder="-237.1" step="0.1">
                    </div>
                </div>
                
                <div id="thermo-delta-s-inputs">
                    <div class="adv-chem-input-group">
                        <label>ΔS (J/mol·K)</label>
                        <input type="number" class="adv-chem-input" id="thermo-ds" placeholder="69.9" step="0.1">
                    </div>
                </div>
                
                <div id="thermo-temp-inputs">
                    <div class="adv-chem-input-group">
                        <label>Suhu T (Kelvin)</label>
                        <input type="number" class="adv-chem-input" id="thermo-t" placeholder="298" step="1">
                    </div>
                </div>
                
                <button class="adv-chem-btn" onclick="calculateThermochemistry()">Hitung</button>
                <div class="adv-chem-result" id="thermo-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function updateThermoUI() {
    const mode = document.getElementById('thermo-mode').value;

  
    document.getElementById('thermo-delta-h-inputs').style.display = 'none';
    document.getElementById('thermo-delta-g-inputs').style.display = 'none';
    document.getElementById('thermo-delta-s-inputs').style.display = 'none';
    document.getElementById('thermo-temp-inputs').style.display = 'none';

   
    if (mode === 'delta-g') {
      
        document.getElementById('thermo-delta-h-inputs').style.display = 'block';
        document.getElementById('thermo-delta-s-inputs').style.display = 'block';
        document.getElementById('thermo-temp-inputs').style.display = 'block';
    } else if (mode === 'delta-h') {
       
        document.getElementById('thermo-delta-g-inputs').style.display = 'block';
        document.getElementById('thermo-delta-s-inputs').style.display = 'block';
        document.getElementById('thermo-temp-inputs').style.display = 'block';
    } else if (mode === 'delta-h-phase') {
       
        document.getElementById('thermo-delta-s-inputs').style.display = 'block';
        document.getElementById('thermo-temp-inputs').style.display = 'block';
    } else if (mode === 'delta-s') {
       
        document.getElementById('thermo-delta-h-inputs').style.display = 'block';
        document.getElementById('thermo-delta-g-inputs').style.display = 'block';
        document.getElementById('thermo-temp-inputs').style.display = 'block';
    }
}

function calculateThermochemistry() {
    const mode = document.getElementById('thermo-mode').value;
    const resultBox = document.getElementById('thermo-result');

    if (mode === 'delta-g') {
      
        const dH = parseFloat(document.getElementById('thermo-dh').value);
        const dS = parseFloat(document.getElementById('thermo-ds').value);
        const T = parseFloat(document.getElementById('thermo-t').value);

        if (isNaN(dH) || isNaN(dS) || isNaN(T)) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }

        const dG = dH - (T * dS / 1000);
        const spontaneous = dG < 0 ? 'Spontan' : dG > 0 ? 'Tidak Spontan' : 'Kesetimbangan';
        const color = dG < 0 ? '#00ff88' : dG > 0 ? '#ff4444' : '#ffcc00';

        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   ΔH = ${dH} kJ/mol`);
        steps.push(`   ΔS = ${dS} J/mol·K = ${(dS / 1000).toFixed(3)} kJ/mol·K`);
        steps.push(`   T = ${T} K`);
        steps.push('<strong>2. Rumus:</strong>');
        steps.push('   ΔG = ΔH - TΔS');
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   ΔG = ${dH} - (${T} × ${dS / 1000})`);
        steps.push(`   ΔG = ${dH} - ${(T * dS / 1000).toFixed(2)}`);
        steps.push(`   ΔG = <span style="color:${color};font-weight:bold;">${dG.toFixed(2)} kJ/mol</span>`);
        steps.push('<strong>4. Kesimpulan:</strong>');
        steps.push(`   Reaksi <span style="color:${color};font-weight:bold;">${spontaneous}</span>`);

        resultBox.innerHTML = `
            <div style="color:${color};font-weight:bold;font-size:18px;margin-bottom:10px;">ΔG = ${dG.toFixed(2)} kJ/mol</div>
            <div style="color:${color};font-size:12px;margin-bottom:10px;">${spontaneous}</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    } else if (mode === 'delta-h') {
       
        const dG = parseFloat(document.getElementById('thermo-dg').value);
        const dS = parseFloat(document.getElementById('thermo-ds').value);
        const T = parseFloat(document.getElementById('thermo-t').value);

        if (isNaN(dG) || isNaN(dS) || isNaN(T)) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }

        const dH = dG + (T * dS / 1000);
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   ΔG = ${dG} kJ/mol`);
        steps.push(`   ΔS = ${dS} J/mol·K`);
        steps.push(`   T = ${T} K`);
        steps.push('<strong>2. Rumus (Reaksi Umum):</strong>');
        steps.push('   ΔH = ΔG + TΔS');
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   ΔH = ${dG} + (${T} × ${dS / 1000})`);
        steps.push(`   ΔH = <span style="color:#00ff88;font-weight:bold;">${dH.toFixed(2)} kJ/mol</span>`);

        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">ΔH = ${dH.toFixed(2)} kJ/mol</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    } else if (mode === 'delta-h-phase') {
       
        const dS = parseFloat(document.getElementById('thermo-ds').value);
        const T = parseFloat(document.getElementById('thermo-t').value);

        if (isNaN(dS) || isNaN(T)) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }

        const dH = T * dS / 1000;
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   ΔS = ${dS} J/mol·K`);
        steps.push(`   T = ${T} K`);
        steps.push(`   ΔG = 0 (Kesetimbangan/Perubahan Fasa)`);
        steps.push('<strong>2. Rumus (Perubahan Fasa):</strong>');
        steps.push('   ΔG = ΔH - TΔS = 0');
        steps.push('   ΔH = TΔS');
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   ΔH = ${T} × ${dS / 1000}`);
        steps.push(`   ΔH = <span style="color:#00ff88;font-weight:bold;">${dH.toFixed(2)} kJ/mol</span>`);

        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">ΔH = ${dH.toFixed(2)} kJ/mol</div>
            <div style="color:#00ff88;font-size:12px;margin-bottom:10px;">Perubahan Fasa (Kesetimbangan)</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    } else if (mode === 'delta-s') {
     
        const dH = parseFloat(document.getElementById('thermo-dh').value);
        const dG = parseFloat(document.getElementById('thermo-dg').value);
        const T = parseFloat(document.getElementById('thermo-t').value);

        if (isNaN(dH) || isNaN(dG) || isNaN(T) || T === 0) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }

        const dS = ((dH - dG) / T) * 1000;
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   ΔH = ${dH} kJ/mol`);
        steps.push(`   ΔG = ${dG} kJ/mol`);
        steps.push(`   T = ${T} K`);
        steps.push('<strong>2. Rumus:</strong>');
        steps.push('   ΔS = (ΔH - ΔG) / T');
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   ΔS = (${dH} - ${dG}) / ${T} × 1000`);
        steps.push(`   ΔS = <span style="color:#00ff88;font-weight:bold;">${dS.toFixed(2)} J/mol·K</span>`);

        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">ΔS = ${dS.toFixed(2)} J/mol·K</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    }
}

// ==========================================
// FITUR 7: ELECTROCHEMISTRY CALCULATOR
// ==========================================
function renderElectrochemistryCard() {
    return `
        <div class="adv-chem-card grid-7-div">
            <div class="adv-chem-header">
                <div class="adv-chem-icon">⚡</div>
                <div>
                    <div class="adv-chem-title">Electrochemistry</div>
                    <div class="adv-chem-subtitle">E = E° - (RT/nF)lnQ</div>
                </div>
            </div>
            <div class="adv-chem-body">
                <div class="adv-chem-input-group">
                    <label>Potensial Standar E° (V)</label>
                    <input type="number" class="adv-chem-input" id="electro-e0" placeholder="1.10" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Jumlah Elektron (n)</label>
                    <input type="number" class="adv-chem-input" id="electro-n" placeholder="2" step="1">
                </div>
                <div class="adv-chem-input-group">
                    <label>Quotient Reaksi (Q)</label>
                    <input type="number" class="adv-chem-input" id="electro-q" placeholder="1.0" step="0.01">
                </div>
                <div class="adv-chem-input-group">
                    <label>Suhu T (Kelvin)</label>
                    <input type="number" class="adv-chem-input" id="electro-t" placeholder="298" step="1">
                </div>
                <button class="adv-chem-btn" onclick="calculateElectrochemistry()">Hitung Potensial Sel</button>
                <div class="adv-chem-result" id="electro-result">Hasil akan muncul di sini...</div>
            </div>
        </div>
    `;
}

function calculateElectrochemistry() {
    const E0 = parseFloat(document.getElementById('electro-e0').value);
    const n = parseFloat(document.getElementById('electro-n').value);
    const Q = parseFloat(document.getElementById('electro-q').value);
    const T = parseFloat(document.getElementById('electro-t').value);
    const resultBox = document.getElementById('electro-result');

    if (isNaN(E0) || isNaN(n) || isNaN(Q) || isNaN(T) || n === 0 || Q <= 0) {
        resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
        return;
    }

    const R = 8.314;
    const F = 96485;
    const E = E0 - ((R * T) / (n * F)) * Math.log(Q);

    let steps = [];
    steps.push('<strong>1. Data Diketahui:</strong>');
    steps.push(`   E° = ${E0} V`);
    steps.push(`   n = ${n} elektron`);
    steps.push(`   Q = ${Q}`);
    steps.push(`   T = ${T} K`);
    steps.push(`   R = 8.314 J/mol·K`);
    steps.push(`   F = 96485 C/mol`);
    steps.push('<strong>2. Rumus Nernst:</strong>');
    steps.push('   E = E° - (RT/nF)lnQ');
    steps.push('<strong>3. Perhitungan:</strong>');
    steps.push(`   RT/nF = (8.314 × ${T}) / (${n} × 96485) = ${((R * T) / (n * F)).toFixed(6)}`);
    steps.push(`   lnQ = ln(${Q}) = ${Math.log(Q).toFixed(4)}`);
    steps.push(`   E = ${E0} - (${((R * T) / (n * F)).toFixed(6)} × ${Math.log(Q).toFixed(4)})`);
    steps.push(`   E = <span style="color:#00ff88;font-weight:bold;">${E.toFixed(4)} V</span>`);

    const spontaneous = E > 0 ? 'Sel Galvani (Spontan)' : E < 0 ? 'Sel Elektrolisis (Tidak Spontan)' : 'Kesetimbangan';
    const color = E > 0 ? '#00ff88' : E < 0 ? '#ff4444' : '#ffcc00';

    resultBox.innerHTML = `
        <div style="color:${color};font-weight:bold;font-size:18px;margin-bottom:10px;">E = ${E.toFixed(4)} V</div>
        <div style="color:${color};font-size:12px;margin-bottom:10px;">${spontaneous}</div>
        <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
    `;
}

// ==========================================
// FITUR 8: BUFFER SOLUTION CALCULATOR (FIXED BY QA FEEDBACK)
// ==========================================
function renderBufferSolutionCard() {
    return `
 <div class="adv-chem-card grid-7-div">
     <div class="adv-chem-header">
         <div class="adv-chem-icon">🧪</div>
         <div>
             <div class="adv-chem-title">Buffer Solution</div>
             <div class="adv-chem-subtitle">pH = pKa + log([A⁻]/[HA])</div>
         </div>
     </div>
     <div class="adv-chem-body">
         <div class="adv-chem-input-group">
             <label>Mode</label>
             <select class="adv-chem-input" id="buffer-mode" onchange="updateBufferUI()">
                 <option value="ph">Hitung pH Buffer</option>
                 <option value="pka">Hitung pKa</option>
                 <option value="ratio">Hitung Rasio [A⁻]/[HA]</option>
             </select>
         </div>
         
         <!-- Input Ka (Untuk mode pH dan Ratio) -->
         <div id="buffer-ka-inputs" class="adv-chem-input-group">
             <label>Ka (Konstanta Asam)</label>
             <input type="number" class="adv-chem-input" id="buffer-ka" placeholder="1.8e-5" step="0.0000001">
         </div>
         
         <!-- Input pH (BARU: Untuk mode pKa dan Ratio) -->
         <div id="buffer-ph-inputs" class="adv-chem-input-group" style="display:none;">
             <label>Nilai pH</label>
             <input type="number" class="adv-chem-input" id="buffer-ph" placeholder="7.00" step="0.01">
         </div>
         
         <!-- Input Konsentrasi (Untuk mode pH dan pKa) -->
         <div id="buffer-conc-inputs">
             <div class="adv-chem-input-group">
                 <label>Konsentrasi Asam [HA] (M)</label>
                 <input type="number" class="adv-chem-input" id="buffer-ha" placeholder="0.1" step="0.01">
             </div>
             <div class="adv-chem-input-group">
                 <label>Konsentrasi Basa Konjugat [A⁻] (M)</label>
                 <input type="number" class="adv-chem-input" id="buffer-a" placeholder="0.1" step="0.01">
             </div>
         </div>
         
         <button class="adv-chem-btn" onclick="calculateBufferSolution()">Hitung</button>
         <div class="adv-chem-result" id="buffer-result">Hasil akan muncul di sini...</div>
     </div>
 </div>
`;
}

function updateBufferUI() {
    const mode = document.getElementById('buffer-mode').value;

 
    document.getElementById('buffer-ka-inputs').style.display = 'none';
    document.getElementById('buffer-ph-inputs').style.display = 'none';
    document.getElementById('buffer-conc-inputs').style.display = 'none';

   
    if (mode === 'ph') {
      
        document.getElementById('buffer-ka-inputs').style.display = 'block';
        document.getElementById('buffer-conc-inputs').style.display = 'block';
    } else if (mode === 'pka') {
      
        document.getElementById('buffer-ph-inputs').style.display = 'block';
        document.getElementById('buffer-conc-inputs').style.display = 'block';
    } else if (mode === 'ratio') {
       
        document.getElementById('buffer-ka-inputs').style.display = 'block';
        document.getElementById('buffer-ph-inputs').style.display = 'block';
    }
}

function calculateBufferSolution() {
    const mode = document.getElementById('buffer-mode').value;
    const resultBox = document.getElementById('buffer-result');

    if (mode === 'ph') {
        const Ka = parseFloat(document.getElementById('buffer-ka').value);
        const HA = parseFloat(document.getElementById('buffer-ha').value);
        const A = parseFloat(document.getElementById('buffer-a').value);
        if (isNaN(Ka) || isNaN(HA) || isNaN(A) || Ka <= 0 || HA <= 0 || A <= 0) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid!</span>';
            return;
        }
        const pKa = -Math.log10(Ka);
        const pH = pKa + Math.log10(A / HA);
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   Ka = ${Ka}`);
        steps.push(`   [HA] = ${HA} M`);
        steps.push(`   [A⁻] = ${A} M`);
        steps.push('<strong>2. Hitung pKa:</strong>');
        steps.push(`   pKa = -log(${Ka}) = ${pKa.toFixed(2)}`);
        steps.push('<strong>3. Rumus Henderson-Hasselbalch:</strong>');
        steps.push('   pH = pKa + log([A⁻]/[HA])');
        steps.push('<strong>4. Perhitungan:</strong>');
        steps.push(`   pH = ${pKa.toFixed(2)} + log(${A}/${HA})`);
        steps.push(`   pH = ${pKa.toFixed(2)} + ${Math.log10(A / HA).toFixed(3)}`);
        steps.push(`   pH = <span style="color:#00ff88;font-weight:bold;">${pH.toFixed(2)}</span>`);
        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">pH = ${pH.toFixed(2)}</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    }
    else if (mode === 'pka') {
      
        const pH = parseFloat(document.getElementById('buffer-ph').value);
        const HA = parseFloat(document.getElementById('buffer-ha').value);
        const A = parseFloat(document.getElementById('buffer-a').value);
        if (isNaN(pH) || isNaN(HA) || isNaN(A) || HA <= 0 || A <= 0) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid! Pastikan pH, [HA], dan [A⁻] terisi.</span>';
            return;
        }
        const pKa = pH - Math.log10(A / HA);
        const Ka = Math.pow(10, -pKa);
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   pH = ${pH}`);
        steps.push(`   [HA] = ${HA} M`);
        steps.push(`   [A⁻] = ${A} M`);
        steps.push('<strong>2. Rumus:</strong>');
        steps.push('   pKa = pH - log([A⁻]/[HA])');
        steps.push('<strong>3. Perhitungan:</strong>');
        steps.push(`   pKa = ${pH} - log(${A}/${HA})`);
        steps.push(`   pKa = ${pH} - ${Math.log10(A / HA).toFixed(3)}`);
        steps.push(`   pKa = <span style="color:#00ff88;font-weight:bold;">${pKa.toFixed(2)}</span>`);
        steps.push(`   Ka = 10^(-${pKa.toFixed(2)}) = ${Ka.toExponential(3)}`);
        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">pKa = ${pKa.toFixed(2)}</div>
            <div style="color:#00ff88;font-size:12px;">Ka = ${Ka.toExponential(3)}</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    }
    else { 

        const Ka = parseFloat(document.getElementById('buffer-ka').value);
        const pH = parseFloat(document.getElementById('buffer-ph').value);
        if (isNaN(Ka) || isNaN(pH) || Ka <= 0) {
            resultBox.innerHTML = '<span style="color:#ff4444;">Input tidak valid! Pastikan Ka dan pH terisi.</span>';
            return;
        }
        const pKa = -Math.log10(Ka);
        const ratio = Math.pow(10, pH - pKa);
        let steps = [];
        steps.push('<strong>1. Data Diketahui:</strong>');
        steps.push(`   Ka = ${Ka}`);
        steps.push(`   pH = ${pH}`);
        steps.push('<strong>2. Hitung pKa:</strong>');
        steps.push(`   pKa = -log(${Ka}) = ${pKa.toFixed(2)}`);
        steps.push('<strong>3. Rumus:</strong>');
        steps.push('   [A⁻]/[HA] = 10^(pH - pKa)');
        steps.push('<strong>4. Perhitungan:</strong>');
        steps.push(`   [A⁻]/[HA] = 10^(${pH} - ${pKa.toFixed(2)})`);
        steps.push(`   [A⁻]/[HA] = <span style="color:#00ff88;font-weight:bold;">${ratio.toFixed(3)}</span>`);
        resultBox.innerHTML = `
            <div style="color:#00ff88;font-weight:bold;font-size:18px;margin-bottom:10px;">[A⁻]/[HA] = ${ratio.toFixed(3)}</div>
            <div class="adv-chem-steps"><div class="step-title">Langkah:</div>${steps.map(s => `<div class="step-item">${s}</div>`).join('')}</div>
        `;
    }
}



// ==========================================
// GEOMETRY MODULE - MODAL + HORIZONTAL TABS
// ==========================================

let currentGeoModule = 'distance';
let currentGeoSub = null;

function showGeometryModal() {
    document.getElementById('geometry-modal').classList.remove('hidden');
}

function closeGeometryModal() {
    document.getElementById('geometry-modal').classList.add('hidden');
}

function renderGeometryCalculator() {
    const container = document.getElementById('dynamic-inputs');
    if (!container) return;
    const modules = [
        { id: 'distance', label: 'Distance' },
        { id: 'midpoint', label: 'Midpoint' },
        { id: 'others', label: 'Others' }
    ];
    container.innerHTML = `
        <div class="geo-dashboard">
            <div class="geo-header-banner">
                <div class="geo-header-icon">📐</div>
                <div class="geo-header-info">
                    <div class="geo-header-title">GEOMETRY</div>
                    <div class="geo-header-sub">Distance • Midpoint • Section • Slope • Point to Line</div>
                </div>
                <div class="geo-header-chip">d = √(Σ(x₂−x₁)²)</div>
            </div>
            <div class="geo-tabs">
                ${modules.map(m => `
                    <button type="button"
                            class="geo-tab-btn ${m.id === currentGeoModule ? 'active' : ''}"
                            data-geo="${m.id}">
                        ${m.label}
                    </button>
                `).join('')}
            </div>
            <div class="geo-card">
                <div class="geo-content-area" id="geo-content">
                    ${getGeoContentHTML()}
                </div>
            </div>
        </div>
    `;
    // ✅ FIX gaya lama: bind tab pakai addEventListener, anti bug "tidak bisa dipencet"
    container.querySelectorAll('.geo-tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchGeoModule(btn.dataset.geo);
        });
    });
    if (currentGeoModule === 'distance') {
        setTimeout(() => updateDistanceInputs(), 50);
    } else if (currentGeoModule === 'midpoint') {
        setTimeout(() => {
            window.currentMidDim = window.currentMidDim || '2';
            updateMidpointInputs();
        }, 50);
    }
}


function updateDistanceInputs() {
    const dim = document.getElementById('geo-dist-dim').value;
    const container = document.getElementById('geo-dist-dynamic-inputs');
    if (!container) return;
    let html = '';
    if (dim === 'N') {
        html += `<div class="geo-input-group"><label>Jumlah Dimensi (N)</label><input type="number" id="geo-dist-n" value="4" min="2" max="10" class="geo-input" onchange="updateDistanceInputs()"></div>`;
        const n = parseInt(document.getElementById('geo-dist-n')?.value || 4);
        for (let i = 1; i <= n; i++) {
            html += `
                <div class="geo-input-row">
                    <div class="geo-input-group"><label>Titik 1 - x${i}</label><input type="number" id="geo-p-n1-${i}" class="geo-input" placeholder="0"></div>
                    <div class="geo-input-group"><label>Titik 2 - x${i}</label><input type="number" id="geo-p-n2-${i}" class="geo-input" placeholder="0"></div>
                </div>`;
        }
    } else {
        const labels = dim === '1' ? ['X'] : dim === '2' ? ['X', 'Y'] : ['X', 'Y', 'Z'];
        labels.forEach(lbl => {
            html += `
                <div class="geo-input-row">
                    <div class="geo-input-group"><label>Titik 1 - ${lbl}</label><input type="number" id="geo-p-${lbl.toLowerCase()}1" class="geo-input" placeholder="0"></div>
                    <div class="geo-input-group"><label>Titik 2 - ${lbl}</label><input type="number" id="geo-p-${lbl.toLowerCase()}2" class="geo-input" placeholder="0"></div>
                </div>`;
        });
    }
    container.innerHTML = html;
}

// ==========================================
// MIDPOINT: Switch Dimension & Dynamic Inputs
// ==========================================
function switchMidDim(dim) {
 
    document.querySelectorAll('.geo-mid-dim-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.dim === dim);
    });
  
    window.currentMidDim = dim;
 
    updateMidpointInputs();
}

function updateMidpointInputs() {
    const dim = window.currentMidDim || '2';
    const container = document.getElementById('geo-mid-dynamic-inputs');
    if (!container) return;

    let html = '';

    if (dim === 'N') {
     
        const currentN = parseInt(document.getElementById('geo-mid-n')?.value || 4);
        html += `
            <div class="geo-mid-n-selector">
                <label class="geo-mid-n-label">Jumlah Dimensi (N)</label>
                <input type="number" id="geo-mid-n" value="${currentN}" min="2" max="10" class="geo-mid-n-input" onchange="updateMidpointInputs()">
            </div>
            <div class="geo-mid-coords-grid">
        `;
        for (let i = 1; i <= currentN; i++) {
            html += `
                <div class="geo-mid-coord-pair">
                    <div class="geo-mid-coord-header">Dimensi x${i}</div>
                    <div class="geo-mid-coord-inputs">
                        <div class="geo-mid-input-cell">
                            <label>P1 - x${i}</label>
                            <input type="number" id="geo-mid-p1-${i}" class="geo-mid-input" placeholder="0" step="any">
                        </div>
                        <div class="geo-mid-input-cell">
                            <label>P2 - x${i}</label>
                            <input type="number" id="geo-mid-p2-${i}" class="geo-mid-input" placeholder="0" step="any">
                        </div>
                    </div>
                </div>
            `;
        }
        html += `</div>`;
    } else {
      
        const labels = dim === '1' ? ['X'] : dim === '2' ? ['X', 'Y'] : ['X', 'Y', 'Z'];
        const icons = dim === '1' ? ['📏'] : dim === '2' ? ['📐', '📐'] : ['🧊', '🧊', '🧊'];

        html += `<div class="geo-mid-coords-grid">`;
        labels.forEach((lbl, idx) => {
            html += `
                <div class="geo-mid-coord-pair">
                    <div class="geo-mid-coord-header">${icons[idx]} Sumbu ${lbl}</div>
                    <div class="geo-mid-coord-inputs">
                        <div class="geo-mid-input-cell">
                            <label>P1 - ${lbl}1</label>
                            <input type="number" id="geo-mid-${lbl.toLowerCase()}1" class="geo-mid-input" placeholder="0" step="any">
                        </div>
                        <div class="geo-mid-input-cell">
                            <label>P2 - ${lbl}2</label>
                            <input type="number" id="geo-mid-${lbl.toLowerCase()}2" class="geo-mid-input" placeholder="0" step="any">
                        </div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }

    container.innerHTML = html;
}


function calcGeoDistance() {
    const dim = document.getElementById('geo-dist-dim').value;
    let p1 = [], p2 = [];

    if (dim === 'N') {
        const n = parseInt(document.getElementById('geo-dist-n')?.value || 4);
        for (let i = 1; i <= n; i++) {
            p1.push(parseFloat(document.getElementById(`geo-p-n1-${i}`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-p-n2-${i}`)?.value) || 0);
        }
    } else {
        const labels = dim === '1' ? ['x'] : dim === '2' ? ['x', 'y'] : ['x', 'y', 'z'];
        labels.forEach(lbl => {
            p1.push(parseFloat(document.getElementById(`geo-p-${lbl}1`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-p-${lbl}2`)?.value) || 0);
        });
    }

    let sum = 0;
    for (let i = 0; i < p1.length; i++) {
        sum += Math.pow(p2[i] - p1[i], 2);
    }
    const distance = Math.sqrt(sum);

    const p1Str = `(${p1.join(', ')})`;
    const p2Str = `(${p2.join(', ')})`;

    document.getElementById('geo-dist-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:24px;font-weight:800;color:#000;margin-bottom:12px;">Jarak = ${distance.toFixed(4)} satuan</div>
        <div style="border-top:2px solid #000;padding-top:12px;margin-top:12px;">
            <strong>P1:</strong> ${p1Str}<br>
            <strong>P2:</strong> ${p2Str}<br>
            <strong>Rumus:</strong> √(Σ(x₂-x₁)²)<br>
            <strong>Hasil:</strong> √(${sum.toFixed(4)}) = ${distance.toFixed(4)}
        </div>
    `;

    if (dim === '2' || dim === '3') {
        updateGeo3DPoints(p1[0], p1[1] || 0, p1[2] || 0, p2[0], p2[1] || 0, p2[2] || 0);
    }
}

function switchGeoModule(module) {
    currentGeoModule = module;
    currentGeoSub = null;
    renderGeometryCalculator();
}

function getGeoContentHTML() {
    if (currentGeoModule === 'distance') {
        return `
            <div class="geo-card-header">
                <div class="geo-card-icon">📏</div>
                <div class="geo-card-info">
                    <div class="geo-card-title">Distance</div>
                    <div class="geo-card-formula">d = √(Σ(x₂−x₁)²)</div>
                </div>
            </div>
            <div class="geo-input-group">
                <label>Pilih Dimensi</label>
                <select id="geo-dist-dim" class="geo-input" onchange="updateDistanceInputs()">
                    <option value="1">1D (Garis Bilangan)</option>
                    <option value="2" selected>2D (Bidang Kartesius)</option>
                    <option value="3">3D (Ruang)</option>
                    <option value="N">N-D (Vektor Umum / Maksimal 10)</option>
                </select>
            </div>
            <div id="geo-dist-dynamic-inputs"></div>
            <button class="geo-calculate-btn" onclick="calcGeoDistance()">HITUNG JARAK</button>
            <div class="geo-result-box" id="geo-dist-result">
                <div class="geo-result-title">HASIL PERHITUNGAN</div>
                <div>Hasil akan muncul di sini...</div>
            </div>
        `;
    } else if (currentGeoModule === 'midpoint') {
        const midDim = window.currentMidDim || '2';
        return `
            <div class="geo-card-header">
                <div class="geo-card-icon">🎯</div>
                <div class="geo-card-info">
                    <div class="geo-card-title">Midpoint</div>
                    <div class="geo-card-formula">M = ((x₁+x₂)/2, (y₁+y₂)/2, …)</div>
                </div>
            </div>
            <div class="geo-mid-dim-selector">
                <label class="geo-mid-dim-label">Pilih Dimensi</label>
                <div class="geo-mid-dim-buttons">
                    <button class="geo-mid-dim-btn ${midDim === '1' ? 'active' : ''}" onclick="switchMidDim('1')" data-dim="1">
                        <span class="dim-icon">📏</span><span class="dim-text">1D</span>
                    </button>
                    <button class="geo-mid-dim-btn ${midDim === '2' ? 'active' : ''}" onclick="switchMidDim('2')" data-dim="2">
                        <span class="dim-icon">📐</span><span class="dim-text">2D</span>
                    </button>
                    <button class="geo-mid-dim-btn ${midDim === '3' ? 'active' : ''}" onclick="switchMidDim('3')" data-dim="3">
                        <span class="dim-icon">🧊</span><span class="dim-text">3D</span>
                    </button>
                    <button class="geo-mid-dim-btn ${midDim === 'N' ? 'active' : ''}" onclick="switchMidDim('N')" data-dim="N">
                        <span class="dim-icon">🔢</span><span class="dim-text">N-D</span>
                    </button>
                </div>
            </div>
            <div id="geo-mid-dynamic-inputs" class="geo-mid-inputs-container"></div>
            <button class="geo-calculate-btn geo-mid-calc-btn" onclick="calcGeoMidpoint()">
                <span class="btn-icon">✨</span>
                HITUNG TITIK TENGAH
            </button>
            <div class="geo-result-box geo-mid-result-enhanced" id="geo-mid-result">
                <div class="geo-result-title">HASIL PERHITUNGAN</div>
                <div class="geo-result-placeholder">
                    <div class="placeholder-icon">🎯</div>
                    <div>Hasil akan muncul di sini...</div>
                </div>
            </div>
        `;
    }
    else if (currentGeoModule === 'others') {
        return `
            <div class="geo-card-header">
                <div class="geo-card-icon">🧭</div>
                <div class="geo-card-info">
                    <div class="geo-card-title">Others</div>
                    <div class="geo-card-formula">section • slope • point-to-line</div>
                </div>
            </div>
            <div class="geo-others-menu">
                <div class="geo-other-option" onclick="showGeoSub('section')">
                    <h4>📐 Section Formula</h4>
                    <p>Pembagian ruas garis dengan rasio</p>
                </div>
                <div class="geo-other-option" onclick="showGeoSub('slope')">
                    <h4>📈 Slope</h4>
                    <p>Gradien/kemiringan garis</p>
                </div>
                <div class="geo-other-option" onclick="showGeoSub('pointline')">
                    <h4>📍 Point to Line</h4>
                    <p>Jarak titik ke garis</p>
                </div>
            </div>
            <div id="geo-sub-content"></div>
        `;
    }
    return '';
}

function showGeoSub(sub) {
    currentGeoSub = sub;
    const subContent = document.getElementById('geo-sub-content');

    if (sub === 'section') {
        subContent.innerHTML = `
             <h3 style="margin-bottom:20px;color:#000;">Section Formula</h3>
             <div class="geo-input-wrapper">
                 <div class="geo-input-group">
                     <label style="color:#000;">Rasio m</label>
                     <input type="number" id="geo-sec-m" placeholder="m" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Rasio n</label>
                     <input type="number" id="geo-sec-n" placeholder="n" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 1 - X1</label>
                     <input type="number" id="geo-sec-x1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 1 - Y1</label>
                     <input type="number" id="geo-sec-y1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 2 - X2</label>
                     <input type="number" id="geo-sec-x2" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 2 - Y2</label>
                     <input type="number" id="geo-sec-y2" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
             </div>
             <button class="geo-calculate-btn" onclick="calcGeoSection()">HITUNG</button>
             <div class="geo-result-box" id="geo-sec-result">
                 <div class="geo-result-title">HASIL</div>
                 <div>Hasil akan muncul di sini...</div>
             </div>
         `;
    } else if (sub === 'slope') {
        subContent.innerHTML = `
             <h3 style="margin-bottom:20px;color:#000;">Slope (Gradien)</h3>
             <div class="geo-input-wrapper">
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 1 - X1</label>
                     <input type="number" id="geo-slp-x1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 1 - Y1</label>
                     <input type="number" id="geo-slp-y1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 2 - X2</label>
                     <input type="number" id="geo-slp-x2" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik 2 - Y2</label>
                     <input type="number" id="geo-slp-y2" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
             </div>
             <button class="geo-calculate-btn" onclick="calcGeoSlope()">HITUNG GRADIEN</button>
             <div class="geo-result-box" id="geo-slp-result">
                 <div class="geo-result-title">HASIL</div>
                 <div>Hasil akan muncul di sini...</div>
             </div>
         `;
    } else if (sub === 'pointline') {
        subContent.innerHTML = `
             <h3 style="margin-bottom:20px;color:#000;">Jarak Titik ke Garis</h3>
             <div style="margin-bottom:20px;padding:16px;background:#f5f5f5;border:2px solid #000;border-radius:8px;">
                 <strong style="color:#000;">Persamaan Garis: ax + by + c = 0</strong>
             </div>
             <div class="geo-input-wrapper">
                 <div class="geo-input-group">
                     <label style="color:#000;">Koefisien a</label>
                     <input type="number" id="geo-ptl-a" placeholder="a" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Koefisien b</label>
                     <input type="number" id="geo-ptl-b" placeholder="b" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Koefisien c</label>
                     <input type="number" id="geo-ptl-c" placeholder="c" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik - X1</label>
                     <input type="number" id="geo-ptl-x1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
                 <div class="geo-input-group">
                     <label style="color:#000;">Titik - Y1</label>
                     <input type="number" id="geo-ptl-y1" placeholder="0" step="any" style="color: #000 !important; background-color: #fff !important;">
                 </div>
             </div>
             <button class="geo-calculate-btn" onclick="calcGeoPointLine()">HITUNG JARAK</button>
             <div class="geo-result-box" id="geo-ptl-result">
                 <div class="geo-result-title">HASIL</div>
                 <div>Hasil akan muncul di sini...</div>
             </div>
         `;
    }
}

function calcGeoDistance() {
    const dim = document.getElementById('geo-dist-dim').value;
    let p1 = [], p2 = [];

    if (dim === 'N') {
        const n = parseInt(document.getElementById('geo-dist-n')?.value || 4);
        for (let i = 1; i <= n; i++) {
            p1.push(parseFloat(document.getElementById(`geo-p-n1-${i}`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-p-n2-${i}`)?.value) || 0);
        }
    } else {
        const labels = dim === '1' ? ['x'] : dim === '2' ? ['x', 'y'] : ['x', 'y', 'z'];
        labels.forEach(lbl => {
            p1.push(parseFloat(document.getElementById(`geo-p-${lbl}1`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-p-${lbl}2`)?.value) || 0);
        });
    }

    let sum = 0;
    let calcSteps = [];
    for (let i = 0; i < p1.length; i++) {
        const diff = p2[i] - p1[i];
        const squared = Math.pow(diff, 2);
        sum += squared;
        calcSteps.push(`(${p2[i]} - ${p1[i]})² = ${diff}² = ${squared.toFixed(4)}`);
    }
    const distance = Math.sqrt(sum);

    const p1Str = `(${p1.join(', ')})`;
    const p2Str = `(${p2.join(', ')})`;

    document.getElementById('geo-dist-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:28px;font-weight:800;color:#000;margin:16px 0;text-align:center;">
            Jarak = ${distance.toFixed(4)} satuan
        </div>
        <div style="border-top:2px solid #000;padding-top:16px;margin-top:16px;">
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">📐 Titik Koordinat</div>
                <div style="font-family:monospace;font-size:13px;line-height:1.8;background:#f5f5f5;padding:12px;border-radius:6px;">
                    <div><strong>P1:</strong> ${p1Str}</div>
                    <div><strong>P2:</strong> ${p2Str}</div>
                </div>
            </div>
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">📝 Rumus</div>
                <div style="font-family:monospace;font-size:14px;background:#fff3cd;padding:12px;border-radius:6px;border-left:4px solid #ffc107;">
                    d = √(Σ(x₂-x₁)²)
                </div>
            </div>
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">🔢 Perhitungan</div>
                <div style="font-family:monospace;font-size:12px;line-height:2;background:#f5f5f5;padding:12px;border-radius:6px;">
                    ${calcSteps.map((step, i) => `<div>Step ${i + 1}: ${step}</div>`).join('')}
                    <div style="margin-top:8px;padding-top:8px;border-top:1px solid #ddd;">
                        <strong>Σ = ${sum.toFixed(4)}</strong>
                    </div>
                    <div style="margin-top:4px;">
                        <strong>d = √(${sum.toFixed(4)}) = ${distance.toFixed(4)}</strong>
                    </div>
                </div>
            </div>
            <div style="background:#d4edda;border:2px solid #28a745;border-radius:6px;padding:12px;text-align:center;">
                <div style="font-size:11px;color:#155724;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">✓ Hasil Akhir</div>
                <div style="font-size:18px;font-weight:800;color:#155724;">
                    Jarak = ${distance.toFixed(4)} satuan
                </div>
            </div>
        </div>
    `;

    if (dim === '2' || dim === '3') {
        updateGeo3DPoints(p1[0], p1[1] || 0, p1[2] || 0, p2[0], p2[1] || 0, p2[2] || 0);
    }
}

function calcGeoMidpoint() {
    const dim = window.currentMidDim || '2';
    let p1 = [], p2 = [];
    let labels = [];

    if (dim === 'N') {
        const n = parseInt(document.getElementById('geo-mid-n')?.value || 4);
        for (let i = 1; i <= n; i++) {
            p1.push(parseFloat(document.getElementById(`geo-mid-p1-${i}`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-mid-p2-${i}`)?.value) || 0);
            labels.push(`x${i}`);
        }
    } else {
        const lblArr = dim === '1' ? ['X'] : dim === '2' ? ['X', 'Y'] : ['X', 'Y', 'Z'];
        lblArr.forEach(lbl => {
            p1.push(parseFloat(document.getElementById(`geo-mid-${lbl.toLowerCase()}1`)?.value) || 0);
            p2.push(parseFloat(document.getElementById(`geo-mid-${lbl.toLowerCase()}2`)?.value) || 0);
            labels.push(lbl);
        });
    }

   
    let midpoints = [];
    let calcSteps = [];
    for (let i = 0; i < p1.length; i++) {
        const sum = p1[i] + p2[i];
        const mid = sum / 2;
        midpoints.push(mid);
        calcSteps.push({
            label: labels[i],
            p1: p1[i],
            p2: p2[i],
            sum: sum,
            mid: mid
        });
    }

    const midStr = `(${midpoints.map(m => m.toFixed(4)).join(', ')})`;
    const p1Str = `(${p1.join(', ')})`;
    const p2Str = `(${p2.join(', ')})`;

    document.getElementById('geo-mid-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:28px;font-weight:800;color:#000;margin:16px 0;text-align:center;">
            Titik Tengah = ${midStr}
        </div>
        <div style="border-top:2px solid #000;padding-top:16px;margin-top:16px;">
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">📐 Titik Koordinat</div>
                <div style="font-family:monospace;font-size:13px;line-height:1.8;background:#f5f5f5;padding:12px;border-radius:6px;">
                    <div><strong>P1:</strong> ${p1Str}</div>
                    <div><strong>P2:</strong> ${p2Str}</div>
                </div>
            </div>
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">📝 Rumus</div>
                <div style="font-family:monospace;font-size:14px;background:#fff3cd;padding:12px;border-radius:6px;border-left:4px solid #ffc107;">
                    M = ((x₁+x₂)/2, (y₁+y₂)/2, ...)
                </div>
            </div>
            <div style="margin-bottom:16px;">
                <div style="font-weight:700;font-size:13px;color:#000;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">🔢 Perhitungan</div>
                <div style="font-family:monospace;font-size:12px;line-height:2;background:#f5f5f5;padding:12px;border-radius:6px;">
                    ${calcSteps.map((step, i) => `
                        <div style="margin-bottom:12px;padding-bottom:12px;${i < calcSteps.length - 1 ? 'border-bottom:1px solid #ddd;' : ''}">
                            <div style="font-weight:700;color:#000;margin-bottom:4px;">Koordinat ${step.label}:</div>
                            <div>M${step.label} = (${step.p1} + ${step.p2}) / 2</div>
                            <div>M${step.label} = ${step.sum} / 2</div>
                            <div style="margin-left:20px;"><strong>M${step.label} = ${step.mid.toFixed(4)}</strong></div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div style="background:#d4edda;border:2px solid #28a745;border-radius:6px;padding:12px;text-align:center;">
                <div style="font-size:11px;color:#155724;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">✓ Hasil Akhir</div>
                <div style="font-size:18px;font-weight:800;color:#155724;">
                    Titik Tengah = ${midStr}
                </div>
            </div>
        </div>
    `;

   
    if (dim === '2' || dim === '3') {
        updateGeo3DPoints(p1[0], p1[1] || 0, p1[2] || 0, p2[0], p2[1] || 0, p2[2] || 0);
    }
}

function calcGeoSection() {
    const m = parseFloat(document.getElementById('geo-sec-m').value) || 0;
    const n = parseFloat(document.getElementById('geo-sec-n').value) || 0;
    const x1 = parseFloat(document.getElementById('geo-sec-x1').value) || 0;
    const y1 = parseFloat(document.getElementById('geo-sec-y1').value) || 0;
    const x2 = parseFloat(document.getElementById('geo-sec-x2').value) || 0;
    const y2 = parseFloat(document.getElementById('geo-sec-y2').value) || 0;

    const px = (m * x2 + n * x1) / (m + n);
    const py = (m * y2 + n * y1) / (m + n);

    document.getElementById('geo-sec-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:24px;font-weight:800;color:#000;margin-bottom:12px;">Titik Pembagi = (${px.toFixed(4)}, ${py.toFixed(4)})</div>
        <div style="border-top:2px solid #000;padding-top:12px;margin-top:12px;">
            <strong>Rumus:</strong> Px = (mx₂+nx₁)/(m+n), Py = (my₂+ny₁)/(m+n)<br>
            <strong>Rasio:</strong> ${m}:${n}<br>
            <strong>Perhitungan:</strong><br>
            Px = (${m}×${x2}+${n}×${x1})/(${m}+${n}) = ${px.toFixed(4)}<br>
            Py = (${m}×${y2}+${n}×${y1})/(${m}+${n}) = ${py.toFixed(4)}
        </div>
    `;
}

function calcGeoSlope() {
    const x1 = parseFloat(document.getElementById('geo-slp-x1').value) || 0;
    const y1 = parseFloat(document.getElementById('geo-slp-y1').value) || 0;
    const x2 = parseFloat(document.getElementById('geo-slp-x2').value) || 0;
    const y2 = parseFloat(document.getElementById('geo-slp-y2').value) || 0;

    if (x2 === x1) {
        document.getElementById('geo-slp-result').innerHTML = `
            <div class="geo-result-title">HASIL PERHITUNGAN</div>
            <div style="font-size:20px;font-weight:800;color:#ff0000;">Gradien tidak terdefinisi (garis vertikal)</div>
        `;
        return;
    }

    const slope = (y2 - y1) / (x2 - x1);

    document.getElementById('geo-slp-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:24px;font-weight:800;color:#000;margin-bottom:12px;">Gradien (m) = ${slope.toFixed(4)}</div>
        <div style="border-top:2px solid #000;padding-top:12px;margin-top:12px;">
            <strong>Rumus:</strong> m = (y₂-y₁)/(x₂-x₁)<br>
            <strong>Perhitungan:</strong> (${y2}-${y1})/(${x2}-${x1}) = ${slope.toFixed(4)}
        </div>
    `;
}

function calcGeoPointLine() {
    const a = parseFloat(document.getElementById('geo-ptl-a').value) || 0;
    const b = parseFloat(document.getElementById('geo-ptl-b').value) || 0;
    const c = parseFloat(document.getElementById('geo-ptl-c').value) || 0;
    const x1 = parseFloat(document.getElementById('geo-ptl-x1').value) || 0;
    const y1 = parseFloat(document.getElementById('geo-ptl-y1').value) || 0;

    const numerator = Math.abs(a * x1 + b * y1 + c);
    const denominator = Math.sqrt(a * a + b * b);

    if (denominator === 0) {
        document.getElementById('geo-ptl-result').innerHTML = `
            <div class="geo-result-title">HASIL PERHITUNGAN</div>
            <div style="font-size:20px;font-weight:800;color:#ff0000;">Error: a dan b tidak boleh 0 bersamaan</div>
        `;
        return;
    }

    const distance = numerator / denominator;

    document.getElementById('geo-ptl-result').innerHTML = `
        <div class="geo-result-title">HASIL PERHITUNGAN</div>
        <div style="font-size:24px;font-weight:800;color:#000;margin-bottom:12px;">Jarak = ${distance.toFixed(4)} satuan</div>
        <div style="border-top:2px solid #000;padding-top:12px;margin-top:12px;">
            <strong>Rumus:</strong> d = |ax₁+by₁+c| / √(a²+b²)<br>
            <strong>Perhitungan:</strong><br>
            d = |${a}×${x1}+${b}×${y1}+${c}| / √(${a}²+${b}²)<br>
            d = ${numerator.toFixed(4)} / ${denominator.toFixed(4)} = ${distance.toFixed(4)}
        </div>
    `;
}
function selectGeometryModule(module) {
    currentGeoModule = module;
    closeGeometryModal();

  
    document.getElementById('main-menu').classList.add('hidden');
    const contentArea = document.getElementById('content-area');
    contentArea.classList.remove('hidden');
    contentArea.classList.remove('animate-slide-in');
    void contentArea.offsetWidth;
    contentArea.classList.add('animate-slide-in');

    document.getElementById('section-title').innerText = 'GEOMETRY - ' + module.toUpperCase();
    document.getElementById('middle-panel').classList.add('hidden');

    // Render kalkulator di panel kiri
    renderGeometryCalculator();

   
    const resultPanel = document.querySelector('.result-panel');
    if (resultPanel) {
        
        resultPanel.innerHTML = '';
        resultPanel.style.background = '#000000';
        resultPanel.style.padding = '0';
        resultPanel.style.position = 'relative';
        resultPanel.style.overflow = 'hidden';

      
        const viewport = document.createElement('div');
        viewport.id = 'geo-3d-viewport';
        viewport.style.cssText = 'width:100%;height:100%;position:absolute;top:0;left:0;';
        resultPanel.appendChild(viewport);

      
        const hint = document.createElement('div');
        hint.style.cssText = 'position:absolute;bottom:15px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.7);color:#00ff88;padding:6px 12px;border-radius:20px;font-size:11px;font-family:monospace;pointer-events:none;z-index:20;border:1px solid #00ff88;';
        hint.innerHTML = '🖱️ Kiri: Putar | Scroll: Zoom | Kanan: Geser';
        resultPanel.appendChild(hint);

       
        setTimeout(() => initGeo3DVisualizer(), 100);
    }
}

function initGeo3D() {
    const container = document.getElementById('geo-3d-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

  
    const grid = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
    scene.add(grid);

  
    const axes = new THREE.AxesHelper(3);
    scene.add(axes);

   
    const geometry = new THREE.SphereGeometry(0.2, 32, 32);
    const material1 = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const material2 = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const sphere1 = new THREE.Mesh(geometry, material1);
    const sphere2 = new THREE.Mesh(geometry, material2);
    sphere1.position.set(-1, 0, 0);
    sphere2.position.set(1, 0, 0);
    scene.add(sphere1);
    scene.add(sphere2);

   
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(1, 0, 0)
    ]);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff });
    const line = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(line);

   
    function animate() {
        requestAnimationFrame(animate);
        scene.rotation.y += 0.005;
        renderer.render(scene, camera);
    }
    animate();
}

// ==========================================
// GEOMETRY 3D INTERACTIVE VISUALIZER
// ==========================================
let geo3D = { scene: null, camera: null, renderer: null, controls: null, points: [], line: null, animId: null };

function initGeo3DVisualizer() {
    const container = document.getElementById('geo-3d-viewport');
    if (!container) return;

   
    if (geo3D.renderer) {
        geo3D.renderer.dispose();
        cancelAnimationFrame(geo3D.animId);
        container.innerHTML = '';
    }

    const w = container.clientWidth;
    const h = container.clientHeight;

    geo3D.scene = new THREE.Scene();
    geo3D.scene.background = new THREE.Color(0x000000);


    geo3D.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    geo3D.camera.position.set(5, 5, 5);
    geo3D.camera.lookAt(0, 0, 0);

   
    geo3D.renderer = new THREE.WebGLRenderer({ antialias: true });
    geo3D.renderer.setSize(w, h);
    container.appendChild(geo3D.renderer.domElement);

   
    geo3D.controls = new THREE.OrbitControls(geo3D.camera, geo3D.renderer.domElement);
    geo3D.controls.enableDamping = true;
    geo3D.controls.dampingFactor = 0.05;

  
    const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
    geo3D.scene.add(gridHelper);

   
    const axesHelper = new THREE.AxesHelper(3);
    geo3D.scene.add(axesHelper);

  
    const sphereGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const matP1 = new THREE.MeshBasicMaterial({ color: 0xff3333 });
    const matP2 = new THREE.MeshBasicMaterial({ color: 0x00ff88 });

    geo3D.points[0] = new THREE.Mesh(sphereGeo, matP1);
    geo3D.points[1] = new THREE.Mesh(sphereGeo, matP2);
    geo3D.scene.add(geo3D.points[0]);
    geo3D.scene.add(geo3D.points[1]);

  
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 1, 1)
    ]);
    geo3D.line = new THREE.Line(lineGeo, lineMat);
    geo3D.scene.add(geo3D.line);

   
    function animate() {
        geo3D.animId = requestAnimationFrame(animate);
        geo3D.controls.update();
        geo3D.renderer.render(geo3D.scene, geo3D.camera);
    }
    animate();
}

function updateGeo3DPoints(x1, y1, z1, x2, y2, z2) {
    if (!geo3D.points[0]) return;

   
    geo3D.points[0].position.set(x1, y1, z1 || 0);
    geo3D.points[1].position.set(x2, y2, z2 || 0);

   
    const points = [
        new THREE.Vector3(x1, y1, z1 || 0),
        new THREE.Vector3(x2, y2, z2 || 0)
    ];
    geo3D.line.geometry.setFromPoints(points);
}


// ==========================================
// CURRENCY MATTERS - HYBRID DATA STRATEGY
// ==========================================
// API 1: ExchangeRate-API (untuk current rates - real-time)
const CURRENCY_API_KEY = 'd760a8799e3b5d8f3cf9cbbc';
const CURRENCY_API_BASE = 'https://v6.exchangerate-api.com/v6';

// API 2: Frankfurter API 
const FRANKFURTER_API = 'https://api.frankfurter.app';

let currencyRates = {};
let currentChartPeriod = '1M';
let recentConversions = JSON.parse(localStorage.getItem('currency_recent') || '[]');
let showMA = true;
let showRSI = false;
let currentChartType = 'line'; // 'line', 'area', 'candlestick'

const CURRENCY_FLAGS = {
    'USD': '🇺🇸', 'EUR': '🇪🇺', 'GBP': '🇬🇧', 'JPY': '🇯🇵',
    'SGD': '🇸🇬', 'IDR': '🇮🇩', 'AUD': '🇦🇺', 'CAD': '🇨🇦',
    'CHF': '🇨🇭', 'CNY': '🇨🇳', 'HKD': '🇭🇰', 'NZD': '🇳🇿',
    'THB': '🇹🇭', 'MYR': '🇲🇾', 'KRW': '🇰🇷', 'INR': '🇮🇳'
};

const MAIN_PAIRS = [
    { from: 'USD', to: 'IDR', name: 'USD/IDR' },
    { from: 'EUR', to: 'IDR', name: 'EUR/IDR' },
    { from: 'GBP', to: 'IDR', name: 'GBP/IDR' },
    { from: 'JPY', to: 'IDR', name: 'JPY/IDR' },
    { from: 'SGD', to: 'IDR', name: 'SGD/IDR' },
    { from: 'USD', to: 'EUR', name: 'USD/EUR' },
    { from: 'USD', to: 'GBP', name: 'USD/GBP' },
    { from: 'EUR', to: 'GBP', name: 'EUR/GBP' }
];

const MOCK_RATES = {
    'USD': 1, 'EUR': 0.92, 'GBP': 0.79, 'JPY': 150.5,
    'SGD': 1.34, 'IDR': 15800, 'AUD': 1.52, 'CAD': 1.36,
    'CHF': 0.88, 'CNY': 7.19, 'HKD': 7.82, 'NZD': 1.63
};


// ==========================================
// FETCH CURRENT RATES (ExchangeRate-API - REAL TIME)
// ==========================================
async function fetchCurrencyRates(baseCurrency = 'USD') {
    try {
        const response = await fetch(`${CURRENCY_API_BASE}/${CURRENCY_API_KEY}/latest/${baseCurrency}`);
        if (!response.ok) throw new Error('API request failed');
        const data = await response.json();

        if (data.result === 'success') {
            currencyRates = data.conversion_rates;
            updateUpdatedTime(data.time_last_update_utc);
            return true;
        } else {
            throw new Error(data.error_type || 'Unknown API error');
        }
    } catch (error) {
        console.warn('ExchangeRate-API failed, trying Frankfurter fallback:', error);
      
        try {
            const response = await fetch(`${FRANKFURTER_API}/latest?from=${baseCurrency}`);
            if (response.ok) {
                const data = await response.json();
                if (data.rates) {
                    currencyRates = { [baseCurrency]: 1, ...data.rates };
                    updateUpdatedTime(data.date);
                    return true;
                }
            }
        } catch (e) {
            console.warn('Frankfurter fallback also failed:', e);
        }
        // Final fallback: mock data
        currencyRates = { ...MOCK_RATES };
        const el = document.getElementById('currency-updated-time');
        if (el) el.textContent = 'Updated: Mock Data (API Unavailable)';
        return true;
    }
}

function updateUpdatedTime(dateStr) {
    const el = document.getElementById('currency-updated-time');
    if (!el) return;
    try {
        const date = new Date(dateStr);
        const formatted = date.toLocaleDateString('id-ID', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
        el.textContent = `Updated: ${formatted} (Real-time)`;
    } catch (e) {
        el.textContent = `Updated: ${dateStr}`;
    }
}

// ==========================================
// CONVERTER
// ==========================================
function convertCurrency() {
    const fromEl = document.getElementById('currency-from');
    const toEl = document.getElementById('currency-to');
    const amountEl = document.getElementById('currency-amount');
    if (!fromEl || !toEl || !amountEl) return;

    const from = fromEl.value;
    const to = toEl.value;
    const amount = parseFloat(amountEl.value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById('currency-result-value').textContent = 'Invalid';
        return;
    }

    const rateFrom = currencyRates[from] || 1;
    const rateTo = currencyRates[to] || 1;
    const amountInBase = amount / rateFrom;
    const result = amountInBase * rateTo;

    document.getElementById('currency-result-value').textContent = formatCurrency(result, to);
    document.getElementById('currency-result-flag').textContent = CURRENCY_FLAGS[to] || '💱';
    saveRecentConversion(from, to, amount, result);
}

function formatCurrency(amount, currency) {
    if (['IDR', 'JPY', 'KRW', 'VND'].includes(currency)) {
        return Math.round(amount).toLocaleString('id-ID');
    }
    return amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function swapCurrencies() {
    const fromSelect = document.getElementById('currency-from');
    const toSelect = document.getElementById('currency-to');
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    convertCurrency();
}

function saveRecentConversion(from, to, amount, result) {
    const conversion = {
        from, to, amount, result,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    recentConversions.unshift(conversion);
    if (recentConversions.length > 10) recentConversions.pop();
    localStorage.setItem('currency_recent', JSON.stringify(recentConversions));
    renderRecentConversions();
}

function renderRecentConversions() {
    const list = document.getElementById('currency-recent-list');
    if (!list) return;
    if (recentConversions.length === 0) {
        list.innerHTML = '<div class="currency-recent-empty">No recent conversions yet</div>';
        return;
    }
    list.innerHTML = recentConversions.map(conv => `
        <div class="currency-recent-item">
            <div class="currency-recent-pair">${conv.from} → ${conv.to}</div>
            <div class="currency-recent-value">${formatCurrency(conv.result, conv.to)} ${conv.to}</div>
        </div>
    `).join('');
}

// ==========================================
// REAL CHANGE % (dari Frankfurter historical)
// ==========================================
async function renderCurrencyPairsTable() {
    const tbody = document.getElementById('currency-pairs-tbody');
    if (!tbody) return;

    // Fetch data kemarin dari Frankfurter untuk hitung change % REAL
    let yesterdayRates = {};
    try {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = yesterday.toISOString().split('T')[0];
        const response = await fetch(`${FRANKFURTER_API}/${yStr}?from=USD`);
        if (response.ok) {
            const data = await response.json();
            yesterdayRates = data.rates || {};
        }
    } catch (error) {
        console.warn('Failed to fetch yesterday rates');
    }

    tbody.innerHTML = MAIN_PAIRS.map(pair => {
        const rateFrom = currencyRates[pair.from] || 1;
        const rateTo = currencyRates[pair.to] || 1;
        const currentRate = rateTo / rateFrom;

        // Hitung change % REAL dari data historis
        let change = '0.00';
        if (yesterdayRates[pair.to] && yesterdayRates[pair.from]) {
            const yRateFrom = yesterdayRates[pair.from] || 1;
            const yRateTo = yesterdayRates[pair.to] || 1;
            const yesterdayRate = yRateTo / yRateFrom;
            if (yesterdayRate > 0) {
                change = ((currentRate - yesterdayRate) / yesterdayRate * 100).toFixed(2);
            }
        }

        const changeClass = parseFloat(change) >= 0 ? 'currency-change-positive' : 'currency-change-negative';
        const changeSymbol = parseFloat(change) >= 0 ? '+' : '';

        return `
            <tr>
                <td><div class="currency-pair-cell"><span class="currency-pair-flag">${CURRENCY_FLAGS[pair.from]}${CURRENCY_FLAGS[pair.to]}</span><span>${pair.name}</span></div></td>
                <td class="currency-rate-value">${currentRate.toFixed(4)}</td>
                <td class="${changeClass}">${changeSymbol}${change}%</td>
                <td><canvas class="currency-sparkline" id="sparkline-${pair.name.replace('/', '-')}"></canvas></td>
            </tr>
        `;
    }).join('');

    setTimeout(() => {
        MAIN_PAIRS.forEach(pair => renderSparkline(`sparkline-${pair.name.replace('/', '-')}`));
    }, 100);
}

function renderSparkline(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 80; canvas.height = 30;

    const data = Array.from({ length: 20 }, () => Math.random() * 20 + 5);
    const max = Math.max(...data), min = Math.min(...data), range = max - min;

    ctx.clearRect(0, 0, 80, 30);
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = (index / 19) * 80;
        const y = 30 - ((value - min) / range) * 30;
        index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
}

function renderCurrenciesList() {
    const list = document.getElementById('currency-list');
    if (!list) return;
    const currencies = Object.keys(currencyRates).slice(0, 15);
    list.innerHTML = currencies.map(code => `
        <div class="currency-list-item" onclick="selectCurrency('${code}')">
            <div class="currency-list-item-left">
                <span class="currency-list-flag">${CURRENCY_FLAGS[code] || '💱'}</span>
                <span class="currency-list-code">${code}</span>
            </div>
            <div class="currency-list-rate">${(1 / (currencyRates[code] || 1)).toFixed(4)}</div>
        </div>
    `).join('');
}

function selectCurrency(code) {
    document.getElementById('currency-from').value = code;
    convertCurrency();
}

function filterCurrencies() {
    const query = document.getElementById('currency-search-input').value.toLowerCase();
    document.querySelectorAll('.currency-list-item').forEach(item => {
        const code = item.querySelector('.currency-list-code').textContent.toLowerCase();
        item.style.display = code.includes(query) ? 'flex' : 'none';
    });
}

// ==========================================
// 🔥 PHASE 2: TECHNICAL INDICATORS (MA & RSI)
// ==========================================


function calculateMA(data, period = 20) {
    const ma = [];
    for (let i = 0; i < data.length; i++) {
        if (i < period - 1) {
            ma.push(null); // Belum cukup data
        } else {
            const slice = data.slice(i - period + 1, i + 1);
            const sum = slice.reduce((a, b) => a + b, 0);
            ma.push(sum / period);
        }
    }
    return ma;
}


function calculateRSI(data, period = 14) {
    const rsi = [];
    if (data.length < period + 1) return data.map(() => null);

    let gains = 0, losses = 0;

  
    for (let i = 1; i <= period; i++) {
        const change = data[i] - data[i - 1];
        if (change > 0) gains += change;
        else losses -= change;
    }

    let avgGain = gains / period;
    let avgLoss = losses / period;

   
    for (let i = 0; i < period; i++) rsi.push(null);

    
    for (let i = period; i < data.length; i++) {
        const change = data[i] - data[i - 1];
        const gain = change > 0 ? change : 0;
        const loss = change < 0 ? -change : 0;

        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;

        const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        const rsiValue = 100 - (100 / (1 + rs));
        rsi.push(rsiValue);
    }

    return rsi;
}

// ==========================================
// 🔥 PHASE 2: INTERACTIVE CHART DENGAN INDICATORS
// ==========================================
let currencyChart = null;
let rsiChart = null;

function changeTimeframe(period, btn) {
    document.querySelectorAll('.currency-timeframe-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCurrencyChart(period);
}

function toggleMA() {
    showMA = !showMA;
    document.getElementById('btn-toggle-ma').classList.toggle('active', showMA);
    renderCurrencyChart(currentChartPeriod);
}

function toggleRSI() {
    showRSI = !showRSI;
    document.getElementById('btn-toggle-rsi').classList.toggle('active', showRSI);
    const rsiPanel = document.getElementById('currency-rsi-panel');
    if (rsiPanel) rsiPanel.style.display = showRSI ? 'block' : 'none';
    renderCurrencyChart(currentChartPeriod);
}


function changeChartType(type, btn) {
    currentChartType = type;
    document.querySelectorAll('.currency-chart-type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCurrencyChart(currentChartPeriod);
}


function generateOHLC(closingData) {
    const ohlc = [];
    for (let i = 0; i < closingData.length; i++) {
        const close = closingData[i];
        const open = i === 0 ? close : closingData[i - 1];
        const high = Math.max(open, close) * (1 + Math.random() * 0.005);
        const low = Math.min(open, close) * (1 - Math.random() * 0.005);
        ohlc.push({ open, high, low, close });
    }
    return ohlc;
}

async function renderCurrencyChart(period = '1M') {
    currentChartPeriod = period;
    const canvas = document.getElementById('currency-chart-canvas');
    if (!canvas) return;

    if (currencyChart) currencyChart.destroy();
    if (rsiChart) rsiChart.destroy();

    const ctx = canvas.getContext('2d');
    const pair = document.getElementById('currency-chart-pair').value;
    const [base, target] = pair.split('-');

  
    const endDate = new Date();
    const startDate = new Date();

    switch (period) {
        case '1D': startDate.setDate(endDate.getDate() - 7); break;
        case '5D': startDate.setDate(endDate.getDate() - 10); break;
        case '1M': startDate.setMonth(endDate.getMonth() - 1); break;
        case '6M': startDate.setMonth(endDate.getMonth() - 6); break;
        case '1Y': startDate.setFullYear(endDate.getFullYear() - 1); break;
    }

    const formatDate = (d) => d.toISOString().split('T')[0];
    const startStr = formatDate(startDate);
    const endStr = formatDate(endDate);

    let labels = [];
    let dataPoints = [];
    let useRealData = false;

  
    try {
        const response = await fetch(`${FRANKFURTER_API}/${startStr}..${endStr}?from=${base}&to=${target}`);
        if (response.ok) {
            const data = await response.json();
            if (data.rates) {
                const dates = Object.keys(data.rates).sort();
                dates.forEach(date => {
                    const rate = data.rates[date][target];
                    if (rate) {
                        let label = date;
                        if (period === '1D' || period === '5D') label = date.substring(8, 10);
                        else if (period === '1M') label = date.substring(5, 10);
                        else if (period === '6M') label = date.substring(5, 7) + '/' + date.substring(8, 10);
                        else if (period === '1Y') label = date.substring(5, 7);

                        labels.push(label);
                        dataPoints.push(rate);
                    }
                });
                useRealData = dataPoints.length > 0;
            }
        }
    } catch (error) {
        console.warn('Historical API failed, using mock data:', error);
    }

  
    if (!useRealData) {
        const baseRate = (currencyRates[target] && currencyRates[base])
            ? currencyRates[target] / currencyRates[base]
            : 16000;

        let pointsCount = 30;
        if (period === '1D') pointsCount = 7;
        else if (period === '5D') pointsCount = 5;
        else if (period === '1M') pointsCount = 30;
        else if (period === '6M') pointsCount = 24;
        else if (period === '1Y') pointsCount = 12;

        let currentRate = baseRate;
        const volatility = baseRate * 0.005;

        for (let i = 0; i < pointsCount; i++) {
            let label = '';
            if (period === '1D' || period === '5D') label = `Day ${i + 1}`;
            else if (period === '1M') label = `${i + 1}`;
            else if (period === '6M') label = `W${Math.floor(i / 4) + 1}`;
            else if (period === '1Y') label = `Month ${i + 1}`;

            labels.push(label);
            const change = (Math.random() - 0.5) * volatility;
            currentRate += change;
            dataPoints.push(currentRate);
        }
    }

   
    const maData = calculateMA(dataPoints, 20);
    const rsiData = calculateRSI(dataPoints, 14);

    
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(5, 150, 105, 0.25)');
    gradient.addColorStop(1, 'rgba(5, 150, 105, 0.0)');


    let datasets = [];
    let chartType = 'line';

    if (currentChartType === 'candlestick') {
       
        const ohlc = generateOHLC(dataPoints);

       
        const candleData = ohlc.map(c => [Math.min(c.open, c.close), Math.max(c.open, c.close)]);
        const candleColors = ohlc.map(c => c.close >= c.open ? '#059669' : '#dc2626');

        datasets = [{
            label: `${base}/${target}`,
            data: dataPoints, // 
            borderColor: '#059669',
            borderWidth: 1,
            fill: false,
            tension: 0,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: '#059669',
            yAxisID: 'y'
        }];

      
        if (showMA) {
            datasets.push({
                label: `MA(20)`,
                data: maData,
                borderColor: '#f59e0b',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                tension: 0.4,
                pointRadius: 0,
                yAxisID: 'y'
            });
        }

        chartType = 'line';
    } else if (currentChartType === 'area') {
        datasets = [{
            label: `${base}/${target}`,
            data: dataPoints,
            borderColor: '#059669',
            backgroundColor: gradient,
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: '#059669',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
            yAxisID: 'y'
        }];

        if (showMA) {
            datasets.push({
                label: `MA(20)`,
                data: maData,
                borderColor: '#f59e0b',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                tension: 0.4,
                pointRadius: 0,
                yAxisID: 'y'
            });
        }
    } else {
       
        datasets = [{
            label: `${base}/${target}`,
            data: dataPoints,
            borderColor: '#059669',
            backgroundColor: 'transparent',
            borderWidth: 2,
            fill: false,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: '#059669',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
            yAxisID: 'y'
        }];

        if (showMA) {
            datasets.push({
                label: `MA(20)`,
                data: maData,
                borderColor: '#f59e0b',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                tension: 0.4,
                pointRadius: 0,
                yAxisID: 'y'
            });
        }
    }


   
    currencyChart = new Chart(ctx, {
        type: chartType,
        data: { labels: labels, datasets: datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: {
                    display: showMA,
                    position: 'top',
                    labels: { color: '#666666', font: { size: 11 } }
                },
                tooltip: {
                    backgroundColor: '#ffffff',
                    titleColor: '#1a1a1a',
                    bodyColor: '#059669',
                    borderColor: '#e0e0e0',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y.toFixed(4)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: {
                        color: '#666666',
                        font: { size: 11, family: "'JetBrains Mono', monospace" },
                        maxTicksLimit: 8
                    }
                },
                y: {
                    position: 'left',
                    grid: { color: '#e0e0e0', drawBorder: false },
                    ticks: {
                        color: '#666666',
                        font: { size: 11, family: "'JetBrains Mono', monospace" },
                        callback: function (value) { return value.toFixed(2); }
                    }
                }
            }
        }
    });


  
    if (showRSI) {
        const rsiCanvas = document.getElementById('currency-rsi-canvas');
        if (rsiCanvas) {
            const rsiCtx = rsiCanvas.getContext('2d');
            rsiChart = new Chart(rsiCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'RSI(14)',
                        data: rsiData,
                        borderColor: '#3b82f6',
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#ffffff',
                            titleColor: '#1a1a1a',
                            bodyColor: '#3b82f6',
                            borderColor: '#e0e0e0',
                            borderWidth: 1,
                            callbacks: {
                                label: function (context) {
                                    return `RSI: ${context.parsed.y.toFixed(2)}`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: '#666666', font: { size: 10 }, maxTicksLimit: 8 }
                        },
                        y: {
                            min: 0,
                            max: 100,
                            grid: { color: '#e0e0e0' },
                            ticks: { color: '#666666', font: { size: 10 }, stepSize: 20 }
                        }
                    }
                }
            });
        }
    }
}

async function initCurrencyMatters() {
    document.getElementById('currency-matters-dashboard').classList.remove('hidden');
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('content-area').classList.add('hidden');

    await fetchCurrencyRates('USD');
    renderCurrencyPairsTable();
    renderCurrenciesList();
    renderRecentConversions();
    renderCurrencyChart('1M');

    setTimeout(convertCurrency, 200);
}

function closeCurrencyMatters() {
    goHome();
}
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById('ls-overlay'); const btn = document.getElementById('ls-btn');
    const hexGrid = document.getElementById('ls-hex-grid');
    if (!overlay || !btn) return;
    const canvas = document.getElementById('neural-bg');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let neuralAnimId;
    let isZooming = false;
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.size = Math.random() * 1.5 + 0.5;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'; ctx.fill();
        }
    }
    function initParticles() {
        particles = [];
        const numParticles = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    }
    function animateNeural() {
        if (isZooming) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update(); particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 - distance / 1000})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        neuralAnimId = requestAnimationFrame(animateNeural);
    }
    initParticles(); animateNeural();
    const cols = Math.ceil(window.innerWidth / 70) + 2; const rows = Math.ceil(window.innerHeight / 60) + 2;
    for (let r = 0; r < rows; r++) { for (let c = 0; c < cols; c++) { const hex = document.createElement('div'); hex.className = 'ls-hex'; hex.style.left = (c * 70 + (r % 2 === 0 ? 0 : 35)) + 'px'; hex.style.top = (r * 60) + 'px'; hexGrid.appendChild(hex); } }
    const hexes = document.querySelectorAll('.ls-hex');
    btn.addEventListener('click', () => {
        isZooming = true; cancelAnimationFrame(neuralAnimId);
        btn.style.display = 'none'; overlay.classList.add('ls-zooming');
        setTimeout(() => {
            hexes.forEach(hex => {
                hex.classList.add('active'); const angle = Math.random() * Math.PI * 2; const dist = 200 + Math.random() * 300;
                const tx = Math.cos(angle) * dist; const ty = Math.sin(angle) * dist; const rot = (Math.random() - 0.5) * 180; void hex.offsetWidth;
                hex.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`; hex.style.opacity = '0';
            });
        }, 800);
        setTimeout(() => {
            overlay.style.display = 'none';
            document.body.classList.add('app-loaded');
            applyStaggeredAnimation();
        }, 1600);
    });
});
updateModeToggle(); renderMenuGrid(); renderFavorites(); renderHistory();
setTimeout(() => { showChatMessage('bot', 'Selamat datang di Jarvis Calculator! Tekan Ctrl+K untuk pencarian cepat.'); }, 2000);


(function () {
  'use strict';

  if (window.__JARVIS_CC_PHASE4__) return;
  window.__JARVIS_CC_PHASE4__ = true;

  const CC_HISTORY_KEY = 'jarvis_cc_history';
  const CC_NOTES_KEY = 'jarvis_cc_notes';
  const CC_CONTEXT_KEY = 'jarvis_cc_context';

  const CC_STATE = {
    history: [],
    notes: [],
    noteSeq: 1,
    context: {
      lastInput: '',
      lastModule: '',
      lastResult: null,
      lastResultRaw: ''
    }
  };

  function ccInit() {
    const oldRoot = document.getElementById('jarvis-cc-root');
    if (oldRoot) oldRoot.remove();

    ccLoadState();
    ccBuildUI();
    ccBindEvents();
  }

  // ==========================================
  // STORAGE
  // ==========================================
  function ccLoadState() {
    try {
      const historyRaw = localStorage.getItem(CC_HISTORY_KEY);
      if (historyRaw) CC_STATE.history = JSON.parse(historyRaw);
    } catch (err) {
      CC_STATE.history = [];
    }

    try {
      const notesRaw = localStorage.getItem(CC_NOTES_KEY);
      if (notesRaw) CC_STATE.notes = JSON.parse(notesRaw);
    } catch (err) {
      CC_STATE.notes = [];
    }

    try {
      const contextRaw = localStorage.getItem(CC_CONTEXT_KEY);
      if (contextRaw) CC_STATE.context = JSON.parse(contextRaw);
    } catch (err) {
      CC_STATE.context = {
        lastInput: '',
        lastModule: '',
        lastResult: null,
        lastResultRaw: ''
      };
    }

    CC_STATE.noteSeq = CC_STATE.notes.reduce(function (max, note) {
      return Math.max(max, note.id || 0);
    }, 0) + 1;
  }

  function ccSaveHistory() {
    try {
      localStorage.setItem(CC_HISTORY_KEY, JSON.stringify(CC_STATE.history.slice(0, 100)));
    } catch (err) {}
  }

  function ccSaveNotes() {
    try {
      localStorage.setItem(CC_NOTES_KEY, JSON.stringify(CC_STATE.notes));
    } catch (err) {}
  }

  function ccSaveContext() {
    try {
      localStorage.setItem(CC_CONTEXT_KEY, JSON.stringify(CC_STATE.context));
    } catch (err) {}
  }

  // ==========================================
  // UI
  // ==========================================
  function ccBuildUI() {
    const root = document.createElement('div');
    root.id = 'jarvis-cc-root';
    root.innerHTML = `
      <div id="jarvis-cc-panel" class="jarvis-cc-panel jarvis-cc-hidden">
        <div class="jarvis-cc-panel-header">
          <span>JARVIS RESPONSE</span>
          <button id="jarvis-cc-close" type="button" aria-label="Close">✕</button>
        </div>
        <div id="jarvis-cc-output" class="jarvis-cc-output"></div>
        <div class="jarvis-cc-suggestions">
          <button type="button" data-cc4-cmd="create note: meeting jam 9">Create Note</button>
          <button type="button" data-cc4-cmd="show notes">Notes</button>
          <button type="button" data-cc4-cmd="calculate 25 * 8">Calculator</button>
          <button type="button" data-cc4-cmd="history">History</button>
          <button type="button" data-cc4-cmd="help">Help</button>
        </div>
      </div>
      <div class="jarvis-cc-bar">
        <div class="jarvis-cc-logo">J</div>
        <input id="jarvis-cc-input" type="text" placeholder="Ask JARVIS anything... (notes, history, context, calculate)" autocomplete="off" />
        <button id="jarvis-cc-send" type="button">Run</button>
      </div>
    `;
    document.body.appendChild(root);
  }

  function ccBindEvents() {
    const input = document.getElementById('jarvis-cc-input');
    const send = document.getElementById('jarvis-cc-send');
    const close = document.getElementById('jarvis-cc-close');

    send.addEventListener('click', ccHandleInput);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') ccHandleInput();
    });

    close.addEventListener('click', function () {
      document.getElementById('jarvis-cc-panel').classList.add('jarvis-cc-hidden');
    });

    document.querySelectorAll('[data-cc4-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-cc4-cmd');
        ccHandleInput();
      });
    });
  }


function ccParseMultiStep(raw) {
  const text = String(raw || '').trim();

  const separatorRegex = /(?:,|;|\s+(?:and then|and|then|lalu|kemudian|terus|dan))\s+(?=(?:please\s+|tolong\s+)?(?:save|simpan|catat|create|buat|add|tambah)\b)/i;

  const parts = text.split(separatorRegex);

  if (parts.length <= 1) {
    return {
      primary: text,
      actions: []
    };
  }

  const primary = parts[0].trim();
  const actionText = parts.slice(1).join(' ').trim();
  const actions = [];

  if (/(?:save|simpan|catat|create|buat|add|tambah).*(?:note|notes|catatan)/i.test(actionText)) {
    actions.push('save-to-notes');
  }

  return {
    primary: primary,
    actions: actions
  };
}

function ccBuildNoteFromResult(command, result) {
  const time = new Date().toLocaleString('id-ID');
  const module = result.module || 'System';
  const summary = result.historyText || 'OK';

  if (typeof result.contextValue === 'number' && isFinite(result.contextValue)) {
    return '[' + module + '] ' + command + ' = ' + ccFormatNumber(result.contextValue) + '\nTime: ' + time;
  }

  return '[' + module + '] ' + command + '\nResult: ' + summary + '\nTime: ' + time;
}

function ccSaveNoteFromMulti(content) {
  if (typeof CC_STATE.noteSeq !== 'number') {
    CC_STATE.noteSeq = CC_STATE.notes.reduce(function (max, note) {
      return Math.max(max, note.id || 0);
    }, 0) + 1;
  }

  const note = {
    id: CC_STATE.noteSeq++,
    content: content,
    createdAt: new Date().toLocaleString('id-ID'),
    updatedAt: new Date().toLocaleString('id-ID')
  };

  CC_STATE.notes.unshift(note);
  ccSaveNotes();

  return {
    type: 'success',
    module: 'Notes',
    html:
      '<div class="jarvis-cc-line">✅ Result has been saved to Notes.</div>' +
      '<div class="jarvis-cc-note-item">' +
      '<div class="jarvis-cc-note-header">' +
      '<span class="jarvis-cc-note-id">#' + note.id + '</span>' +
      '<span class="jarvis-cc-note-time">' + ccEscape(note.createdAt) + '</span>' +
      '</div>' +
      '<div class="jarvis-cc-note-content">' + ccEscape(note.content) + '</div>' +
      '</div>',
    historyText: 'Saved note #' + note.id
  };
}

function ccCombineMultiResults(baseResult, extraResult) {
  return {
    type: baseResult.type === 'success' ? 'success' : baseResult.type,
    module: (baseResult.module || 'System') + ' + Notes',
    html: (baseResult.html || '') + (extraResult.html || ''),
    historyText: (baseResult.historyText || 'OK') + ' | ' + (extraResult.historyText || 'Saved note'),
    contextValue: baseResult.contextValue,
    save: baseResult.save
  };
}

  function ccHandleInput() {
  const input = document.getElementById('jarvis-cc-input');
  const originalRaw = input.value.trim();

  if (!originalRaw) return;

  const multi = ccParseMultiStep(originalRaw);
  const resolved = ccApplyContext(multi.primary);

  let contextLine = '';

  if (resolved !== multi.primary && /[0-9]/.test(resolved)) {
    contextLine = '<div><span class="jarvis-cc-context-badge">Context resolved: ' + ccEscape(resolved) + '</span></div>';
  }

  let result = ccRoute(resolved, multi.primary);

  if (result.type !== 'error' && multi.actions.includes('save-to-notes')) {
    const noteContent = ccBuildNoteFromResult(multi.primary, result);
    const savedResult = ccSaveNoteFromMulti(noteContent);
    result = ccCombineMultiResults(result, savedResult);
  }

  ccRender(result, contextLine);

  if (result.save !== false) {
    ccAddHistory(originalRaw, result.module || 'System', result.historyText || 'OK');
  }

  if (typeof result.contextValue === 'number' && isFinite(result.contextValue)) {
    ccSetContext(result.module || 'System', multi.primary, result.contextValue);
  }

  input.value = '';
  input.focus();
}

  // ==========================================
  // UTILS
  // ==========================================
  function ccNormalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/—/g, '-')
      .trim();
  }

  function ccEscape(text) {
    return String(text || '').replace(/[&<>"']/g, function (m) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[m];
    });
  }

  function ccFormatNumber(value) {
    if (!isFinite(value)) return 'Error';

    if (Number.isInteger(value) && Math.abs(value) < 1e15) {
      return value.toLocaleString('id-ID');
    }

    return parseFloat(value.toPrecision(10)).toLocaleString('id-ID', {
      maximumFractionDigits: 8
    });
  }

  function ccError(message, module) {
    return {
      type: 'error',
      module: module || 'System',
      html: '<div class="jarvis-cc-line">⚠️ ' + ccEscape(message) + '</div>',
      historyText: 'Error: ' + message
    };
  }

  function ccAddHistory(input, module, result) {
    CC_STATE.history.unshift({
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      input: input,
      module: module,
      result: result
    });

    if (CC_STATE.history.length > 100) CC_STATE.history.length = 100;
    ccSaveHistory();
  }

  function ccSetContext(module, input, value) {
    CC_STATE.context = {
      lastInput: input,
      lastModule: module,
      lastResult: value,
      lastResultRaw: String(value)
    };
    ccSaveContext();
  }

  function ccRender(result, prefixHtml) {
    const panel = document.getElementById('jarvis-cc-panel');
    const output = document.getElementById('jarvis-cc-output');
    if (!panel || !output) return;

    panel.classList.remove('jarvis-cc-hidden');

    const typeClass = result.type === 'error' ? 'error' : result.type === 'success' ? 'success' : 'info';
    output.innerHTML = (prefixHtml || '') + '<div class="jarvis-cc-message ' + typeClass + '">' + result.html + '</div>';
    output.scrollTop = output.scrollHeight;
  }

  // ==========================================
  // CONTEXT MANAGER
  // ==========================================
  function ccApplyContext(raw) {
    const ctx = CC_STATE.context;
    if (!ctx || !ctx.lastResultRaw) return raw;

    const s = ccNormalize(raw);
    const hasContextWord = /\b(it|hasil|hasilnya|result|nilai|angka|itu|tadi|sebelumnya|previous)\b/.test(s);

    if (!hasContextWord) return raw;

    const last = ctx.lastResultRaw;
    const numMatch = s.match(/(-?\d+(?:[.,]\d+)?)/);
    const num = numMatch ? numMatch[1].replace(',', '.') : null;

    if (/sqrt|akar/.test(s)) {
      return 'sqrt(' + last + ')';
    }

    if (/pangkat|power|kuadrat|\^/.test(s) && num) {
      return last + '^' + num;
    }

    if (/bagi|divide|divided|per|\/|div/.test(s) && num) {
      return last + '/' + num;
    }

    if (/kali|times|multiply|multiplied|\*|x/.test(s) && num) {
      return last + '*' + num;
    }

    if (/tambah|plus|add|\+/.test(s) && num) {
      return last + '+' + num;
    }

    if (/kurang|minus|subtract|\-/.test(s) && num) {
      return last + '-' + num;
    }

    if (/^(it|hasil|hasilnya|result|nilai|angka|itu|tadi|sebelumnya|previous)$/.test(s)) {
      return last;
    }

    return raw;
  }

  // ==========================================
  // CALCULATOR ENGINE
  // ==========================================
  function ccExtractExpression(raw) {
    let s = ccNormalize(raw);

    s = s.replace(/^(hey|halo|hai|jarvis)[,!\s]*/i, '');
    s = s.replace(/\b(tolong|coba|hitung|hitunglah|hitungkan|calculate|compute|evaluate|kalkulasi|kalkulasikan|berapa|hasil|dari|dong|donk|please|then|lalu|kemudian)\b/g, '');

    s = s.replace(/\b(kali|dikali|times|multiplied by|x)\b/g, '*');
    s = s.replace(/\b(bagi|dibagi|divided by)\b/g, '/');
    s = s.replace(/\b(tambah|plus)\b/g, '+');
    s = s.replace(/\b(kurang|minus)\b/g, '-');

    s = s.replace(/,/g, '.');
    s = s.replace(/\s+/g, '');

    return s;
  }

  function safeMathEval(expr) {
    let s = String(expr || '').toLowerCase();

    s = s.replace(/(\d+(?:\.\d+)?)e([+-]?\d+(?:\.\d+)?)/g, '($1*10^($2))');

    s = s
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/\^/g, '**')
      .replace(/\s+/g, '');

    if (!s) throw new Error('Ekspresi kosong');

    const allowedWords = ['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'abs', 'pi', 'e'];
    const words = s.match(/[a-z]+/g) || [];

    for (const w of words) {
      if (!allowedWords.includes(w)) {
        throw new Error('Fungsi tidak diizinkan: ' + w);
      }
    }

    s = s
      .replace(/\bsqrt\b/g, 'Math.sqrt')
      .replace(/\bsin\b/g, 'Math.sin')
      .replace(/\bcos\b/g, 'Math.cos')
      .replace(/\btan\b/g, 'Math.tan')
      .replace(/\bln\b/g, 'Math.log')
      .replace(/\blog\b/g, 'Math.log10')
      .replace(/\babs\b/g, 'Math.abs')
      .replace(/\bpi\b/g, 'Math.PI')
      .replace(/\be\b/g, 'Math.E');

    const result = Function('"use strict"; return (' + s + ');')();

    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error('Hasil tidak valid atau tak terhingga.');
    }

    return result;
  }

  // ==========================================
  // GEOMETRY
  // ==========================================
  function extractCoordinates(text) {
    const regex = /\(([^)]+)\)/g;
    const points = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      const nums = match[1].split(',').map(function (n) {
        return parseFloat(n.trim().replace(/,/g, '.'));
      });

      if (nums.length > 0 && nums.every(function (n) { return !isNaN(n); })) {
        points.push(nums);
      }
    }

    return points;
  }

  function calculateDistance(p1, p2) {
    if (p1.length !== p2.length) {
      throw new Error('Dimensi titik tidak sama.');
    }

    let sum = 0;
    for (let i = 0; i < p1.length; i++) {
      sum += Math.pow(p2[i] - p1[i], 2);
    }

    return Math.sqrt(sum);
  }

  function calculateMidpoint(p1, p2) {
    if (p1.length !== p2.length) {
      throw new Error('Dimensi titik tidak sama.');
    }

    return p1.map(function (val, i) {
      return (val + p2[i]) / 2;
    });
  }

  // ==========================================
  // CONVERTER
  // ==========================================
  const CC_COMMON_UNIT_ALIASES = {
    'mil': { cat: 'panjang', unit: 'mi' },
    'mile': { cat: 'panjang', unit: 'mi' },
    'miles': { cat: 'panjang', unit: 'mi' },
    'inch': { cat: 'panjang', unit: 'in' },
    'inci': { cat: 'panjang', unit: 'in' },
    'inchi': { cat: 'panjang', unit: 'in' },
    'foot': { cat: 'panjang', unit: 'ft' },
    'feet': { cat: 'panjang', unit: 'ft' },

    'celcius': { cat: 'suhu', unit: 'C' },
    'celsius': { cat: 'suhu', unit: 'C' },
    'fahrenheit': { cat: 'suhu', unit: 'F' },
    'kelvin': { cat: 'suhu', unit: 'K' },

    'kilometer': { cat: 'panjang', unit: 'km' },
    'kilometers': { cat: 'panjang', unit: 'km' },
    'meter': { cat: 'panjang', unit: 'm' },
    'meters': { cat: 'panjang', unit: 'm' },
    'sentimeter': { cat: 'panjang', unit: 'cm' },
    'milimeter': { cat: 'panjang', unit: 'mm' },

    'kilogram': { cat: 'berat', unit: 'kg' },
    'kilograms': { cat: 'berat', unit: 'kg' },
    'gram': { cat: 'berat', unit: 'g' },
    'grams': { cat: 'berat', unit: 'g' },
    'pound': { cat: 'berat', unit: 'lb' },
    'pounds': { cat: 'berat', unit: 'lb' },
    'ounce': { cat: 'berat', unit: 'oz' },

    'liter': { cat: 'volume', unit: 'l' },
    'liters': { cat: 'volume', unit: 'l' },
    'gallon': { cat: 'volume', unit: 'gal' },
    'gallons': { cat: 'volume', unit: 'gal' },

    'km/j': { cat: 'kecepatan', unit: 'kmh' },
    'km/jam': { cat: 'kecepatan', unit: 'kmh' },
    'm/s': { cat: 'kecepatan', unit: 'mps' },
    'mph': { cat: 'kecepatan', unit: 'mph' },
    'miles per hour': { cat: 'kecepatan', unit: 'mph' },
    'knot': { cat: 'kecepatan', unit: 'knot' },
    'knots': { cat: 'kecepatan', unit: 'knot' },

    'detik': { cat: 'waktu', unit: 's' },
    'second': { cat: 'waktu', unit: 's' },
    'seconds': { cat: 'waktu', unit: 's' },
    'menit': { cat: 'waktu', unit: 'min' },
    'minute': { cat: 'waktu', unit: 'min' },
    'minutes': { cat: 'waktu', unit: 'min' },
    'jam': { cat: 'waktu', unit: 'h' },
    'hour': { cat: 'waktu', unit: 'h' },
    'hours': { cat: 'waktu', unit: 'h' },
    'hari': { cat: 'waktu', unit: 'day' },
    'day': { cat: 'waktu', unit: 'day' },
    'days': { cat: 'waktu', unit: 'day' },
    'minggu': { cat: 'waktu', unit: 'week' },
    'week': { cat: 'waktu', unit: 'week' },
    'weeks': { cat: 'waktu', unit: 'week' },
    'bulan': { cat: 'waktu', unit: 'month' },
    'month': { cat: 'waktu', unit: 'month' },
    'tahun': { cat: 'waktu', unit: 'year' },
    'year': { cat: 'waktu', unit: 'year' },
    'years': { cat: 'waktu', unit: 'year' }
  };

  function ccCleanUnitTerm(term) {
    return String(term || '')
      .toLowerCase()
      .trim()
      .replace(/°/g, '')
      .replace(/²/g, '2')
      .replace(/³/g, '3')
      .replace(/\s+/g, ' ')
      .replace(/\.$/, '');
  }

  function ccFindUnit(term) {
    const t = ccCleanUnitTerm(term);
    if (!t) return null;

    if (CC_COMMON_UNIT_ALIASES[t]) return CC_COMMON_UNIT_ALIASES[t];

    const singular = t.replace(/s$/, '');
    if (CC_COMMON_UNIT_ALIASES[singular]) return CC_COMMON_UNIT_ALIASES[singular];

    if (typeof CONVERTER_SYSTEM === 'undefined') return null;

    for (const cat in CONVERTER_SYSTEM) {
      const sys = CONVERTER_SYSTEM[cat];
      if (!sys || !sys.units) continue;

      const units = sys.units;

      if (units[t]) return { cat: cat, unit: t };
      if (units[singular]) return { cat: cat, unit: singular };

      for (const code in units) {
        const label = String(units[code].label || '').toLowerCase().replace(/[()]/g, ' ');
        const codeLower = code.toLowerCase();

        if (codeLower === t || codeLower === singular) {
          return { cat: cat, unit: code };
        }

        const words = label.split(/\s+/);
        if (words.includes(t) || words.includes(singular)) {
          return { cat: cat, unit: code };
        }
      }
    }

    return null;
  }

  function ccExtractConversion(raw) {
    let s = ccNormalize(raw)
      .replace(/konversikan|konversi|convert|conversion|ubah|ganti/g, ' ')
      .replace(/°/g, '')
      .replace(/²/g, '2')
      .replace(/³/g, '3')
      .replace(/→|⇒|->/g, ' to ')
      .replace(/\s+/g, ' ')
      .trim();

    const m = s.match(
      /(-?\d+(?:[.,]\d+)?)\s*([a-z0-9/]+(?:\s+[a-z0-9/]+)*)\s+(?:to|ke|menjadi|jadi)\s+([a-z0-9/]+(?:\s+[a-z0-9/]+)*)/
    );

    if (!m) return null;

    return {
      value: parseFloat(m[1].replace(',', '.')),
      from: m[2].trim(),
      to: m[3].trim()
    };
  }

  // ==========================================
  // NOTES
  // ==========================================
  function ccExtractNoteContent(raw) {
    const colonIndex = raw.indexOf(':');
    if (colonIndex !== -1) return raw.slice(colonIndex + 1).trim();

    return raw
      .replace(/^(create|buat|tambah|add|save|simpan|catat)\s+(a\s+|my\s+)?(note|catatan)\s*/i, '')
      .trim();
  }

  function ccRenderNotes(notes, title) {
    if (!notes.length) {
      return {
        type: 'info',
        module: 'Notes',
        html: '<div class="jarvis-cc-line">No notes found.</div><div class="jarvis-cc-mini-note">Try: <code>create note: meeting jam 9</code></div>',
        historyText: title || 'Notes viewed'
      };
    }

    const html = notes.map(function (note) {
      return (
        '<div class="jarvis-cc-note-item">' +
        '<div class="jarvis-cc-note-header">' +
        '<span class="jarvis-cc-note-id">#' + note.id + '</span>' +
        '<span class="jarvis-cc-note-time">' + ccEscape(note.createdAt || '') + '</span>' +
        '</div>' +
        '<div class="jarvis-cc-note-content">' + ccEscape(note.content) + '</div>' +
        '</div>'
      );
    }).join('');

    return {
      type: 'success',
      module: 'Notes',
      html: '<div class="jarvis-cc-line">' + ccEscape(title || 'Notes') + '</div><div class="jarvis-cc-notes-list">' + html + '</div>',
      historyText: title || 'Notes viewed'
    };
  }

  // ==========================================
  // SYSTEM COMMANDS
  // ==========================================
  const helpCmd = {
    category: 'System',
    match(normalized) {
      return /^(help|bantuan|menu|perintah|commands?)$/.test(normalized);
    },
    handle() {
      return {
        type: 'info',
        module: 'Help',
        html:
          '<div class="jarvis-cc-line">JARVIS Phase 4 active. Try:</div>' +
          '<ul class="jarvis-cc-list">' +
          '<li><code>create note: meeting jam 9</code></li>' +
          '<li><code>show notes</code></li>' +
          '<li><code>edit note 1: meeting jam 10</code></li>' +
          '<li><code>delete note 1</code></li>' +
          '<li><code>search note meeting</code></li>' +
          '<li><code>calculate 25 * 8</code></li>' +
          '<li><code>divide it by 5</code></li>' +
          '<li><code>search history calculate</code></li>' +
          '<li><code>clear history</code></li>' +
          '</ul>',
        historyText: 'Help shown'
      };
    }
  };

  const clearHistoryCmd = {
    category: 'History',
    match(normalized) {
      return /^(clear|hapus|reset)\s+(all\s+)?(history|riwayat)$/.test(normalized);
    },
    handle() {
      CC_STATE.history = [];
      ccSaveHistory();

      return {
        type: 'success',
        module: 'History',
        html: '<div class="jarvis-cc-line">All command history cleared.</div>',
        historyText: 'History cleared'
      };
    }
  };

  const deleteHistoryCmd = {
    category: 'History',
    match(normalized) {
      return /^(delete|hapus)\s+(history|riwayat)\s*#?(\d+)$/.test(normalized);
    },
    handle(normalized) {
      const m = normalized.match(/^(delete|hapus)\s+(history|riwayat)\s*#?(\d+)$/);
      const idx = parseInt(m[3], 10) - 1;

      if (isNaN(idx) || idx < 0 || idx >= CC_STATE.history.length) {
        throw new Error('History index tidak valid.');
      }

      const removed = CC_STATE.history.splice(idx, 1)[0];
      ccSaveHistory();

      return {
        type: 'success',
        module: 'History',
        html: '<div class="jarvis-cc-line">History item #' + (idx + 1) + ' deleted.</div><div class="jarvis-cc-mini-note">Deleted: ' + ccEscape(removed.input) + '</div>',
        historyText: 'Deleted history #' + (idx + 1)
      };
    }
  };

  const searchHistoryCmd = {
    category: 'History',
    match(normalized) {
      return /^(search|cari)\s+(history|riwayat)\s*:?\s*(.*)$/.test(normalized);
    },
    handle(normalized) {
      const m = normalized.match(/^(search|cari)\s+(history|riwayat)\s*:?\s*(.*)$/);
      const q = (m[3] || '').trim();

      const items = CC_STATE.history.filter(function (item) {
        const text = (item.input + ' ' + item.module + ' ' + item.result).toLowerCase();
        return text.includes(q.toLowerCase());
      }).slice(0, 20);

      if (!items.length) {
        return {
          type: 'info',
          module: 'History',
          html: '<div class="jarvis-cc-line">No history found for "' + ccEscape(q) + '".</div>',
          historyText: 'Search history: ' + q
        };
      }

      const html = items.map(function (item) {
        return (
          '<div class="jarvis-cc-history-item">' +
          '<span>' + ccEscape(item.time) + '</span>' +
          '<strong>' + ccEscape(item.module) + '</strong>' +
          '<small>' + ccEscape(item.input) + '</small>' +
          '<small>' + ccEscape(item.result) + '</small>' +
          '</div>'
        );
      }).join('');

      return {
        type: 'success',
        module: 'History',
        html: '<div class="jarvis-cc-line">History search: "' + ccEscape(q) + '"</div>' + html,
        historyText: 'Search history: ' + q
      };
    }
  };

  const historyCmd = {
    category: 'History',
    match(normalized) {
      return /^(history|riwayat|command history|riwayat perintah)$/.test(normalized);
    },
    handle() {
      if (!CC_STATE.history.length) {
        return {
          type: 'info',
          module: 'History',
          html: '<div class="jarvis-cc-line">No command history yet.</div>',
          historyText: 'History viewed'
        };
      }

      const items = CC_STATE.history.slice(0, 20).map(function (item) {
        return (
          '<div class="jarvis-cc-history-item">' +
          '<span>' + ccEscape(item.time) + '</span>' +
          '<strong>' + ccEscape(item.module) + '</strong>' +
          '<small>' + ccEscape(item.input) + '</small>' +
          '<small>' + ccEscape(item.result) + '</small>' +
          '</div>'
        );
      }).join('');

      return {
        type: 'info',
        module: 'History',
        html: items,
        historyText: 'History viewed'
      };
    }
  };

  const clearOutputCmd = {
    category: 'System',
    match(normalized) {
      return /^(clear|bersihkan|reset|hapus output|hapus layar|clear output)$/.test(normalized);
    },
    handle() {
      const output = document.getElementById('jarvis-cc-output');
      if (output) output.innerHTML = '';

      return {
        type: 'info',
        module: 'System',
        html: '<div class="jarvis-cc-line">Output cleared.</div>',
        historyText: 'Output cleared'
      };
    }
  };

  // ==========================================
  // NOTES COMMANDS
  // ==========================================
  const noteDeleteCmd = {
    category: 'Notes',
    match(normalized, raw) {
      return /^(delete|hapus|remove)\s+(note|catatan)\s*#?(\d+)$/i.test(raw);
    },
    handle(normalized, raw) {
      const m = raw.match(/^(delete|hapus|remove)\s+(note|catatan)\s*#?(\d+)$/i);
      const id = parseInt(m[3], 10);
      const idx = CC_STATE.notes.findIndex(function (note) {
        return note.id === id;
      });

      if (idx === -1) {
        throw new Error('Note #' + id + ' tidak ditemukan.');
      }

      const removed = CC_STATE.notes.splice(idx, 1)[0];
      ccSaveNotes();

      return {
        type: 'success',
        module: 'Notes',
        html: '<div class="jarvis-cc-line">Note #' + id + ' deleted.</div><div class="jarvis-cc-mini-note">Content: ' + ccEscape(removed.content) + '</div>',
        historyText: 'Deleted note #' + id
      };
    }
  };

  const noteEditCmd = {
    category: 'Notes',
    match(normalized, raw) {
      return /^(edit|ubah|update|ganti)\s+(note|catatan)?\s*#?(\d+)/i.test(raw);
    },
    handle(normalized, raw) {
      const m = raw.match(/^(edit|ubah|update|ganti)\s+(note|catatan)?\s*#?(\d+)\s*:?\s*(.*)$/i);
      const id = parseInt(m[3], 10);
      const content = (m[4] || '').trim();

      if (!content) {
        throw new Error('Konten note kosong. Contoh: edit note 1: meeting jam 10');
      }

      const note = CC_STATE.notes.find(function (n) {
        return n.id === id;
      });

      if (!note) {
        throw new Error('Note #' + id + ' tidak ditemukan.');
      }

      note.content = content;
      note.updatedAt = new Date().toLocaleString('id-ID');
      ccSaveNotes();

      return {
        type: 'success',
        module: 'Notes',
        html:
          '<div class="jarvis-cc-line">Note #' + id + ' updated.</div>' +
          '<div class="jarvis-cc-note-item">' +
          '<div class="jarvis-cc-note-header">' +
          '<span class="jarvis-cc-note-id">#' + note.id + '</span>' +
          '<span class="jarvis-cc-note-time">' + ccEscape(note.updatedAt) + '</span>' +
          '</div>' +
          '<div class="jarvis-cc-note-content">' + ccEscape(note.content) + '</div>' +
          '</div>',
        historyText: 'Edited note #' + id
      };
    }
  };

  const noteSearchCmd = {
    category: 'Notes',
    match(normalized, raw) {
      return /^(search|cari|find)\s+(note|notes|catatan)\s*:?\s*(.*)$/i.test(raw);
    },
    handle(normalized, raw) {
      const m = raw.match(/^(search|cari|find)\s+(note|notes|catatan)\s*:?\s*(.*)$/i);
      const q = (m[3] || '').trim();

      const results = CC_STATE.notes.filter(function (note) {
        return note.content.toLowerCase().includes(q.toLowerCase());
      });

      return ccRenderNotes(results, q ? 'Notes search: "' + q + '"' : 'All notes');
    }
  };

  const noteShowCmd = {
    category: 'Notes',
    match(normalized, raw) {
      return /^(show|lihat|tampilkan|list|open)\s+(my\s+|all\s+)?(notes?|catatan)$/i.test(raw);
    },
    handle() {
      return ccRenderNotes(CC_STATE.notes, 'Notes');
    }
  };

  const noteCreateCmd = {
    category: 'Notes',
    match(normalized, raw) {
      return /^(create|buat|tambah|add|save|simpan|catat)\s+(a\s+|my\s+)?(note|catatan)\b/i.test(raw) || /^(catat|note)\s*:/i.test(raw);
    },
    handle(normalized, raw) {
      const content = ccExtractNoteContent(raw);

      if (!content) {
        throw new Error('Note kosong. Contoh: create note: meeting jam 9');
      }

      const note = {
        id: CC_STATE.noteSeq++,
        content: content,
        createdAt: new Date().toLocaleString('id-ID'),
        updatedAt: new Date().toLocaleString('id-ID')
      };

      CC_STATE.notes.unshift(note);
      ccSaveNotes();

      return {
        type: 'success',
        module: 'Notes',
        html:
          '<div class="jarvis-cc-line">Note created.</div>' +
          '<div class="jarvis-cc-note-item">' +
          '<div class="jarvis-cc-note-header">' +
          '<span class="jarvis-cc-note-id">#' + note.id + '</span>' +
          '<span class="jarvis-cc-note-time">' + ccEscape(note.createdAt) + '</span>' +
          '</div>' +
          '<div class="jarvis-cc-note-content">' + ccEscape(note.content) + '</div>' +
          '</div>',
        historyText: 'Created note #' + note.id
      };
    }
  };

  // ==========================================
  // GEOMETRY COMMANDS
  // ==========================================
  const geoDistanceCmd = {
    category: 'Geometry',
    match(normalized, raw) {
      return /(jarak|distance)/i.test(raw) && extractCoordinates(raw).length >= 2;
    },
    handle(normalized, raw) {
      const points = extractCoordinates(raw);
      if (points.length < 2) throw new Error('Format koordinat tidak valid.');

      const p1 = points[0];
      const p2 = points[1];
      const dist = calculateDistance(p1, p2);

      return {
        type: 'success',
        module: 'Geometry',
        html:
          '<div class="jarvis-cc-geo-result">' +
          '<div class="jarvis-cc-geo-title">Geometry • ' + p1.length + 'D Distance</div>' +
          '<div class="jarvis-cc-geo-points">' +
          '<div class="jarvis-cc-geo-point">Point A: <span>(' + p1.join(', ') + ')</span></div>' +
          '<div class="jarvis-cc-geo-point">Point B: <span>(' + p2.join(', ') + ')</span></div>' +
          '</div>' +
          '<div class="jarvis-cc-geo-final">Distance = ' + dist.toFixed(4) + ' satuan</div>' +
          '</div>',
        historyText: 'Distance ' + p1.length + 'D = ' + dist.toFixed(4),
        contextValue: dist
      };
    }
  };

  const geoMidpointCmd = {
    category: 'Geometry',
    match(normalized, raw) {
      return /(titik tengah|midpoint)/i.test(raw) && extractCoordinates(raw).length >= 2;
    },
    handle(normalized, raw) {
      const points = extractCoordinates(raw);
      if (points.length < 2) throw new Error('Format koordinat tidak valid.');

      const p1 = points[0];
      const p2 = points[1];
      const mid = calculateMidpoint(p1, p2);

      return {
        type: 'success',
        module: 'Geometry',
        html:
          '<div class="jarvis-cc-geo-result">' +
          '<div class="jarvis-cc-geo-title">Geometry • ' + p1.length + 'D Midpoint</div>' +
          '<div class="jarvis-cc-geo-points">' +
          '<div class="jarvis-cc-geo-point">Point A: <span>(' + p1.join(', ') + ')</span></div>' +
          '<div class="jarvis-cc-geo-point">Point B: <span>(' + p2.join(', ') + ')</span></div>' +
          '</div>' +
          '<div class="jarvis-cc-geo-final">Midpoint = (' + mid.map(function (m) { return m.toFixed(2); }).join(', ') + ')</div>' +
          '</div>',
        historyText: 'Midpoint = (' + mid.map(function (m) { return m.toFixed(2); }).join(', ') + ')'
      };
    }
  };

  // ==========================================
  // CONVERTER COMMAND
  // ==========================================
  const converterCmd = {
    category: 'Converter',
    match(normalized, raw) {
      return /(convert|konversi|ubah)/.test(normalized) || ccExtractConversion(raw) !== null;
    },
    handle(normalized, raw) {
      const parsed = ccExtractConversion(raw);
      if (!parsed) throw new Error('Format konversi tidak valid. Contoh: convert 100 km to miles');

      const fromInfo = ccFindUnit(parsed.from);
      const toInfo = ccFindUnit(parsed.to);

      if (!fromInfo || !toInfo) {
        throw new Error('Unit tidak dikenali.');
      }

      if (fromInfo.cat !== toInfo.cat) {
        throw new Error('Kategori unit berbeda.');
      }

      if (typeof CONVERTER_SYSTEM === 'undefined' || typeof convertBySystem !== 'function') {
        throw new Error('Converter engine belum tersedia.');
      }

      const result = convertBySystem(fromInfo.cat, parsed.value, fromInfo.unit, toInfo.unit);
      if (!isFinite(result)) throw new Error('Konversi gagal.');

      return {
        type: 'success',
        module: 'Converter',
        html:
          '<div class="jarvis-cc-geo-result">' +
          '<div class="jarvis-cc-geo-title">Converter • ' + ccEscape(fromInfo.cat) + '</div>' +
          '<div class="jarvis-cc-conv-row">Input: ' + ccFormatNumber(parsed.value) + ' ' + ccEscape(parsed.from) + '</div>' +
          '<div class="jarvis-cc-conv-final">= ' + ccFormatNumber(result) + ' ' + ccEscape(parsed.to) + '</div>' +
          '</div>',
        historyText: parsed.value + ' ' + parsed.from + ' = ' + ccFormatNumber(result) + ' ' + parsed.to,
        contextValue: result
      };
    }
  };

  // ==========================================
  // STATISTICS COMMAND
  // ==========================================
  const statsCmd = {
    category: 'Statistics',
    match(normalized) {
      return /(mean|median|modus|mode|range|variance|varian|standard deviation|standar deviasi|statistik|statistics)/.test(normalized);
    },
    handle(normalized, raw) {
      const matches = raw.match(/-?\d+(?:[.,]\d+)?/g) || [];
      const nums = matches.map(function (n) {
        return parseFloat(n.replace(',', '.'));
      }).filter(function (n) {
        return isFinite(n);
      });

      if (nums.length < 2) throw new Error('Data statistik minimal 2 angka.');

      const n = nums.length;
      const sorted = nums.slice().sort(function (a, b) { return a - b; });
      const sum = nums.reduce(function (a, b) { return a + b; }, 0);
      const mean = sum / n;

      const median = n % 2 === 0
        ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
        : sorted[Math.floor(n / 2)];

      const freq = {};
      nums.forEach(function (x) {
        freq[x] = (freq[x] || 0) + 1;
      });

      const maxFreq = Math.max.apply(null, Object.values(freq));
      const modes = Object.keys(freq).filter(function (k) {
        return freq[k] === maxFreq;
      }).map(Number);

      const modeText = maxFreq === 1 ? 'Tidak ada modus' : modes.map(ccFormatNumber).join(', ');
      const range = sorted[n - 1] - sorted[0];
      const variance = nums.reduce(function (acc, v) {
        return acc + Math.pow(v - mean, 2);
      }, 0) / n;
      const stdDev = Math.sqrt(variance);

      return {
        type: 'success',
        module: 'Statistics',
        html:
          '<div class="jarvis-cc-line">Statistics • ' + n + ' data</div>' +
          '<div class="jarvis-cc-stats-grid">' +
          '<div class="jarvis-cc-stat"><span>Mean</span><strong>' + ccFormatNumber(mean) + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Median</span><strong>' + ccFormatNumber(median) + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Modus</span><strong>' + ccEscape(modeText) + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Range</span><strong>' + ccFormatNumber(range) + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Variance</span><strong>' + ccFormatNumber(variance) + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Std Dev</span><strong>' + ccFormatNumber(stdDev) + '</strong></div>' +
          '</div>',
        historyText: 'Mean=' + ccFormatNumber(mean) + ', Median=' + ccFormatNumber(median),
        contextValue: mean
      };
    }
  };

  // ==========================================
  // TEXT TOOLS COMMANDS
  // ==========================================
  function ccExtractText(raw) {
    const colonIndex = raw.indexOf(':');
    if (colonIndex !== -1) return raw.slice(colonIndex + 1).trim();

    return raw
      .replace(/^\s*(tolong\s+|coba\s+|please\s+)?/i, '')
      .replace(/\b(count words|hitung kata|word count|jumlah kata|count characters|hitung karakter|character count|jumlah karakter|uppercase|kapital|lowercase|kecil|remove whitespace|hapus spasi|analyze text|analisis teks|text analyzer|of|dari|untuk|text|teks|this|ini|the)\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const textWordCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(count words|hitung kata|word count|jumlah kata)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: count words: hello world');

      const count = text.trim().split(/\s+/).filter(Boolean).length;

      return {
        type: 'success',
        module: 'Text Tools',
        html:
          '<div class="jarvis-cc-line">Word Counter</div>' +
          '<div class="jarvis-cc-stat"><span>Total Words</span><strong>' + count + '</strong></div>' +
          '<div class="jarvis-cc-text-output">' + ccEscape(text) + '</div>',
        historyText: 'Word count = ' + count
      };
    }
  };

  const textCharCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(count char|hitung karakter|character count|jumlah karakter)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: count characters: hello');

      return {
        type: 'success',
        module: 'Text Tools',
        html:
          '<div class="jarvis-cc-line">Character Counter</div>' +
          '<div class="jarvis-cc-stats-grid">' +
          '<div class="jarvis-cc-stat"><span>With Spaces</span><strong>' + text.length + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Without Spaces</span><strong>' + text.replace(/\s+/g, '').length + '</strong></div>' +
          '</div>',
        historyText: 'Char count = ' + text.length
      };
    }
  };

  const textUpperCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(uppercase|kapital|huruf besar)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: uppercase: jarvis');

      return {
        type: 'success',
        module: 'Text Tools',
        html: '<div class="jarvis-cc-line">Uppercase</div><div class="jarvis-cc-text-output">' + ccEscape(text.toUpperCase()) + '</div>',
        historyText: 'Uppercase'
      };
    }
  };

  const textLowerCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(lowercase|huruf kecil)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: lowercase: JARVIS');

      return {
        type: 'success',
        module: 'Text Tools',
        html: '<div class="jarvis-cc-line">Lowercase</div><div class="jarvis-cc-text-output">' + ccEscape(text.toLowerCase()) + '</div>',
        historyText: 'Lowercase'
      };
    }
  };

  const textRemoveWhitespaceCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(remove whitespace|hapus spasi)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: remove whitespace: a b c');

      return {
        type: 'success',
        module: 'Text Tools',
        html: '<div class="jarvis-cc-line">Remove Whitespace</div><div class="jarvis-cc-text-output">' + ccEscape(text.replace(/\s+/g, '')) + '</div>',
        historyText: 'Remove whitespace'
      };
    }
  };

  const textAnalyzeCmd = {
    category: 'Text Tools',
    match(normalized) {
      return /(analyze text|analisis teks|text analyzer)/.test(normalized);
    },
    handle(normalized, raw) {
      const text = ccExtractText(raw);
      if (!text) throw new Error('Teks kosong. Contoh: analyze text: JARVIS adalah assistant.');

      const words = text.trim().split(/\s+/).filter(Boolean);
      const chars = text.length;
      const charsNoSpaces = text.replace(/\s+/g, '').length;
      const sentences = text.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      const uniqueWords = new Set(words.map(function (w) { return w.toLowerCase(); }));

      let longest = '';
      words.forEach(function (w) {
        if (w.length > longest.length) longest = w;
      });

      return {
        type: 'success',
        module: 'Text Tools',
        html:
          '<div class="jarvis-cc-line">Text Analyzer</div>' +
          '<div class="jarvis-cc-stats-grid">' +
          '<div class="jarvis-cc-stat"><span>Words</span><strong>' + words.length + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Unique Words</span><strong>' + uniqueWords.size + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Characters</span><strong>' + chars + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>No Spaces</span><strong>' + charsNoSpaces + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Sentences</span><strong>' + sentences.length + '</strong></div>' +
          '<div class="jarvis-cc-stat"><span>Longest Word</span><strong>' + ccEscape(longest || '-') + '</strong></div>' +
          '</div>',
        historyText: 'Text analyzed'
      };
    }
  };

  // ==========================================
  // CALCULATOR COMMAND
  // ==========================================
  const calculatorCmd = {
    category: 'Calculator',
    match(normalized, raw) {
      const expr = ccExtractExpression(raw);
      return /[0-9]/.test(expr) && /[\+\-\*\/\^\(\)]|\b(sqrt|sin|cos|tan|log|ln|abs|pi|e)\b/.test(expr);
    },
    handle(normalized, raw) {
      const expr = ccExtractExpression(raw);
      const value = safeMathEval(expr);

      const pretty = expr
        .replace(/\*\*/g, '^')
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/-/g, ' - ')
        .replace(/\s+/g, ' ')
        .trim();

      return {
        type: 'success',
        module: 'Calculator',
        html:
          '<div class="jarvis-cc-sci-expr">Expression: ' + ccEscape(pretty) + '</div>' +
          '<div class="jarvis-cc-result">Result = <strong>' + ccFormatNumber(value) + '</strong></div>',
        historyText: pretty + ' = ' + ccFormatNumber(value),
        contextValue: value
      };
    }
  };

  // ==========================================
  // ROUTER
  // ==========================================
  const CC4_COMMANDS = [
    helpCmd,
    clearHistoryCmd,
    deleteHistoryCmd,
    searchHistoryCmd,
    historyCmd,
    clearOutputCmd,
    noteDeleteCmd,
    noteEditCmd,
    noteSearchCmd,
    noteShowCmd,
    noteCreateCmd,
    geoDistanceCmd,
    geoMidpointCmd,
    converterCmd,
    statsCmd,
    textWordCmd,
    textCharCmd,
    textUpperCmd,
    textLowerCmd,
    textRemoveWhitespaceCmd,
    textAnalyzeCmd,
    calculatorCmd
  ];

  function ccRoute(resolvedText, originalRaw) {
    const normalized = ccNormalize(resolvedText);

    for (const cmd of CC4_COMMANDS) {
      let matched = false;

      try {
        matched = cmd.match(normalized, resolvedText);
      } catch (err) {
        matched = false;
      }

      if (matched) {
        try {
          return cmd.handle(normalized, resolvedText, originalRaw);
        } catch (err) {
          return ccError(err.message || 'Terjadi kesalahan pada modul.', cmd.category || 'System');
        }
      }
    }

    return {
      type: 'error',
      module: 'Fallback',
      html:
        '<div class="jarvis-cc-line">I don\'t understand that command yet.</div>' +
        '<ul class="jarvis-cc-list">' +
        '<li><code>create note: meeting jam 9</code></li>' +
        '<li><code>show notes</code></li>' +
        '<li><code>calculate 25 * 8</code></li>' +
        '<li><code>divide it by 5</code></li>' +
        '<li><code>convert 100 km to miles</code></li>' +
        '<li><code>history</code></li>' +
        '</ul>',
      historyText: 'Unknown: ' + originalRaw
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ccInit);
  } else {
    ccInit();
  }
})();


(function () {
  'use strict';

  if (window.__JARVIS_CC_PHASE5B__) return;
  window.__JARVIS_CC_PHASE5B__ = true;

  let ccVoiceRecognition = null;
  let ccVoiceListening = false;

  function ccVoiceSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function ccShowVoiceMessage(message, type) {
    const panel = document.getElementById('jarvis-cc-panel');
    const output = document.getElementById('jarvis-cc-output');

    if (panel && output) {
      panel.classList.remove('jarvis-cc-hidden');

      const cls = type === 'error' ? 'error' : 'info';

      output.innerHTML =
        '<div class="jarvis-cc-message ' + cls + '">' +
        message +
        '</div>';

      return;
    }

    alert(message);
  }

  function ccUpdateMicState() {
    const mic = document.getElementById('jarvis-cc-mic');
    if (!mic) return;

    mic.classList.toggle('listening', ccVoiceListening);
    mic.classList.toggle('disabled', !ccVoiceSupported());

    if (!ccVoiceSupported()) {
      mic.title = 'Voice input is not supported in this browser.';
    } else {
      mic.title = ccVoiceListening ? 'Stop voice input' : 'Voice input';
    }
  }

  function ccRunCommandFromInput() {
    const send = document.getElementById('jarvis-cc-send');
    const input = document.getElementById('jarvis-cc-input');

    if (send && input && input.value.trim()) {
      send.click();
    }
  }

  function ccToggleVoiceInput() {
    if (!ccVoiceSupported()) {
      ccShowVoiceMessage('Voice input is not supported in this browser.', 'error');
      return;
    }

    if (ccVoiceListening && ccVoiceRecognition) {
      ccVoiceRecognition.stop();
      return;
    }

    const input = document.getElementById('jarvis-cc-input');
    if (!input) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    try {
      ccVoiceRecognition = new SpeechRecognition();
    } catch (err) {
      ccShowVoiceMessage('Voice input failed to initialize.', 'error');
      return;
    }

    ccVoiceRecognition.lang = 'id-ID';
    ccVoiceRecognition.continuous = false;
    ccVoiceRecognition.interimResults = false;
    ccVoiceRecognition.maxAlternatives = 1;

    ccVoiceListening = true;
    ccUpdateMicState();

    ccVoiceRecognition.onresult = function (event) {
      const transcript = event.results[0][0].transcript;
      input.value = transcript;

      setTimeout(ccRunCommandFromInput, 120);
    };

    ccVoiceRecognition.onerror = function (event) {
      let message = 'Voice input error.';

      if (event.error === 'not-allowed') {
        message = 'Microphone access denied. Please allow microphone permission.';
      } else if (event.error === 'no-speech') {
        message = 'No speech detected. Try again.';
      } else if (event.error === 'network') {
        message = 'Voice input network error.';
      } else if (event.error === 'audio-capture') {
        message = 'No microphone found.';
      }

      ccShowVoiceMessage(message, 'error');
    };

    ccVoiceRecognition.onend = function () {
      ccVoiceListening = false;
      ccVoiceRecognition = null;
      ccUpdateMicState();
    };

    try {
      ccVoiceRecognition.start();
    } catch (err) {
      ccVoiceListening = false;
      ccVoiceRecognition = null;
      ccUpdateMicState();
      ccShowVoiceMessage('Voice input failed to start.', 'error');
    }
  }

  function ccInjectMicButton() {
    const input = document.getElementById('jarvis-cc-input');

    if (!input) return false;

    if (document.getElementById('jarvis-cc-mic')) {
      ccUpdateMicState();
      return true;
    }

    const bar = input.closest('.jarvis-cc-bar') || input.parentElement;
    if (!bar) return false;

    const mic = document.createElement('button');
    mic.type = 'button';
    mic.id = 'jarvis-cc-mic';
    mic.innerHTML = '🎤';
    mic.addEventListener('click', ccToggleVoiceInput);

    const send = document.getElementById('jarvis-cc-send');

    if (send && send.parentElement === bar) {
      bar.insertBefore(mic, send);
    } else {
      bar.appendChild(mic);
    }

    ccUpdateMicState();

    return true;
  }

  function ccInitVoicePhase() {
    if (ccInjectMicButton()) return;

    const observer = new MutationObserver(function () {
      if (ccInjectMicButton()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ccInitVoicePhase);
  } else {
    ccInitVoicePhase();
  }
})();


(function () {
  'use strict';

  if (window.__JARVIS_CC_PHASE5C__) return;
  window.__JARVIS_CC_PHASE5C__ = true;

  const CC5C_SETTINGS_KEY = 'jarvis_cc_settings';
  const CC5C_HISTORY_KEY = 'jarvis_cc_history';

  const CC5C_ACCENTS = {
    cyan: '#00e5ff',
    blue: '#3b82f6',
    green: '#22c55e',
    purple: '#a855f7',
    amber: '#f59e0b'
  };

  let cc5cAudio = null;

  let cc5cSettings = {
    theme: 'dark',
    accent: 'cyan',
    animation: true,
    sound: false,
    voiceInput: true
  };

  function cc5cLoadSettings() {
    try {
      const raw = localStorage.getItem(CC5C_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        for (const key in cc5cSettings) {
          if (typeof parsed[key] !== 'undefined') {
            cc5cSettings[key] = parsed[key];
          }
        }
      }
    } catch (err) {
      // use default settings
    }
  }

  function cc5cSaveSettings() {
    try {
      localStorage.setItem(CC5C_SETTINGS_KEY, JSON.stringify(cc5cSettings));
    } catch (err) {
      // storage unavailable
    }
  }

  function cc5cApplySettings() {
    const root = document.documentElement;

    root.setAttribute('data-jarvis-theme', cc5cSettings.theme === 'light' ? 'light' : 'dark');
    root.style.setProperty('--jarvis-accent', CC5C_ACCENTS[cc5cSettings.accent] || CC5C_ACCENTS.cyan);
    root.classList.toggle('jarvis-cc-no-anim', !cc5cSettings.animation);

    const mic = document.getElementById('jarvis-cc-mic');
    if (mic) {
      mic.style.display = cc5cSettings.voiceInput ? '' : 'none';
    }
  }

  function cc5cBeep() {
    if (!cc5cSettings.sound) return;

    try {
      if (!cc5cAudio) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        cc5cAudio = new AudioCtx();
      }

      if (cc5cAudio.state === 'suspended') {
        cc5cAudio.resume();
      }

      const osc = cc5cAudio.createOscillator();
      const gain = cc5cAudio.createGain();

      osc.type = 'sine';
      osc.frequency.value = 650;
      gain.gain.value = 0.04;

      osc.connect(gain);
      gain.connect(cc5cAudio.destination);

      osc.start();
      osc.stop(cc5cAudio.currentTime + 0.08);
    } catch (err) {
      // audio unavailable
    }
  }

  function cc5cBuildUI() {
    if (document.getElementById('jarvis-cc-phase5c-root')) return;

    const root = document.createElement('div');
    root.id = 'jarvis-cc-phase5c-root';

    root.innerHTML = `
      <div id="jarvis-cc-settings-panel" class="jarvis-cc-p5c-panel jarvis-cc-hidden">
        <div class="jarvis-cc-p5c-header">
          <span>JARVIS SETTINGS</span>
          <button id="jarvis-cc-settings-close" type="button" class="jarvis-cc-p5c-close">✕</button>
        </div>
        <div class="jarvis-cc-p5c-body">
          <div class="jarvis-cc-p5c-row">
            <label>Theme</label>
            <select id="jarvis-set-theme">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div class="jarvis-cc-p5c-row">
            <label>Accent Color</label>
            <select id="jarvis-set-accent">
              <option value="cyan">Cyan</option>
              <option value="blue">Blue</option>
              <option value="green">Green</option>
              <option value="purple">Purple</option>
              <option value="amber">Amber</option>
            </select>
          </div>

          <div class="jarvis-cc-p5c-row">
            <label>Animation</label>
            <input type="checkbox" id="jarvis-set-animation">
          </div>

          <div class="jarvis-cc-p5c-row">
            <label>Sound</label>
            <input type="checkbox" id="jarvis-set-sound">
          </div>

          <div class="jarvis-cc-p5c-row">
            <label>Voice Input</label>
            <input type="checkbox" id="jarvis-set-voice">
          </div>

          <div class="jarvis-cc-p5c-actions">
            <button type="button" id="jarvis-set-clear-history">Clear History</button>
            <button type="button" id="jarvis-set-reset-app" class="danger">Reset Application</button>
          </div>
        </div>
      </div>

      <div id="jarvis-cc-status-panel" class="jarvis-cc-p5c-panel jarvis-cc-hidden">
        <div class="jarvis-cc-p5c-header">
          <span>SYSTEM STATUS</span>
          <button id="jarvis-cc-status-close" type="button" class="jarvis-cc-p5c-close">✕</button>
        </div>
        <div class="jarvis-cc-p5c-body">
          <div id="jarvis-cc-status-list"></div>
        </div>
      </div>
    `;

    document.body.appendChild(root);
    cc5cBindUI();
  }

  function cc5cBindUI() {
    const settingsClose = document.getElementById('jarvis-cc-settings-close');
    const statusClose = document.getElementById('jarvis-cc-status-close');

    if (settingsClose) {
      settingsClose.addEventListener('click', function () {
        document.getElementById('jarvis-cc-settings-panel').classList.add('jarvis-cc-hidden');
      });
    }

    if (statusClose) {
      statusClose.addEventListener('click', function () {
        document.getElementById('jarvis-cc-status-panel').classList.add('jarvis-cc-hidden');
      });
    }

    const themeSelect = document.getElementById('jarvis-set-theme');
    if (themeSelect) {
      themeSelect.addEventListener('change', function () {
        cc5cSetTheme(this.value);
      });
    }

    const accentSelect = document.getElementById('jarvis-set-accent');
    if (accentSelect) {
      accentSelect.addEventListener('change', function () {
        cc5cSetAccent(this.value);
      });
    }

    const animationCheck = document.getElementById('jarvis-set-animation');
    if (animationCheck) {
      animationCheck.addEventListener('change', function () {
        cc5cSetToggle('animation', this.checked, 'Animation');
      });
    }

    const soundCheck = document.getElementById('jarvis-set-sound');
    if (soundCheck) {
      soundCheck.addEventListener('change', function () {
        cc5cSetToggle('sound', this.checked, 'Sound');
      });
    }

    const voiceCheck = document.getElementById('jarvis-set-voice');
    if (voiceCheck) {
      voiceCheck.addEventListener('change', function () {
        cc5cSetToggle('voiceInput', this.checked, 'Voice input');
      });
    }

    const clearBtn = document.getElementById('jarvis-set-clear-history');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        cc5cBeep();
        cc5cClearHistory();
      });
    }

    const resetBtn = document.getElementById('jarvis-set-reset-app');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        cc5cBeep();
        cc5cResetApplication();
      });
    }
  }

  function cc5cSyncControls() {
    const themeSelect = document.getElementById('jarvis-set-theme');
    if (themeSelect) themeSelect.value = cc5cSettings.theme;

    const accentSelect = document.getElementById('jarvis-set-accent');
    if (accentSelect) accentSelect.value = cc5cSettings.accent;

    const animationCheck = document.getElementById('jarvis-set-animation');
    if (animationCheck) animationCheck.checked = !!cc5cSettings.animation;

    const soundCheck = document.getElementById('jarvis-set-sound');
    if (soundCheck) soundCheck.checked = !!cc5cSettings.sound;

    const voiceCheck = document.getElementById('jarvis-set-voice');
    if (voiceCheck) voiceCheck.checked = !!cc5cSettings.voiceInput;
  }

  function cc5cClosePanels() {
    const settingsPanel = document.getElementById('jarvis-cc-settings-panel');
    const statusPanel = document.getElementById('jarvis-cc-status-panel');

    if (settingsPanel) settingsPanel.classList.add('jarvis-cc-hidden');
    if (statusPanel) statusPanel.classList.add('jarvis-cc-hidden');
  }

  function cc5cOpenSettings() {
    const statusPanel = document.getElementById('jarvis-cc-status-panel');
    const settingsPanel = document.getElementById('jarvis-cc-settings-panel');

    if (statusPanel) statusPanel.classList.add('jarvis-cc-hidden');

    if (settingsPanel) {
      settingsPanel.classList.remove('jarvis-cc-hidden');
      cc5cSyncControls();
    }
  }

  function cc5cOpenStatus() {
    const settingsPanel = document.getElementById('jarvis-cc-settings-panel');
    const statusPanel = document.getElementById('jarvis-cc-status-panel');

    if (settingsPanel) settingsPanel.classList.add('jarvis-cc-hidden');

    if (statusPanel) {
      cc5cRenderStatus();
      statusPanel.classList.remove('jarvis-cc-hidden');
    }
  }

  function cc5cToggleSettings() {
    const panel = document.getElementById('jarvis-cc-settings-panel');
    if (!panel) return;

    if (panel.classList.contains('jarvis-cc-hidden')) {
      cc5cOpenSettings();
    } else {
      panel.classList.add('jarvis-cc-hidden');
    }
  }

  function cc5cToggleStatus() {
    const panel = document.getElementById('jarvis-cc-status-panel');
    if (!panel) return;

    if (panel.classList.contains('jarvis-cc-hidden')) {
      cc5cOpenStatus();
    } else {
      panel.classList.add('jarvis-cc-hidden');
    }
  }

  function cc5cShowMessage(html, type) {
    const panel = document.getElementById('jarvis-cc-panel');
    const output = document.getElementById('jarvis-cc-output');

    if (!panel || !output) return;

    panel.classList.remove('jarvis-cc-hidden');

    const cls = type === 'error' ? 'error' : type === 'success' ? 'success' : 'info';

    output.innerHTML = '<div class="jarvis-cc-message ' + cls + '">' + html + '</div>';
    output.scrollTop = output.scrollHeight;
  }

  function cc5cAddHistory(input, module, result) {
    try {
      const raw = localStorage.getItem(CC5C_HISTORY_KEY);
      let history = raw ? JSON.parse(raw) : [];

      history.unshift({
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        input: input,
        module: module,
        result: result
      });

      if (history.length > 100) history.length = 100;

      localStorage.setItem(CC5C_HISTORY_KEY, JSON.stringify(history));
    } catch (err) {
      // storage unavailable
    }
  }

  function cc5cTestStorage() {
    try {
      const key = '__jarvis_cc_storage_test__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (err) {
      return false;
    }
  }

  function cc5cVoiceSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function cc5cRenderStatus() {
    const list = document.getElementById('jarvis-cc-status-list');
    if (!list) return;

    const coreOk = !!(
      document.getElementById('jarvis-cc-root') &&
      document.getElementById('jarvis-cc-input')
    );

    const parserOk = !!(
      coreOk ||
      window.__JARVIS_CC_PHASE3__ ||
      window.__JARVIS_CC_PHASE4__
    );

    const moduleOk = !!(
      window.__JARVIS_CC_PHASE3__ ||
      window.__JARVIS_CC_PHASE4__ ||
      typeof window.CONVERTER_SYSTEM !== 'undefined' ||
      typeof window.FEATURES !== 'undefined'
    );

    const storageOk = cc5cTestStorage();
    const voiceOk = cc5cVoiceSupported() && cc5cSettings.voiceInput;

    const checks = [
      { label: 'JARVIS Core', ok: coreOk },
      { label: 'Command Parser', ok: parserOk },
      { label: 'Module System', ok: moduleOk },
      { label: 'Local Storage', ok: storageOk },
      { label: 'Voice Engine', ok: voiceOk }
    ];

    list.innerHTML = checks.map(function (item) {
      return (
        '<div class="jarvis-cc-status-item">' +
        '<span class="jarvis-cc-status-dot ' + (item.ok ? 'online' : 'offline') + '"></span>' +
        '<span>' + item.label + '</span>' +
        '<strong>' + (item.ok ? 'ONLINE' : 'OFFLINE') + '</strong>' +
        '</div>'
      );
    }).join('');
  }

  function cc5cSetTheme(theme) {
    cc5cSettings.theme = theme === 'light' ? 'light' : 'dark';
    cc5cSaveSettings();
    cc5cApplySettings();
    cc5cSyncControls();
    cc5cShowMessage('Theme set to <strong>' + cc5cSettings.theme + '</strong>.', 'success');
  }

  function cc5cSetAccent(accent) {
    if (!CC5C_ACCENTS[accent]) accent = 'cyan';

    cc5cSettings.accent = accent;
    cc5cSaveSettings();
    cc5cApplySettings();
    cc5cSyncControls();
    cc5cShowMessage('Accent color set to <strong>' + accent + '</strong>.', 'success');
  }

  function cc5cSetToggle(key, value, label) {
    cc5cSettings[key] = !!value;
    cc5cSaveSettings();
    cc5cApplySettings();
    cc5cSyncControls();

    if (key === 'voiceInput' && value && !cc5cVoiceSupported()) {
      cc5cShowMessage('Voice input enabled, but this browser does not support it.', 'error');
      return;
    }

    cc5cShowMessage(label + ' has been <strong>' + (value ? 'enabled' : 'disabled') + '</strong>.', 'success');

    if (key === 'sound' && value) {
      cc5cBeep();
    }
  }

  function cc5cClearHistory() {
    if (!confirm('Clear all history and reload JARVIS?')) {
      cc5cShowMessage('Clear history canceled.', 'info');
      return;
    }

    try {
      localStorage.removeItem(CC5C_HISTORY_KEY);
      localStorage.removeItem('jarvis_history');
      localStorage.removeItem('root_history');
    } catch (err) {
      // storage unavailable
    }

    cc5cShowMessage('History cleared. Reloading...', 'success');

    setTimeout(function () {
      location.reload();
    }, 600);
  }

  function cc5cResetApplication() {
    if (!confirm('Reset application? This will remove JARVIS data from localStorage and reload the page.')) {
      cc5cShowMessage('Reset canceled.', 'info');
      return;
    }

    try {
      const keysToRemove = [];

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (/^jarvis/i.test(key)) {
          keysToRemove.push(key);
        }
      }

      keysToRemove.forEach(function (key) {
        localStorage.removeItem(key);
      });
    } catch (err) {
      // storage unavailable
    }

    cc5cShowMessage('Application reset. Reloading...', 'success');

    setTimeout(function () {
      location.reload();
    }, 600);
  }

  const CC5C_COMMANDS = [
    {
      match: /^(settings|pengaturan|setting|open settings)$/i,
      history: 'Settings opened',
      run: function () {
        cc5cOpenSettings();
        cc5cShowMessage('Settings panel opened.', 'info');
      }
    },
    {
      match: /^(system status|status|status sistem|open status)$/i,
      history: 'System status opened',
      run: function () {
        cc5cOpenStatus();
        cc5cShowMessage('System status updated.', 'info');
      }
    },
    {
      match: /^(clear|hapus|reset)\s+(all\s+)?(history|riwayat)$/i,
      history: 'Clear history',
      noHistory: true,
      run: function () {
        cc5cClearHistory();
      }
    },
    {
      match: /^(reset|factory reset|reset application|reset aplikasi)$/i,
      history: 'Reset application',
      noHistory: true,
      run: function () {
        cc5cResetApplication();
      }
    },
    {
      match: /^theme\s+(dark|light)$/i,
      history: 'Theme changed',
      run: function (raw) {
        const m = raw.toLowerCase().match(/dark|light/);
        cc5cSetTheme(m ? m[0] : 'dark');
      }
    },
    {
      match: /^accent\s+(cyan|blue|green|purple|amber)$/i,
      history: 'Accent changed',
      run: function (raw) {
        const m = raw.toLowerCase().match(/cyan|blue|green|purple|amber/);
        cc5cSetAccent(m ? m[0] : 'cyan');
      }
    },
    {
      match: /^(animation|animasi)\s+(on|off|enable|disable|aktif|mati|true|false)$/i,
      history: 'Animation setting changed',
      run: function (raw) {
        const value = /on|enable|aktif|true/i.test(raw);
        cc5cSetToggle('animation', value, 'Animation');
      }
    },
    {
      match: /^(sound|suara)\s+(on|off|enable|disable|aktif|mati|true|false)$/i,
      history: 'Sound setting changed',
      run: function (raw) {
        const value = /on|enable|aktif|true/i.test(raw);
        cc5cSetToggle('sound', value, 'Sound');
      }
    },
    {
      match: /^(voice|mic|voice input|input suara)\s+(on|off|enable|disable|aktif|mati|true|false)$/i,
      history: 'Voice input setting changed',
      run: function (raw) {
        const value = /on|enable|aktif|true/i.test(raw);
        cc5cSetToggle('voiceInput', value, 'Voice input');
      }
    }
  ];

  function cc5cMatchCommand(raw) {
    for (const cmd of CC5C_COMMANDS) {
      if (cmd.match.test(raw)) return cmd;
    }
    return null;
  }

  document.addEventListener('keydown', function (event) {
    const target = event.target;

    if (!target || target.id !== 'jarvis-cc-input') return;
    if (event.key !== 'Enter') return;

    const raw = target.value.trim();
    if (!raw) return;

    const cmd = cc5cMatchCommand(raw);

    if (cmd) {
      event.preventDefault();
      event.stopPropagation();

      if (typeof event.stopImmediatePropagation === 'function') {
        event.stopImmediatePropagation();
      }

      target.value = '';
      cc5cBeep();

      try {
        cmd.run(raw);
      } catch (err) {
        cc5cShowMessage('Settings error: ' + err.message, 'error');
      }

      if (!cmd.noHistory) {
        cc5cAddHistory(raw, 'Settings', cmd.history || 'Settings command');
      }
    } else if (cc5cSettings.sound) {
      cc5cBeep();
    }
  }, true);

  function cc5cInjectButtons() {
    const input = document.getElementById('jarvis-cc-input');
    if (!input) return false;

    const bar = input.closest('.jarvis-cc-bar') || input.parentElement;
    if (!bar) return false;

    if (!document.getElementById('jarvis-cc-status-btn')) {
      const statusBtn = document.createElement('button');
      statusBtn.type = 'button';
      statusBtn.id = 'jarvis-cc-status-btn';
      statusBtn.className = 'jarvis-cc-p5c-bar-btn';
      statusBtn.innerHTML = '📊';
      statusBtn.title = 'System Status';

      statusBtn.addEventListener('click', function () {
        cc5cBeep();
        cc5cToggleStatus();
      });

      bar.appendChild(statusBtn);
    }

    if (!document.getElementById('jarvis-cc-settings-btn')) {
      const settingsBtn = document.createElement('button');
      settingsBtn.type = 'button';
      settingsBtn.id = 'jarvis-cc-settings-btn';
      settingsBtn.className = 'jarvis-cc-p5c-bar-btn';
      settingsBtn.innerHTML = '⚙️';
      settingsBtn.title = 'Settings';

      settingsBtn.addEventListener('click', function () {
        cc5cBeep();
        cc5cToggleSettings();
      });

      bar.appendChild(settingsBtn);
    }

    return true;
  }

  function cc5cInit() {
    cc5cLoadSettings();
    cc5cBuildUI();
    cc5cApplySettings();

    if (cc5cInjectButtons()) return;

    const observer = new MutationObserver(function () {
      if (cc5cInjectButtons()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cc5cInit);
  } else {
    cc5cInit();
  }
})();


(function () {
  'use strict';

  if (window.__JARVIS_CC_PHASE6__) return;
  window.__JARVIS_CC_PHASE6__ = true;

  const CC6_SETTINGS_KEY = 'jarvis_ai_settings';

  const CC6_ALLOWED_INTENTS = [
    'calculator',
    'geometry_distance',
    'geometry_midpoint',
    'converter',
    'statistics',
    'notes_create',
    'notes_show',
    'text_word_count',
    'text_uppercase',
    'text_lowercase',
    'history',
    'help',
    'answer',
    'unknown'
  ];

  let cc6Settings = {
    enabled: false,
    model: 'qwen2.5:1.5b',
    endpoint: 'http://localhost:11434',
    timeout: 15000
  };

  let cc6Busy = false;
  let cc6Bypass = false;

  window.JARVIS_AI_PLUGINS = window.JARVIS_AI_PLUGINS || [];

  // ==========================================
  // UTILS
  // ==========================================
  function cc6LoadSettings() {
    try {
      const raw = localStorage.getItem(CC6_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.enabled === 'boolean') cc6Settings.enabled = parsed.enabled;
        if (typeof parsed.model === 'string' && parsed.model.trim()) cc6Settings.model = parsed.model.trim();
        if (typeof parsed.endpoint === 'string' && parsed.endpoint.trim()) cc6Settings.endpoint = parsed.endpoint.trim();
        if (typeof parsed.timeout === 'number' && parsed.timeout > 1000) cc6Settings.timeout = parsed.timeout;
      }
    } catch (err) {
      // gunakan default
    }
  }

  function cc6SaveSettings() {
    try {
      localStorage.setItem(CC6_SETTINGS_KEY, JSON.stringify(cc6Settings));
    } catch (err) {
      // storage unavailable
    }
  }

  function cc6Escape(text) {
    return String(text || '').replace(/[&<>"']/g, function (m) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[m];
    });
  }

  function cc6ShowMessage(html, type) {
    const panel = document.getElementById('jarvis-cc-panel');
    const output = document.getElementById('jarvis-cc-output');

    if (!panel || !output) return;

    panel.classList.remove('jarvis-cc-hidden');

    const cls = type === 'error' ? 'error' : type === 'success' ? 'success' : 'info';

    output.innerHTML = '<div class="jarvis-cc-message ' + cls + '">' + html + '</div>';
    output.scrollTop = output.scrollHeight;
  }

  function cc6ShowLoading(text) {
    cc6ShowMessage(
      '<div class="jarvis-cc-ai-loading">' +
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      'JARVIS AI sedang menganalisis: "' + cc6Escape(text) + '"' +
      '</div>',
      'info'
    );
  }

  function cc6UpdateButton() {
    const btn = document.getElementById('jarvis-cc-ai-btn');
    if (!btn) return;

    btn.classList.toggle('active', cc6Settings.enabled);
    btn.title = cc6Settings.enabled
      ? 'JARVIS AI: ON — klik untuk matikan'
      : 'JARVIS AI: OFF — klik untuk aktifkan';
  }

  // ==========================================
  // BUTTON INJECTION
  // ==========================================
  function cc6InjectButton() {
    const input = document.getElementById('jarvis-cc-input');
    if (!input) return false;

    if (document.getElementById('jarvis-cc-ai-btn')) {
      cc6UpdateButton();
      return true;
    }

    const bar = input.closest('.jarvis-cc-bar') || input.parentElement;
    if (!bar) return false;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'jarvis-cc-ai-btn';
    btn.className = 'jarvis-cc-p5c-bar-btn';
    btn.innerHTML = '🤖';

    btn.addEventListener('click', function () {
      cc6Toggle();
    });

    const send = document.getElementById('jarvis-cc-send');

    if (send && send.parentElement === bar) {
      bar.insertBefore(btn, send);
    } else {
      bar.appendChild(btn);
    }

    cc6UpdateButton();
    return true;
  }

  function cc6Init() {
    cc6LoadSettings();

    if (cc6InjectButton()) return;

    const observer = new MutationObserver(function () {
      if (cc6InjectButton()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // ==========================================
  // AI CONTROL COMMANDS
  // ==========================================
  function cc6MatchControl(raw) {
    const m = String(raw || '').trim().match(/^ai\s+(on|off|status|help|model)(?:\s+(.+))?$/i);
    if (!m) return null;

    const action = m[1].toLowerCase();
    const arg = (m[2] || '').trim();

    if (action === 'on') {
      return {
        run: function () {
          cc6Enable();
        }
      };
    }

    if (action === 'off') {
      return {
        run: function () {
          cc6Disable();
        }
      };
    }

    if (action === 'status') {
      return {
        run: function () {
          cc6Status();
        }
      };
    }

    if (action === 'help') {
      return {
        run: function () {
          cc6Help();
        }
      };
    }

    if (action === 'model') {
      return {
        run: function () {
          cc6SetModel(arg);
        }
      };
    }

    return null;
  }

  function cc6Enable() {
    cc6Settings.enabled = true;
    cc6SaveSettings();
    cc6UpdateButton();

    cc6ShowMessage(
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      'JARVIS AI mode <strong>ENABLED</strong>.<br><br>' +
      'Semua perintah akan dianalisis oleh AI terlebih dahulu.<br>' +
      'Gunakan <code>local: perintah</code> untuk bypass AI.',
      'success'
    );
  }

  function cc6Disable() {
    cc6Settings.enabled = false;
    cc6SaveSettings();
    cc6UpdateButton();

    cc6ShowMessage(
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      'JARVIS AI mode <strong>DISABLED</strong>.<br><br>' +
      'Command center kembali ke parser lokal.',
      'info'
    );
  }

  function cc6Toggle() {
    if (cc6Settings.enabled) {
      cc6Disable();
    } else {
      cc6Enable();
    }
  }

  function cc6SetModel(model) {
    if (!model) {
      cc6ShowMessage(
        '<span class="jarvis-cc-ai-badge">AI</span>' +
        'Model saat ini: <strong>' + cc6Escape(cc6Settings.model) + '</strong><br>' +
        'Ganti model: <code>ai model nama-model</code>',
        'info'
      );
      return;
    }

    if (!/^[a-z0-9._:-]+$/i.test(model)) {
      cc6ShowMessage(
        '<span class="jarvis-cc-ai-badge">AI</span>' +
        'Nama model tidak valid.',
        'error'
      );
      return;
    }

    cc6Settings.model = model;
    cc6SaveSettings();

    cc6ShowMessage(
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      'AI model diganti ke: <strong>' + cc6Escape(model) + '</strong>',
      'success'
    );
  }

  async function cc6Ping() {
    try {
      const controller = new AbortController();

      const timer = setTimeout(function () {
        controller.abort();
      }, 5000);

      const url = cc6Settings.endpoint.replace(/\/+$/, '') + '/api/tags';

      const res = await fetch(url, {
        method: 'GET',
        signal: controller.signal
      });

      clearTimeout(timer);

      return !!res.ok;
    } catch (err) {
      return false;
    }
  }

  async function cc6Status() {
    cc6ShowMessage(
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      'Checking AI engine...',
      'info'
    );

    const ok = await cc6Ping();

    const html =
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      '<strong>JARVIS AI STATUS</strong><br><br>' +
      'AI Mode: <strong>' + (cc6Settings.enabled ? 'ON' : 'OFF') + '</strong><br>' +
      'Model: <strong>' + cc6Escape(cc6Settings.model) + '</strong><br>' +
      'Endpoint: <strong>' + cc6Escape(cc6Settings.endpoint) + '</strong><br>' +
      'Ollama Engine: <strong>' + (ok ? 'ONLINE' : 'OFFLINE') + '</strong><br><br>' +
      (ok
        ? 'AI engine siap digunakan.'
        : 'Ollama tidak merespons. Jalankan <code>ollama serve</code>.');

    cc6ShowMessage(html, ok ? 'success' : 'error');
  }

  function cc6Help() {
    cc6ShowMessage(
      '<span class="jarvis-cc-ai-badge">AI</span>' +
      '<strong>Phase 6 AI Commands</strong><br><br>' +
      '<code>ai on</code> — aktifkan AI mode<br>' +
      '<code>ai off</code> — matikan AI mode<br>' +
      '<code>ai status</code> — cek status AI<br>' +
      '<code>ai model qwen2.5:1.5b</code> — ganti model<br>' +
      '<code>ai: pertanyaan</code> — paksa AI sekali jalan<br>' +
      '<code>local: calculate 25*8</code> — bypass AI<br><br>' +
      'Saat AI mode ON, semua perintah dianalisis oleh AI terlebih dahulu.',
      'info'
    );
  }

  // ==========================================
  // SYSTEM PROMPT
  // ==========================================
  function cc6BuildSystemPrompt() {
    return [
      'You are JARVIS intent parser.',
      'Your job is to convert user request into strict JSON only.',
      'Do not use markdown.',
      'Do not include explanations outside JSON.',
      'Do not create code.',
      'Do not execute anything.',
      '',
      'Return JSON with this schema:',
      '{',
      '  "understood": boolean,',
      '  "intent": string,',
      '  "parameters": object,',
      '  "reply": string',
      '}',
      '',
      'Allowed intents:',
      CC6_ALLOWED_INTENTS.join(', '),
      '',
      'Examples:',
      '',
      'User: hitung 25 kali 8',
      'Output:',
      '{"understood":true,"intent":"calculator","parameters":{"expression":"25*8"},"reply":"Menghitung 25 × 8."}',
      '',
      'User: hitung jarak dari (2,3) ke (8,9)',
      'Output:',
      '{"understood":true,"intent":"geometry_distance","parameters":{"pointA":[2,3],"pointB":[8,9]},"reply":"Menghitung jarak dua titik."}',
      '',
      'User: convert 100 km to miles',
      'Output:',
      '{"understood":true,"intent":"converter","parameters":{"value":100,"from":"km","to":"mile"},"reply":"Mengubah kilometer ke mile."}',
      '',
      'User: mean 70, 80, 90, 100',
      'Output:',
      '{"understood":true,"intent":"statistics","parameters":{"metric":"mean","data":[70,80,90,100]},"reply":"Menghitung mean."}',
      '',
      'User: buat note meeting jam 9',
      'Output:',
      '{"understood":true,"intent":"notes_create","parameters":{"content":"meeting jam 9"},"reply":"Note dibuat."}',
      '',
      'User: buatkan saya kopi',
      'Output:',
      '{"understood":false,"intent":"unknown","parameters":{},"reply":"I don\'t have a coffee module yet."}'
    ].join('\n');
  }

  // ==========================================
  // AI RESPONSE PARSER
  // ==========================================
  function cc6ExtractJson(content) {
    if (!content) return null;

    let s = String(content).trim();

    try {
      return JSON.parse(s);
    } catch (err) {
  
    }

    s = s.replace(/```json/gi, '').replace(/```/g, '').trim();

    try {
      return JSON.parse(s);
    } catch (err) {
    
    }

    const m = s.match(/\{[\s\S]*\}/);

    if (m) {
      try {
        return JSON.parse(m[0]);
      } catch (err) {
        return null;
      }
    }

    return null;
  }

  function cc6ParseAI(content) {
    const obj = cc6ExtractJson(content);

    if (!obj || typeof obj !== 'object') return null;

    const intent = CC6_ALLOWED_INTENTS.includes(obj.intent) ? obj.intent : 'unknown';

    return {
      understood: !!obj.understood,
      intent: intent,
      parameters: (obj.parameters && typeof obj.parameters === 'object') ? obj.parameters : {},
      reply: typeof obj.reply === 'string' ? obj.reply.slice(0, 1000) : ''
    };
  }

  // ==========================================
  // SAFE VALUE SANITIZER
  // ==========================================
  function cc6SanitizeExpression(expr) {
    let s = String(expr || '').toLowerCase().replace(/\s+/g, '');

    if (!s) return null;

    s = s
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/,/g, '.')
      .replace(/\*\*/g, '^');

    const allowedWords = ['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'abs', 'pi', 'e'];
    const words = s.match(/[a-z]+/g) || [];

    for (const w of words) {
      if (!allowedWords.includes(w)) {
        return null;
      }
    }

    if (!/^[0-9+\-*\/().^a-z]+$/.test(s)) {
      return null;
    }

    if (!/[0-9]/.test(s)) {
      return null;
    }

    return s;
  }

  function cc6NumberArray(value) {
    if (Array.isArray(value)) {
      const nums = value
        .map(function (v) {
          return parseFloat(v);
        })
        .filter(function (v) {
          return isFinite(v);
        });

      return nums.length ? nums : null;
    }

    if (typeof value === 'string') {
      const nums = value
        .replace(/[()[\]]/g, '')
        .split(/[,\s]+/)
        .map(function (v) {
          return parseFloat(v);
        })
        .filter(function (v) {
          return isFinite(v);
        });

      return nums.length ? nums : null;
    }

    return null;
  }

  function cc6CleanText(value, max) {
    max = max || 500;

    return String(value || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, max);
  }

  function cc6CleanUnit(value) {
    return String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9°%/²³\s-]/g, '')
      .slice(0, 40);
  }

  // ==========================================
  // INTENT TO LOCAL COMMAND MAPPER
  // ==========================================
  function cc6BuildCommand(ai, originalText) {
    const p = ai.parameters || {};

    switch (ai.intent) {
      case 'calculator': {
        const expr = cc6SanitizeExpression(p.expression || p.expr || originalText);
        if (!expr) return null;
        return 'calculate ' + expr;
      }

      case 'geometry_distance': {
        const a = cc6NumberArray(p.pointA || p.a);
        const b = cc6NumberArray(p.pointB || p.b);

        if (!a || !b) return null;

        return 'hitung jarak dari (' + a.join(',') + ') ke (' + b.join(',') + ')';
      }

      case 'geometry_midpoint': {
        const a = cc6NumberArray(p.pointA || p.a);
        const b = cc6NumberArray(p.pointB || p.b);

        if (!a || !b) return null;

        return 'titik tengah (' + a.join(',') + ') dan (' + b.join(',') + ')';
      }

      case 'converter': {
        const value = parseFloat(p.value);

        if (!isFinite(value)) return null;

        const from = cc6CleanUnit(p.from);
        const to = cc6CleanUnit(p.to);

        if (!from || !to) return null;

        return 'convert ' + value + ' ' + from + ' to ' + to;
      }

      case 'statistics': {
        const data = cc6NumberArray(p.data || p.values || p.numbers);

        if (!data || data.length < 2) return null;

        const metricRaw = String(p.metric || 'mean').toLowerCase();

        const allowedMetrics = [
          'mean',
          'median',
          'mode',
          'range',
          'variance',
          'standard deviation'
        ];

        const metric = allowedMetrics.includes(metricRaw) ? metricRaw : 'mean';

        return metric + ' ' + data.join(', ');
      }

      case 'notes_create': {
        const content = cc6CleanText(p.content || p.text || originalText);

        if (!content) return null;

        return 'create note: ' + content;
      }

      case 'notes_show': {
        return 'show notes';
      }

      case 'text_word_count': {
        const text = cc6CleanText(p.text || originalText);

        if (!text) return null;

        return 'count words: ' + text;
      }

      case 'text_uppercase': {
        const text = cc6CleanText(p.text || originalText);

        if (!text) return null;

        return 'uppercase: ' + text;
      }

      case 'text_lowercase': {
        const text = cc6CleanText(p.text || originalText);

        if (!text) return null;

        return 'lowercase: ' + text;
      }

      case 'history': {
        return 'history';
      }

      case 'help': {
        return 'help';
      }

      default:
        return null;
    }
  }

  // ==========================================
  // RUN LOCAL COMMAND SAFELY
  // ==========================================
  function cc6RunLocalCommand(cmd) {
    const input = document.getElementById('jarvis-cc-input');
    const send = document.getElementById('jarvis-cc-send');

    if (!input || !send) {
      cc6ShowMessage('Command center tidak ditemukan.', 'error');
      return;
    }

    cc6Bypass = true;
    input.value = cmd;

    try {
      send.click();
    } finally {
      setTimeout(function () {
        cc6Bypass = false;
      }, 0);
    }
  }

  // ==========================================
  // OLLAMA REQUEST
  // ==========================================
  async function cc6AskOllama(text) {
    const url = cc6Settings.endpoint.replace(/\/+$/, '') + '/api/chat';

    const controller = new AbortController();

    const timer = setTimeout(function () {
      controller.abort();
    }, cc6Settings.timeout || 15000);

    let res;

    try {
      res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: cc6Settings.model,
          messages: [
            {
              role: 'system',
              content: cc6BuildSystemPrompt()
            },
            {
              role: 'user',
              content: text
            }
          ],
          stream: false,
          options: {
            temperature: 0
          }
        })
      });
    } catch (err) {
      clearTimeout(timer);

      if (err && err.name === 'AbortError') {
        throw new Error('AI request timeout.');
      }

      throw new Error('Tidak bisa terhubung ke Ollama.');
    }

    clearTimeout(timer);

    if (!res.ok) {
      throw new Error('Ollama HTTP error: ' + res.status);
    }

    const data = await res.json();

    const content = (data && data.message && data.message.content) || '';

    return cc6ParseAI(content);
  }

  // ==========================================
  // PLUGIN ARCHITECTURE
  // ==========================================
  window.JarvisAI = {
    enable: function () {
      cc6Enable();
    },

    disable: function () {
      cc6Disable();
    },

    toggle: function () {
      cc6Toggle();
    },

    status: function () {
      cc6Status();
    },

    setModel: function (model) {
      cc6SetModel(model);
    },

    ask: async function (text) {
      return await cc6AskOllama(text);
    },

    registerPlugin: function (plugin) {
      if (!plugin) return;

      if (typeof plugin.match !== 'function') return;
      if (typeof plugin.handle !== 'function') return;

      window.JARVIS_AI_PLUGINS.push(plugin);
    }
  };

  // ==========================================
  // MAIN AI PROCESS
  // ==========================================
  async function cc6ProcessAI(text) {
    if (cc6Busy) {
      cc6ShowMessage(
        '<span class="jarvis-cc-ai-badge">AI</span>' +
        'AI masih memproses perintah sebelumnya.',
        'info'
      );
      return;
    }

    cc6Busy = true;
    cc6ShowLoading(text);

    try {
   
      for (const plugin of window.JARVIS_AI_PLUGINS) {
        try {
          if (plugin.match(text)) {
            const result = await plugin.handle(text);

            if (result && result.command) {
              cc6RunLocalCommand(result.command);
              return;
            }

            if (result && result.html) {
              cc6ShowMessage(result.html, result.type || 'info');
              return;
            }
          }
        } catch (err) {
       
        }
      }

      const ai = await cc6AskOllama(text);

      if (!ai) {
        cc6ShowMessage(
          '<span class="jarvis-cc-ai-badge">AI</span>' +
          'AI response tidak valid. Pastikan model Ollama mendukung JSON output.',
          'error'
        );
        return;
      }

      const localCommand = cc6BuildCommand(ai, text);

      if (localCommand) {
        cc6RunLocalCommand(localCommand);
        return;
      }

      if (ai.reply) {
        cc6ShowMessage(
          '<span class="jarvis-cc-ai-badge">AI</span>' +
          cc6Escape(ai.reply).replace(/\n/g, '<br>'),
          ai.understood ? 'info' : 'error'
        );
        return;
      }

      cc6ShowMessage(
        '<span class="jarvis-cc-ai-badge">AI</span>' +
        'AI tidak memahami perintah ini.',
        'error'
      );
    } catch (err) {
      cc6ShowMessage(
        '<span class="jarvis-cc-ai-badge">AI</span>' +
        'AI error: ' + cc6Escape(err.message || 'Unknown error') + '<br><br>' +
        'Pastikan Ollama berjalan:<br>' +
        '<code>ollama serve</code><br><br>' +
        'Dan model sudah ditarik:<br>' +
        '<code>ollama pull ' + cc6Escape(cc6Settings.model) + '</code>',
        'error'
      );
    } finally {
      cc6Busy = false;
    }
  }

  // ==========================================
  // INTERCEPT COMMAND INPUT
  // ==========================================
  function cc6TryHandle(raw) {
    const text = String(raw || '').trim();

    if (!text) return false;

    const lower = text.toLowerCase();

    // Bypass AI
    if (lower.startsWith('local:')) {
      const cmd = text.slice(6).trim();
      if (cmd) cc6RunLocalCommand(cmd);
      return true;
    }

    // AI control commands
    const control = cc6MatchControl(text);

    if (control) {
      control.run();
      return true;
    }

   
    if (!cc6Settings.enabled && !lower.startsWith('ai:')) {
      return false;
    }

    let aiText = text;

    if (lower.startsWith('ai:')) {
      aiText = text.slice(3).trim();
    }

    if (!aiText) {
      cc6Help();
      return true;
    }

    cc6ProcessAI(aiText);
    return true;
  }

  window.addEventListener('keydown', function (event) {
    if (cc6Bypass) return;
    if (event.key !== 'Enter') return;

    const target = event.target;

    if (!target || target.id !== 'jarvis-cc-input') return;

    const raw = target.value;

    if (!raw || !raw.trim()) return;

    if (cc6TryHandle(raw)) {
      event.preventDefault();
      event.stopPropagation();

      if (typeof event.stopImmediatePropagation === 'function') {
        event.stopImmediatePropagation();
      }

      target.value = '';
    }
  }, true);

  window.addEventListener('click', function (event) {
    if (cc6Bypass) return;

    const target = event.target;

    if (!target || typeof target.closest !== 'function') return;

    const sendBtn = target.closest('#jarvis-cc-send');

    if (!sendBtn) return;

    const input = document.getElementById('jarvis-cc-input');

    if (!input) return;

    const raw = input.value;

    if (!raw || !raw.trim()) return;

    if (cc6TryHandle(raw)) {
      event.preventDefault();
      event.stopPropagation();

      if (typeof event.stopImmediatePropagation === 'function') {
        event.stopImmediatePropagation();
      }

      input.value = '';
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cc6Init);
  } else {
    cc6Init();
  }
})();

// ==========================================
// ✅ ANTI-BUG GLOBAL: TAB DELEGATION (backup semua fitur bertab)
// ==========================================
if (!window.__JARVIS_TAB_DELEGATION__) {
    window.__JARVIS_TAB_DELEGATION__ = true;
    document.addEventListener('click', function (e) {
        const btn = (e.target.closest) ? e.target.closest('[data-tab]') : null;
        if (!btn || btn.hasAttribute('onclick')) return; // kalau ada onclick inline, biarkan dia yang kerja
        const tab = btn.dataset.tab;
        if (btn.classList.contains('matrix-tab-btn')) { if (typeof switchMatrixTab === 'function') switchMatrixTab(tab); }
        else if (btn.classList.contains('percent-tab-btn')) { if (typeof switchPercentTab === 'function') switchPercentTab(tab); }
        else if (btn.classList.contains('trig-tab-btn')) { if (typeof switchTrigTab === 'function') switchTrigTab(tab); }
        else if (btn.classList.contains('algebra-tab-btn')) { if (typeof switchAlgebraTab === 'function') switchAlgebraTab(tab); }
        else if (btn.classList.contains('calc-tab-btn')) { if (typeof switchCalcTab === 'function') switchCalcTab(tab); }
    });
}