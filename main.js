// Lista de 19 países participantes de las Américas
const PAISES_PRINCIPALES = [
  'Argentina',
  'Bolivia',
  'Brazil',
  'Canada',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Cuba',
  'Ecuador',
  'Guatemala',
  'Honduras',
  'Mexico',
  'Nicaragua',
  'Panama',
  'Paraguay',
  'Peru',
  'United States',
  'Uruguay',
  'Venezuela'
];

// Mapeo amigable de nombres (Inglés <-> Español)
const NOMBRES_ESP = {
  'Argentina': 'Argentina',
  'Bolivia': 'Bolivia',
  'Brazil': 'Brasil',
  'Canada': 'Canadá',
  'Chile': 'Chile',
  'Colombia': 'Colombia',
  'Costa Rica': 'Costa Rica',
  'Cuba': 'Cuba',
  'Ecuador': 'Ecuador',
  'Guatemala': 'Guatemala',
  'Honduras': 'Honduras',
  'Mexico': 'México',
  'Nicaragua': 'Nicaragua',
  'Panama': 'Panamá',
  'Paraguay': 'Paraguay',
  'Peru': 'Perú',
  'United States': 'Estados Unidos',
  'United States of America': 'Estados Unidos',
  'Uruguay': 'Uruguay',
  'Venezuela': 'Venezuela'
};

// Códigos ISO de dos letras para cargar banderas
const ISO_BANDERAS = {
  'Argentina': 'ar',
  'Bolivia': 'bo',
  'Brazil': 'br',
  'Canada': 'ca',
  'Chile': 'cl',
  'Colombia': 'co',
  'Costa Rica': 'cr',
  'Cuba': 'cu',
  'Ecuador': 'ec',
  'Guatemala': 'gt',
  'Honduras': 'hn',
  'Mexico': 'mx',
  'Nicaragua': 'ni',
  'Panama': 'pa',
  'Paraguay': 'py',
  'Peru': 'pe',
  'United States': 'us',
  'Uruguay': 'uy',
  'Venezuela': 've'
};

// Zonas Geográficas de las Américas clasificadas en las 3 macro-regiones
const ZONAS_GEOGRAFICAS = {
  'Canada': { zona: 'Norteamérica', color: '#ea580c', border: '#fdba74' },
  'United States': { zona: 'Norteamérica', color: '#f97316', border: '#fcd34d' },
  'Mexico': { zona: 'Norteamérica', color: '#c2410c', border: '#fb923c' },
  'Guatemala': { zona: 'Centroamérica y Caribe', color: '#16a34a', border: '#86efac' },
  'Honduras': { zona: 'Centroamérica y Caribe', color: '#15803d', border: '#4ade80' },
  'Nicaragua': { zona: 'Centroamérica y Caribe', color: '#059669', border: '#6ee7b7' },
  'Costa Rica': { zona: 'Centroamérica y Caribe', color: '#10b981', border: '#a7f3d0' },
  'Panama': { zona: 'Centroamérica y Caribe', color: '#047857', border: '#34d399' },
  'Cuba': { zona: 'Centroamérica y Caribe', color: '#65a30d', border: '#bef264' },
  'Colombia': { zona: 'Sudamérica', color: '#0284c7', border: '#7dd3fc' },
  'Venezuela': { zona: 'Sudamérica', color: '#0369a1', border: '#38bdf8' },
  'Ecuador': { zona: 'Sudamérica', color: '#0ea5e9', border: '#bae6fd' },
  'Peru': { zona: 'Sudamérica', color: '#0284c7', border: '#7dd3fc' },
  'Bolivia': { zona: 'Sudamérica', color: '#075985', border: '#38bdf8' },
  'Brazil': { zona: 'Sudamérica', color: '#1d4ed8', border: '#60a5fa' },
  'Chile': { zona: 'Sudamérica', color: '#2563eb', border: '#93c5fd' },
  'Argentina': { zona: 'Sudamérica', color: '#1e40af', border: '#3b82f6' },
  'Paraguay': { zona: 'Sudamérica', color: '#3b82f6', border: '#93c5fd' },
  'Uruguay': { zona: 'Sudamérica', color: '#1d4ed8', border: '#60a5fa' }
};

// Configuración de fuentes energéticas
const FUENTES_CONFIG = {
  'Renewables': { label: 'Renovables (Total)', color: '#10b981', type: 'macro' },
  'Fossil': { label: 'Fósiles (Total)', color: '#ef4444', type: 'macro' },
  'Solar': { label: 'Solar', color: '#f59e0b', type: 'individual', category: 'ren' },
  'Wind': { label: 'Eólica', color: '#06b6d4', type: 'individual', category: 'ren' },
  'Hydro': { label: 'Hidroeléctrica', color: '#3b82f6', type: 'individual', category: 'ren' },
  'Bioenergy': { label: 'Bioenergía', color: '#84cc16', type: 'individual', category: 'ren' },
  'Other renewables': { label: 'Otras Renovables', color: '#10b981', type: 'individual', category: 'ren' },
  'Coal': { label: 'Carbón', color: '#64748b', type: 'individual', category: 'fos' },
  'Gas': { label: 'Gas Natural', color: '#f97316', type: 'individual', category: 'fos' },
  'Other fossil': { label: 'Otros Fósiles', color: '#e11d48', type: 'individual', category: 'fos' }
};

// Función auxiliar para obtener la bandera en Base64
function obtenerBanderaSrc(countryName) {
  const iso = ISO_BANDERAS[countryName];
  if (iso && typeof FLAGS_BASE64 !== 'undefined' && FLAGS_BASE64[iso]) {
    return FLAGS_BASE64[iso];
  }
  return '';
}

// ==========================================
// CONEXIÓN DIRECTA A ARDUINO (Web Serial API)
// Envía comandos "P1,P2" para 2 Servomotores (Aerogeneradores)
// ==========================================
// CONTROL DE 2 ARDUINOS INDEPENDIENTES VÍA WEB SERIAL API
// Arduino 1: Turbina 1 (Tarjeta ArUco 0)
// Arduino 2: Turbina 2 (Tarjeta ArUco 1)
// ==========================================
let arduino1Port = null;
let arduino1Writer = null;
let arduino1UltimoComando = '';

let arduino2Port = null;
let arduino2Writer = null;
let arduino2UltimoComando = '';

let ranuraSeleccionActiva = 1; // 1 = País 1, 2 = País 2

const btnToggleCarreraDual = document.getElementById('btn-toggle-carrera-dual');
if (btnToggleCarreraDual) {
  btnToggleCarreraDual.addEventListener('click', () => {
    activarModoComparacionDual();
  });
}

if (pcSlot1) {
  pcSlot1.addEventListener('click', (e) => {
    if (e.target.id === 'btn-conectar-arduino-1') return;
    ranuraSeleccionActiva = 1;
    pcSlot1.style.borderColor = '#10b981';
    pcSlot2.style.borderColor = 'rgba(255, 255, 255, 0.1)';
  });
}

if (pcSlot2) {
  pcSlot2.addEventListener('click', (e) => {
    if (e.target.id === 'btn-conectar-arduino-2') return;
    ranuraSeleccionActiva = 2;
    pcSlot2.style.borderColor = '#06b6d4';
    pcSlot1.style.borderColor = 'rgba(255, 255, 255, 0.1)';
  });
}

const btnConectarArduino1 = document.getElementById('btn-conectar-arduino-1');
const btnConectarArduino2 = document.getElementById('btn-conectar-arduino-2');

if (btnConectarArduino1) {
  btnConectarArduino1.addEventListener('click', async () => {
    await conectarArduino1();
    if (arduino1Writer) {
      btnConectarArduino1.textContent = '✓ Arduino 1 Conectado';
      btnConectarArduino1.style.background = '#10b981';
      btnConectarArduino1.style.color = '#ffffff';
      verificarYNotificarArduinosAlCelular();
    }
  });
}

if (btnConectarArduino2) {
  btnConectarArduino2.addEventListener('click', async () => {
    await conectarArduino2();
    if (arduino2Writer) {
      btnConectarArduino2.textContent = '✓ Arduino 2 Conectado';
      btnConectarArduino2.style.background = '#06b6d4';
      btnConectarArduino2.style.color = '#ffffff';
      verificarYNotificarArduinosAlCelular();
    }
  });
}

function verificarYNotificarArduinosAlCelular() {
  if (arduino1Writer && arduino2Writer) {
    if (peerConnection && peerConnection.open) {
      peerConnection.send({ type: 'ARDUINOS_READY' });
      console.log("✓ Ambos Arduinos conectados. Notificación enviada al celular");
    }
  }
}

// Conexión limpia y directa de Arduino 1 (Sin alerts bloqueantes)
async function conectarArduino1() {
  if (!("serial" in navigator) || arduino1Writer) return;
  try {
    arduino1Port = await navigator.serial.requestPort();
    await arduino1Port.open({ baudRate: 9600 });
    const textEncoder1 = new TextEncoderStream();
    textEncoder1.readable.pipeTo(arduino1Port.writable);
    arduino1Writer = textEncoder1.writable.getWriter();
    console.log("✓ Arduino 1 (Turbina 1 - ArUco #0) conectado");
    await enviarComandoArduino1('STOP');
  } catch (err) {
    console.warn("Arduino 1 no seleccionado:", err);
  }
}

// Conexión limpia y directa de Arduino 2 (Sin alerts bloqueantes)
async function conectarArduino2() {
  if (!("serial" in navigator) || arduino2Writer) return;
  try {
    arduino2Port = await navigator.serial.requestPort();
    await arduino2Port.open({ baudRate: 9600 });
    const textEncoder2 = new TextEncoderStream();
    textEncoder2.readable.pipeTo(arduino2Port.writable);
    arduino2Writer = textEncoder2.writable.getWriter();
    console.log("✓ Arduino 2 (Turbina 2 - ArUco #1) conectado");
    await enviarComandoArduino2('STOP');
  } catch (err) {
    console.warn("Arduino 2 no seleccionado:", err);
  }
}

async function conectarArduinoAutomatico() {
  if (!("serial" in navigator)) return;
  if (!arduino1Writer) await conectarArduino1();
  if (!arduino2Writer) await conectarArduino2();
}

async function enviarComandoArduino1(cmd) {
  if (arduino1Writer && cmd !== arduino1UltimoComando) {
    try {
      arduino1UltimoComando = cmd;
      await arduino1Writer.write(cmd + '\n');
    } catch (err) {
      console.warn("Error enviando comando a Arduino 1:", err);
    }
  }
}

async function enviarComandoArduino2(cmd) {
  if (arduino2Writer && cmd !== arduino2UltimoComando) {
    try {
      arduino2UltimoComando = cmd;
      await arduino2Writer.write(cmd + '\n');
    } catch (err) {
      console.warn("Error enviando comando a Arduino 2:", err);
    }
  }
}

// Envío unificado compatible tanto para 2 Arduinos independientes como para 1 solo Arduino
async function enviarComandoArduino(cmd) {
  if (cmd === 'STOP') {
    await enviarComandoArduino1('STOP');
    await enviarComandoArduino2('STOP');
    return;
  }

  // Si viene "val1,val2" (ejemplo: "65,30")
  if (cmd.includes(',')) {
    const parts = cmd.split(',');
    await enviarComandoArduino1(parts[0]);
    await enviarComandoArduino2(parts[1]);
  } else {
    // Si viene un solo valor, lo mandamos a Arduino 1
    await enviarComandoArduino1(cmd);
  }
}

// Top 5 Transición
const TOP5_MAYOR = [
  { country: 'Nicaragua', start_year: 2000, end_year: 2024, start_share: 21.5, end_share: 62.4, diff: 40.9 },
  { country: 'Guatemala', start_year: 2000, end_year: 2024, start_share: 50.2, end_share: 68.3, diff: 18.2 },
  { country: 'Venezuela', start_year: 2000, end_year: 2024, start_share: 73.8, end_share: 91.1, diff: 17.4 },
  { country: 'Chile', start_year: 2000, end_year: 2025, start_share: 49.8, end_share: 66.4, diff: 16.5 },
  { country: 'United States', start_year: 2000, end_year: 2025, start_share: 9.2, end_share: 25.6, diff: 16.4 }
];

const TOP5_MENOR = [
  { country: 'Peru', start_year: 2000, end_year: 2025, start_share: 82.0, end_share: 63.6, diff: -18.3 },
  { country: 'Bolivia', start_year: 2000, end_year: 2025, start_share: 51.5, end_share: 36.1, diff: -15.4 },
  { country: 'Honduras', start_year: 2000, end_year: 2024, start_share: 61.8, end_share: 55.4, diff: -6.4 },
  { country: 'Cuba', start_year: 2000, end_year: 2024, start_share: 6.9, end_share: 4.0, diff: -2.8 },
  { country: 'Brazil', start_year: 2000, end_year: 2025, start_share: 89.5, end_share: 86.9, diff: -2.6 }
];

// Top 5 Generación
const TOP5_GIGANTES_GEN = [
  { country: 'United States', year: 2025, gen: 4519.8 },
  { country: 'Brazil', year: 2025, gen: 763.7 },
  { country: 'Canada', year: 2025, gen: 660.2 },
  { country: 'Mexico', year: 2025, gen: 389.7 },
  { country: 'Argentina', year: 2025, gen: 153.3 }
];

const TOP5_MENORES_GEN = [
  { country: 'Nicaragua', year: 2024, gen: 4.5 },
  { country: 'Costa Rica', year: 2025, gen: 11.8 },
  { country: 'Uruguay', year: 2025, gen: 12.0 },
  { country: 'Honduras', year: 2024, gen: 12.5 },
  { country: 'Panama', year: 2024, gen: 13.4 }
];

// Estado global
let energyData = {};
let selectedCountry = null;
let chartAnimationId = null;
let currentMetric = 'gen';
let isAudioEnabled = true;

// Estado modo comparativo
let compareCountry1 = null;
let compareCountry2 = null;
let compareAnimationId = null;
let peerInstance = null;
let peerConnection = null;

// Audio
let audioCtx = null;
let masterGain = null;
let baseCarrierOsc = null;
let carrierGain = null;
let smoothFreq = 220;
let targetFreq = 220;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.80, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function startSonification() {
  if (!isAudioEnabled) return;
  initAudio();
  if (!audioCtx || !masterGain) return;
  stopSonification();
  const now = audioCtx.currentTime;
  baseCarrierOsc = audioCtx.createOscillator();
  carrierGain = audioCtx.createGain();
  baseCarrierOsc.type = 'sine';
  baseCarrierOsc.frequency.setValueAtTime(smoothFreq, now);
  carrierGain.gain.setValueAtTime(0.001, now);
  carrierGain.gain.linearRampToValueAtTime(0.35, now + 0.12);
  baseCarrierOsc.connect(carrierGain);
  carrierGain.connect(masterGain);
  baseCarrierOsc.start(now);
}

function updateSonification(renewShare) {
  if (!isAudioEnabled || !audioCtx) return;
  const renRatio = Math.max(0, Math.min(1, (renewShare || 0) / 100));
  targetFreq = Math.round(110 + renRatio * 670);
  smoothFreq += (targetFreq - smoothFreq) * 0.28;
  const now = audioCtx.currentTime;
  if (baseCarrierOsc) {
    baseCarrierOsc.frequency.setTargetAtTime(smoothFreq, now, 0.08);
  }
}

function stopSonification() {
  if (baseCarrierOsc) {
    try {
      baseCarrierOsc.stop();
      baseCarrierOsc.disconnect();
    } catch (e) {}
    baseCarrierOsc = null;
  }
  if (carrierGain) {
    try {
      carrierGain.disconnect();
    } catch (e) {}
    carrierGain = null;
  }
}

// Elementos del DOM
const viewIntro = document.getElementById('view-intro');
const viewCountrySelected = document.getElementById('view-country-selected');
const viewDualCompare = document.getElementById('view-dual-compare');
const headerCountryBadge = document.getElementById('header-country-badge');
const selectedCountryNameEl = document.getElementById('selected-country-name');
const selectedCountryFlagEl = document.getElementById('selected-country-flag');
const btnSelectOptions = document.getElementById('btn-select-options');
const optionsPanel = document.getElementById('options-panel');
const checkMacroUnified = document.getElementById('check-macro-unified');
const btnStart = document.getElementById('btn-start');
const btnBackToIntro = document.getElementById('btn-back-to-intro');
const actionFeedback = document.getElementById('action-feedback');
const tooltip = document.getElementById('map-tooltip');

const btnShowTopGen = document.getElementById('btn-show-top-gen');
const topGenContainer = document.getElementById('top-gen-container');
const tabGenGigantes = document.getElementById('tab-gen-gigantes');
const tabGenMenores = document.getElementById('tab-gen-menores');
const topGenList = document.getElementById('top-gen-list');

const btnShowTop5 = document.getElementById('btn-show-top5');
const top5Container = document.getElementById('top5-container');
const tabTopMayor = document.getElementById('tab-top-mayor');
const tabTopMenor = document.getElementById('tab-top-menor');
const top5List = document.getElementById('top5-list');

const chartTitle = document.getElementById('chart-title');
const chartPlaceholder = document.getElementById('chart-placeholder');
const chartContainer = document.getElementById('chart-container');
const chartPlaybackBar = document.getElementById('chart-playback-bar');
const chartYearBadge = document.getElementById('chart-year-badge');
const playbackProgress = document.getElementById('playback-progress');
const playbackStatus = document.getElementById('playback-status');
const btnReplay = document.getElementById('btn-replay');
const soundIndicator = document.getElementById('sound-indicator');

const btnOpenMobileModal = document.getElementById('btn-open-mobile-modal');
const mobileQrModal = document.getElementById('mobile-qr-modal');
const btnCloseQrModal = document.getElementById('btn-close-qr-modal');
const qrcodeCanvas = document.getElementById('qrcode-canvas');
const qrDirectLink = document.getElementById('qr-direct-link');

const pcSlot1 = document.getElementById('pc-slot-1');
const pcSlot2 = document.getElementById('pc-slot-2');
const pcFlag1 = document.getElementById('pc-flag-1');
const pcFlag2 = document.getElementById('pc-flag-2');
const pcName1 = document.getElementById('pc-name-1');
const pcName2 = document.getElementById('pc-name-2');
const pcZone1 = document.getElementById('pc-zone-1');
const pcZone2 = document.getElementById('pc-zone-2');

const btnStartCompare = document.getElementById('btn-start-compare');
const btnBackFromCompare = document.getElementById('btn-back-from-compare');
const compareChartContainer = document.getElementById('compare-chart-container');
const comparePlaceholder = document.getElementById('compare-placeholder');
const comparePlaybackBar = document.getElementById('compare-playback-bar');
const comparePlaybackProgress = document.getElementById('compare-playback-progress');
const comparePlaybackStatus = document.getElementById('compare-playback-status');
const compareYearBadge = document.getElementById('compare-year-badge');
const btnReplayCompare = document.getElementById('btn-replay-compare');

// Normalizador canónico de nombres
function normalizarNombre(nombre) {
  if (!nombre) return '';
  const n = nombre.trim();
  const lower = n.toLowerCase();
  
  if (lower === 'united states' || lower === 'estados unidos' || lower === 'usa' || lower === 'united states of america') return 'United States';
  if (lower === 'brazil' || lower === 'brasil') return 'Brazil';
  if (lower === 'canada' || lower === 'canadá') return 'Canada';
  if (lower === 'mexico' || lower === 'méxico') return 'Mexico';
  if (lower === 'panama' || lower === 'panamá') return 'Panama';
  if (lower === 'peru' || lower === 'perú') return 'Peru';
  if (lower === 'bolivia' || lower.includes('bolivia')) return 'Bolivia';
  if (lower === 'venezuela' || lower.includes('venezuela')) return 'Venezuela';
  if (lower === 'costa rica') return 'Costa Rica';
  
  for (const p of PAISES_PRINCIPALES) {
    if (p.toLowerCase() === lower) return p;
  }
  return n;
}

// Cargar dataset exportado
async function loadEnergyData() {
  try {
    const res = await fetch('energy_data.json');
    if (res.ok) {
      energyData = await res.json();
    }
  } catch (err) {
    console.warn('Cargando con fallback interno:', err);
  }
}

// Renderizado del globo terráqueo interactivo
async function renderMap() {
  const container = document.getElementById('map-container');
  if (!container) return;
  container.innerHTML = '';
  
  // Garantizar dimensiones válidas incluso antes de calcular reflow completo
  const rect = container.getBoundingClientRect();
  const width = rect.width || container.clientWidth || 600;
  const height = rect.height || container.clientHeight || 600;
  const initialScale = Math.min(width, height) * 0.44;
  const initialRotation = [75, -10, 0];
  let currentScale = initialScale;

  const projection = d3.geoOrthographic()
    .scale(currentScale)
    .translate([width / 2, height / 2])
    .rotate([...initialRotation])
    .clipAngle(90);

  const pathGenerator = d3.geoPath().projection(projection);

  const svg = d3.select('#map-container')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const defs = svg.append('defs');

  const globeGradient = defs.append('radialGradient')
    .attr('id', 'globe-shading')
    .attr('cx', '45%')
    .attr('cy', '40%')
    .attr('r', '60%');

  globeGradient.append('stop').attr('offset', '0%').attr('stop-color', '#172847');
  globeGradient.append('stop').attr('offset', '70%').attr('stop-color', '#091122');
  globeGradient.append('stop').attr('offset', '100%').attr('stop-color', '#050a14');

  const sphereCircle = svg.append('circle')
    .attr('cx', width / 2)
    .attr('cy', height / 2)
    .attr('r', projection.scale())
    .attr('fill', 'url(#globe-shading)')
    .attr('stroke', '#38bdf8')
    .attr('stroke-opacity', 0.25)
    .attr('stroke-width', 1.5);

  const g = svg.append('g').attr('class', 'globe-features');

  const graticule = d3.geoGraticule10();
  const graticulePath = g.append('path')
    .datum(graticule)
    .attr('class', 'graticule')
    .attr('d', pathGenerator)
    .attr('fill', 'none')
    .attr('stroke', 'rgba(255, 255, 255, 0.05)')
    .attr('stroke-width', 0.5);

  let countriesPaths;

  function updateGlobe() {
    sphereCircle.attr('r', projection.scale());
    pathGenerator.projection(projection);
    graticulePath.attr('d', pathGenerator);
    if (countriesPaths) {
      countriesPaths.attr('d', pathGenerator);
    }
  }

  let dragStartPos = null;
  let dragStartRotation = null;
  const drag = d3.drag()
    .on('start', (event) => {
      dragStartPos = [event.x, event.y];
      dragStartRotation = [...projection.rotate()];
    })
    .on('drag', (event) => {
      if (!dragStartPos) return;
      const dx = event.x - dragStartPos[0];
      const dy = event.y - dragStartPos[1];
      const sensitivity = 0.35;
      const newLambda = dragStartRotation[0] + dx * sensitivity;
      const newPhi = Math.max(-80, Math.min(80, dragStartRotation[1] - dy * sensitivity));
      projection.rotate([newLambda, newPhi, 0]);
      updateGlobe();
    });

  const zoom = d3.zoom()
    .scaleExtent([0.5, 4.0])
    .on('zoom', (event) => {
      const newScale = initialScale * event.transform.k;
      projection.scale(newScale);
      updateGlobe();
    });

  svg.call(drag);
  svg.call(zoom);

  const btnZoomIn = document.getElementById('btn-zoom-in');
  if (btnZoomIn) {
    btnZoomIn.addEventListener('click', () => {
      projection.scale(projection.scale() * 1.3);
      updateGlobe();
    });
  }

  const btnZoomOut = document.getElementById('btn-zoom-out');
  if (btnZoomOut) {
    btnZoomOut.addEventListener('click', () => {
      projection.scale(projection.scale() * 0.77);
      updateGlobe();
    });
  }

  const btnResetView = document.getElementById('btn-reset-view');
  if (btnResetView) {
    btnResetView.addEventListener('click', () => {
      projection.scale(initialScale);
      projection.rotate([...initialRotation]);
      updateGlobe();
    });
  }

  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    const worldData = await res.json();
    const countries = topojson.feature(worldData, worldData.objects.countries).features;

    countriesPaths = g.selectAll('path.country')
      .data(countries)
      .enter()
      .append('path')
      .attr('class', (d) => {
        const countryName = normalizarNombre(d.properties.name);
        const isEligible = PAISES_PRINCIPALES.includes(countryName);
        return isEligible ? 'country country-eligible' : 'country';
      })
      .attr('d', pathGenerator)
      .attr('data-name', (d) => normalizarNombre(d.properties.name))
      .style('fill', (d) => {
        const countryName = normalizarNombre(d.properties.name);
        const zonaInfo = ZONAS_GEOGRAFICAS[countryName];
        return zonaInfo ? zonaInfo.color : '#1a2538';
      })
      .style('stroke', (d) => {
        const countryName = normalizarNombre(d.properties.name);
        const zonaInfo = ZONAS_GEOGRAFICAS[countryName];
        return zonaInfo ? zonaInfo.border : '#0b111e';
      })
      .style('stroke-width', (d) => {
        const countryName = normalizarNombre(d.properties.name);
        return PAISES_PRINCIPALES.includes(countryName) ? '1.6px' : '0.6px';
      })
      .on('mouseover', function (event, d) {
        const countryName = normalizarNombre(d.properties.name);
        const isEligible = PAISES_PRINCIPALES.includes(countryName);
        const label = NOMBRES_ESP[countryName] || countryName;
        const flagSrc = obtenerBanderaSrc(countryName);
        const zonaInfo = ZONAS_GEOGRAFICAS[countryName];

        tooltip.style.display = 'block';
        if (isEligible) {
          const flagImgHtml = flagSrc ? `<img src="${flagSrc}" class="tooltip-flag-img" alt="${label}" />` : `<span>📍</span>`;
          tooltip.innerHTML = `
            <div class="tooltip-content-with-flag">
              ${flagImgHtml}
              <div class="tooltip-text-group">
                <span class="tooltip-country-name">${label}</span>
                <span class="tooltip-zone-badge" style="color:${zonaInfo ? zonaInfo.border : '#38bdf8'}">📍 ${zonaInfo ? zonaInfo.zona : 'América'}</span>
                <span class="tooltip-participant-badge">✓ Clic para ver carrera</span>
              </div>
            </div>
          `;
        } else {
          tooltip.innerHTML = `<span>${label}</span>`;
        }
      })
      .on('mousemove', function (event) {
        tooltip.style.left = `${event.pageX}px`;
        tooltip.style.top = `${event.pageY}px`;
      })
      .on('mouseleave', function () {
        tooltip.style.display = 'none';
      })
      .on('click', function (event, d) {
        const countryName = normalizarNombre(d.properties.name);
        if (!PAISES_PRINCIPALES.includes(countryName)) return;

        // Si estamos en modo comparación dual (V3):
        if (viewDualCompare && viewDualCompare.style.display !== 'none') {
          if (ranuraSeleccionActiva === 1) {
            compareCountry1 = countryName;
            actualizarSlotUI(1, countryName);
            ranuraSeleccionActiva = 2; // Pasar automáticamente a esperar el País 2
            pcSlot2.style.borderColor = '#06b6d4';
            pcSlot1.style.borderColor = 'rgba(255, 255, 255, 0.1)';
          } else {
            compareCountry2 = countryName;
            actualizarSlotUI(2, countryName);
          }
          verificarListosParaComparar();
          return;
        }

        selectCountry(countryName, this);
      });
  } catch (error) {
    console.error('Error al cargar datos del globo:', error);
    container.innerHTML = `<div style="padding: 40px; color: #ef4444; text-align: center;">Error al cargar mapa.</div>`;
  }
}

// Selección de país individual
async function selectCountry(countryName, element) {
  selectedCountry = countryName;

  if (chartAnimationId) {
    cancelAnimationFrame(chartAnimationId);
    chartAnimationId = null;
  }

  d3.selectAll('.country').classed('country-selected', false);
  if (element) {
    d3.select(element).classed('country-selected', true);
  } else {
    d3.selectAll('.country').filter(function() {
      return d3.select(this).attr('data-name') === countryName;
    }).classed('country-selected', true);
  }

  const displayName = NOMBRES_ESP[countryName] || countryName;
  selectedCountryNameEl.textContent = displayName;

  const flagSrc = obtenerBanderaSrc(countryName);
  if (selectedCountryFlagEl) {
    if (flagSrc) {
      selectedCountryFlagEl.innerHTML = `<img src="${flagSrc}" alt="${displayName}" style="width: 28px; height: 19px; border-radius: 3px; object-fit: cover; box-shadow: 0 1px 4px rgba(0,0,0,0.4);" />`;
    } else {
      selectedCountryFlagEl.innerHTML = `<span>📍</span>`;
    }
  }

  if (checkMacroUnified) checkMacroUnified.checked = true;
  document.querySelectorAll('.source-checkbox').forEach(cb => cb.checked = false);
  optionsPanel.style.display = 'none';

  chartPlaceholder.style.display = 'none';
  chartContainer.style.display = 'block';
  chartPlaybackBar.style.display = 'flex';
  stopSonification();

  if (headerCountryBadge) headerCountryBadge.style.display = 'block';

  viewDualCompare.style.display = 'none';
  viewIntro.classList.remove('active');
  viewCountrySelected.classList.add('active');
  actionFeedback.style.display = 'none';

  prepareChartPreview();
}

if (btnBackToIntro) {
  btnBackToIntro.addEventListener('click', () => {
    if (chartAnimationId) {
      cancelAnimationFrame(chartAnimationId);
      chartAnimationId = null;
    }
    stopSonification();
    enviarComandoArduino('STOP');
    selectedCountry = null;
    d3.selectAll('.country').classed('country-selected', false);
    if (headerCountryBadge) headerCountryBadge.style.display = 'none';
    viewCountrySelected.classList.remove('active');
    viewDualCompare.style.display = 'none';
    viewIntro.classList.add('active');
    actionFeedback.style.display = 'none';
  });
}

if (soundIndicator) {
  soundIndicator.addEventListener('click', () => {
    isAudioEnabled = !isAudioEnabled;
    soundIndicator.textContent = isAudioEnabled ? '🔊 Sonido Activo' : '🔇 Sonido Silenciado';
    soundIndicator.style.color = isAudioEnabled ? '#10b981' : '#64748b';
    if (!isAudioEnabled) stopSonification();
  });
}

if (btnSelectOptions) {
  btnSelectOptions.addEventListener('click', () => {
    if (!optionsPanel) return;
    const isHidden = optionsPanel.style.display === 'none';
    optionsPanel.style.display = isHidden ? 'flex' : 'none';
  });
}

if (checkMacroUnified) {
  checkMacroUnified.addEventListener('change', () => {
    if (!chartAnimationId && selectedCountry) prepareChartPreview();
  });
}

document.querySelectorAll('.source-checkbox').forEach(cb => {
  cb.addEventListener('change', () => {
    if (!chartAnimationId && selectedCountry) prepareChartPreview();
  });
});

document.querySelectorAll('input[name="metric-type"]').forEach((radio) => {
  radio.addEventListener('change', (e) => {
    currentMetric = e.target.value;
    if (!chartAnimationId && selectedCountry) prepareChartPreview();
  });
});

if (btnStart) {
  btnStart.addEventListener('click', () => {
    startChartRace();
  });
}

if (btnReplay) {
  btnReplay.addEventListener('click', () => {
    startChartRace();
  });
}

// Preparar gráfico individual
function prepareChartPreview() {
  if (!selectedCountry || !energyData[selectedCountry]) return;
  const countryData = energyData[selectedCountry];
  const years = countryData.years;
  if (!years || years.length === 0) return;

  chartPlaceholder.style.display = 'none';
  chartContainer.style.display = 'block';
  chartPlaybackBar.style.display = 'flex';
  optionsPanel.style.display = 'none';

  if (chartTitle) {
    const espName = NOMBRES_ESP[selectedCountry] || selectedCountry;
    const metricDesc = currentMetric === 'share' ? 'Participación (%)' : 'Generación (TWh)';
    chartTitle.textContent = `Evolución Anual en ${espName} (${metricDesc})`;
  }

  chartYearBadge.textContent = `Año ${years[0]}`;
  playbackProgress.style.width = '0%';
  playbackStatus.textContent = 'Listo para reproducir. Presiona "Comenzar"';

  const seriesToDraw = [];
  if (checkMacroUnified && checkMacroUnified.checked) {
    if (countryData.sources && countryData.sources['Renewables']) {
      seriesToDraw.push({
        key: 'Renewables',
        label: '🌱 Renovables',
        color: FUENTES_CONFIG['Renewables'].color,
        values: currentMetric === 'gen' ? countryData.sources['Renewables'].gen : countryData.sources['Renewables'].share,
        isMacro: true
      });
    } else if (countryData.renew_gen) {
      seriesToDraw.push({
        key: 'Renewables',
        label: '🌱 Renovables',
        color: FUENTES_CONFIG['Renewables'].color,
        values: currentMetric === 'gen' ? countryData.renew_gen : countryData.renew_share,
        isMacro: true
      });
    }
    if (countryData.sources && countryData.sources['Fossil']) {
      seriesToDraw.push({
        key: 'Fossil',
        label: '🔥 Fósiles',
        color: FUENTES_CONFIG['Fossil'].color,
        values: currentMetric === 'gen' ? countryData.sources['Fossil'].gen : countryData.sources['Fossil'].share,
        isMacro: true
      });
    } else if (countryData.fossil_gen) {
      seriesToDraw.push({
        key: 'Fossil',
        label: '🔥 Fósiles',
        color: FUENTES_CONFIG['Fossil'].color,
        values: currentMetric === 'gen' ? countryData.fossil_gen : countryData.fossil_share,
        isMacro: true
      });
    }
  }

  document.querySelectorAll('.source-checkbox:checked').forEach(cb => {
    const sKey = cb.getAttribute('data-source');
    if (countryData.sources && countryData.sources[sKey]) {
      const cfg = FUENTES_CONFIG[sKey];
      seriesToDraw.push({
        key: sKey,
        label: cfg.label,
        color: cfg.color,
        values: currentMetric === 'gen' ? countryData.sources[sKey].gen : countryData.sources[sKey].share,
        isMacro: false
      });
    }
  });

  if (seriesToDraw.length === 0) return;

  const width = chartContainer.clientWidth || 550;
  const height = 310;
  const margin = { top: 22, right: 35, bottom: 48, left: 68 };
  chartContainer.innerHTML = '';

  const svg = d3.select('#chart-container')
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;
  const minYear = years[0];
  const maxYear = years[years.length - 1];

  const xScale = d3.scaleLinear()
    .domain([minYear, maxYear])
    .range([0, innerW]);

  let allVals = [];
  seriesToDraw.forEach(s => {
    allVals = allVals.concat(s.values);
  });
  const maxVal = d3.max(allVals) || 10;
  const yMax = currentMetric === 'share' ? 100 : Math.max(10, maxVal * 1.15);

  const yScale = d3.scaleLinear()
    .domain([0, yMax])
    .range([innerH, 0]);

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const xAxis = d3.axisBottom(xScale).ticks(6).tickFormat(d3.format('d'));
  const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((d) => (currentMetric === 'share' ? `${d}%` : `${d}`));

  g.append('g')
    .attr('class', 'axis axis-x')
    .attr('transform', `translate(0,${innerH})`)
    .call(xAxis)
    .attr('color', '#64748b');

  g.append('g')
    .attr('class', 'axis axis-y')
    .call(yAxis)
    .attr('color', '#64748b');

  g.append('text')
    .attr('class', 'axis-title axis-title-x')
    .attr('x', innerW / 2)
    .attr('y', innerH + 38)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text('Línea de Tiempo (Años 2000 — 2025)');

  const yTitleText = currentMetric === 'share'
    ? 'Participación en la Matriz Eléctrica (% del total)'
    : 'Generación Eléctrica Anual (TWh = Teravatios-hora)';

  g.append('text')
    .attr('class', 'axis-title axis-title-y')
    .attr('transform', 'rotate(-90)')
    .attr('x', -innerH / 2)
    .attr('y', -50)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text(yTitleText);

  g.append('g')
    .attr('class', 'grid')
    .call(d3.axisLeft(yScale).ticks(5).tickSize(-innerW).tickFormat(''))
    .attr('stroke', 'rgba(255,255,255,0.06)');

  const clipId = `clip-race-preview`;
  svg.append('defs')
    .append('clipPath')
    .attr('id', clipId)
    .append('rect')
    .attr('id', 'clip-rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 0)
    .attr('height', innerH);

  const chartArea = g.append('g').attr('clip-path', `url(#${clipId})`);

  seriesToDraw.forEach(s => {
    const lineGen = d3.line()
      .x((d, i) => xScale(years[i]))
      .y((d) => yScale(d))
      .curve(d3.curveMonotoneX);

    if (s.isMacro) {
      const areaGen = d3.area()
        .x((d, i) => xScale(years[i]))
        .y0(innerH)
        .y1((d) => yScale(d))
        .curve(d3.curveMonotoneX);

      chartArea.append('path')
        .datum(s.values)
        .attr('d', areaGen)
        .attr('fill', s.color)
        .attr('fill-opacity', 0.12);
    }

    chartArea.append('path')
      .datum(s.values)
      .attr('d', lineGen)
      .attr('fill', 'none')
      .attr('stroke', s.color)
      .attr('stroke-width', s.isMacro ? 3.0 : 2.2);
  });

  g.append('line')
    .attr('y1', 0)
    .attr('y2', innerH)
    .attr('stroke', '#38bdf8')
    .attr('stroke-width', 1.5)
    .attr('stroke-dasharray', '3 3')
    .attr('x1', 0)
    .attr('x2', 0);

  seriesToDraw.forEach(s => {
    g.append('circle')
      .attr('r', s.isMacro ? 5.5 : 4)
      .attr('cx', 0)
      .attr('cy', yScale(s.values[0]))
      .attr('fill', s.color)
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1);
  });
}

// Gráfico dinámico individual
function startChartRace() {
  if (!selectedCountry || !energyData[selectedCountry]) {
    alert('No hay datos energéticos disponibles para ' + selectedCountry);
    return;
  }
  const countryData = energyData[selectedCountry];
  const years = countryData.years;
  if (!years || years.length === 0) return;

  chartPlaceholder.style.display = 'none';
  chartContainer.style.display = 'block';
  chartPlaybackBar.style.display = 'flex';
  optionsPanel.style.display = 'none';

  if (chartTitle) {
    const espName = NOMBRES_ESP[selectedCountry] || selectedCountry;
    const metricDesc = currentMetric === 'share' ? 'Participación (%)' : 'Generación (TWh)';
    chartTitle.textContent = `Evolución Anual en ${espName} (${metricDesc})`;
  }

  const seriesToDraw = [];
  if (checkMacroUnified && checkMacroUnified.checked) {
    if (countryData.sources && countryData.sources['Renewables']) {
      seriesToDraw.push({
        key: 'Renewables',
        label: '🌱 Renovables',
        color: FUENTES_CONFIG['Renewables'].color,
        values: currentMetric === 'gen' ? countryData.sources['Renewables'].gen : countryData.sources['Renewables'].share,
        isMacro: true
      });
    } else if (countryData.renew_gen) {
      seriesToDraw.push({
        key: 'Renewables',
        label: '🌱 Renovables',
        color: FUENTES_CONFIG['Renewables'].color,
        values: currentMetric === 'gen' ? countryData.renew_gen : countryData.renew_share,
        isMacro: true
      });
    }
    if (countryData.sources && countryData.sources['Fossil']) {
      seriesToDraw.push({
        key: 'Fossil',
        label: '🔥 Fósiles',
        color: FUENTES_CONFIG['Fossil'].color,
        values: currentMetric === 'gen' ? countryData.sources['Fossil'].gen : countryData.sources['Fossil'].share,
        isMacro: true
      });
    } else if (countryData.fossil_gen) {
      seriesToDraw.push({
        key: 'Fossil',
        label: '🔥 Fósiles',
        color: FUENTES_CONFIG['Fossil'].color,
        values: currentMetric === 'gen' ? countryData.fossil_gen : countryData.fossil_share,
        isMacro: true
      });
    }
  }

  document.querySelectorAll('.source-checkbox:checked').forEach(cb => {
    const sKey = cb.getAttribute('data-source');
    if (countryData.sources && countryData.sources[sKey]) {
      const cfg = FUENTES_CONFIG[sKey];
      seriesToDraw.push({
        key: sKey,
        label: cfg.label,
        color: cfg.color,
        values: currentMetric === 'gen' ? countryData.sources[sKey].gen : countryData.sources[sKey].share,
        isMacro: false
      });
    }
  });

  if (seriesToDraw.length === 0) {
    alert('Por favor selecciona al menos una opción en "Seleccionar opciones".');
    return;
  }

  const width = chartContainer.clientWidth || 550;
  const height = 310;
  const margin = { top: 22, right: 35, bottom: 48, left: 68 };
  chartContainer.innerHTML = '';

  const svg = d3.select('#chart-container')
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;
  const minYear = years[0];
  const maxYear = years[years.length - 1];

  const xScale = d3.scaleLinear()
    .domain([minYear, maxYear])
    .range([0, innerW]);

  let allVals = [];
  seriesToDraw.forEach(s => {
    allVals = allVals.concat(s.values);
  });
  const maxVal = d3.max(allVals) || 10;
  const yMax = currentMetric === 'share' ? 100 : Math.max(10, maxVal * 1.15);

  const yScale = d3.scaleLinear()
    .domain([0, yMax])
    .range([innerH, 0]);

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const xAxis = d3.axisBottom(xScale).ticks(6).tickFormat(d3.format('d'));
  const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((d) => (currentMetric === 'share' ? `${d}%` : `${d}`));

  g.append('g')
    .attr('class', 'axis axis-x')
    .attr('transform', `translate(0,${innerH})`)
    .call(xAxis)
    .attr('color', '#64748b');

  g.append('g')
    .attr('class', 'axis axis-y')
    .call(yAxis)
    .attr('color', '#64748b');

  g.append('text')
    .attr('class', 'axis-title axis-title-x')
    .attr('x', innerW / 2)
    .attr('y', innerH + 38)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text('Línea de Tiempo (Años 2000 — 2025)');

  const yTitleText = currentMetric === 'share'
    ? 'Participación en la Matriz Eléctrica (% del total)'
    : 'Generación Eléctrica Anual (TWh = Teravatios-hora)';

  g.append('text')
    .attr('class', 'axis-title axis-title-y')
    .attr('transform', 'rotate(-90)')
    .attr('x', -innerH / 2)
    .attr('y', -50)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text(yTitleText);

  g.append('g')
    .attr('class', 'grid')
    .call(d3.axisLeft(yScale).ticks(5).tickSize(-innerW).tickFormat(''))
    .attr('stroke', 'rgba(255,255,255,0.06)');

  const clipId = `clip-race-${Date.now()}`;
  svg.append('defs')
    .append('clipPath')
    .attr('id', clipId)
    .append('rect')
    .attr('id', 'clip-rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 0)
    .attr('height', innerH);

  const chartArea = g.append('g').attr('clip-path', `url(#${clipId})`);

  seriesToDraw.forEach(s => {
    const lineGen = d3.line()
      .x((d, i) => xScale(years[i]))
      .y((d) => yScale(d))
      .curve(d3.curveMonotoneX);

    if (s.isMacro) {
      const areaGen = d3.area()
        .x((d, i) => xScale(years[i]))
        .y0(innerH)
        .y1((d) => yScale(d))
        .curve(d3.curveMonotoneX);

      chartArea.append('path')
        .datum(s.values)
        .attr('d', areaGen)
        .attr('fill', s.color)
        .attr('fill-opacity', 0.12);
    }

    chartArea.append('path')
      .datum(s.values)
      .attr('d', lineGen)
      .attr('fill', 'none')
      .attr('stroke', s.color)
      .attr('stroke-width', s.isMacro ? 3.0 : 2.2);
  });

  const cursorLine = g.append('line')
    .attr('y1', 0)
    .attr('y2', innerH)
    .attr('stroke', '#38bdf8')
    .attr('stroke-width', 1.5)
    .attr('stroke-dasharray', '3 3')
    .attr('x1', 0)
    .attr('x2', 0);

  const guideDots = seriesToDraw.map(s => {
    return g.append('circle')
      .attr('r', s.isMacro ? 5.5 : 4)
      .attr('fill', s.color)
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1);
  });

  startSonification();

  const duration = 7600;
  let startTime = null;

  if (chartAnimationId) cancelAnimationFrame(chartAnimationId);
  playbackStatus.textContent = 'Revelando generación año a año...';

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const currentX = innerW * progress;

    svg.select('#clip-rect').attr('width', currentX);

    const currentYearVal = minYear + (maxYear - minYear) * progress;
    const displayYear = Math.min(Math.round(currentYearVal), maxYear);
    chartYearBadge.textContent = `Año ${displayYear}`;
    cursorLine.attr('x1', currentX).attr('x2', currentX);

    const idx = Math.min(Math.floor(progress * (years.length - 1)), years.length - 1);
    seriesToDraw.forEach((s, i) => {
      guideDots[i].attr('cx', currentX).attr('cy', yScale(s.values[idx]));
    });

    const currentRenShare = (countryData.sources && countryData.sources['Renewables'] && countryData.sources['Renewables'].share[idx]) || (countryData.renew_share && countryData.renew_share[idx]) || 0;
    updateSonification(currentRenShare);

    // Si Arduino está conectado, enviamos al servo 1
    const p1Val = Math.round(currentRenShare);
    enviarComandoArduino(`${p1Val},0`);

    playbackProgress.style.width = `${progress * 100}%`;

    if (progress < 1) {
      chartAnimationId = requestAnimationFrame(animate);
    } else {
      playbackStatus.textContent = 'Carrera completada ✓';
      chartAnimationId = null;
      stopSonification();
      enviarComandoArduino('STOP');
    }
  }

  chartAnimationId = requestAnimationFrame(animate);
}

// ==========================================
// MODO COMPARACIÓN TANGIBLE (CELULAR + 2 RANURAS)
// ==========================================

function initPeerConnection() {
  if (peerInstance && !peerInstance.destroyed) return;

  const peerConfig = {
    debug: 1,
    config: {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' }
      ]
    }
  };

  try {
    // Dejar que el servidor de PeerJS asigne un ID único garantizado sin colisiones
    peerInstance = new Peer(peerConfig);

    peerInstance.on('open', (id) => {
      console.log('✓ Servidor PeerJS listo con ID:', id);
      renderQRCode(id);
    });

    peerInstance.on('connection', (conn) => {
      peerConnection = conn;
      console.log('✓ Celular conectado exitosamente vía WebRTC!');

      if (mobileQrModal) mobileQrModal.style.display = 'none';
      activarModoComparacionDual();

      conn.on('data', (data) => {
        handleMobileMessage(data);
      });

      conn.on('close', () => {
        console.warn('Conexión con el celular cerrada.');
      });
    });

    peerInstance.on('error', (err) => {
      console.error('Error en PeerJS:', err);
    });
  } catch (err) {
    console.error('No se pudo inicializar PeerJS:', err);
  }
}

function renderQRCode(roomId) {
  if (!qrcodeCanvas) return;
  qrcodeCanvas.innerHTML = '';

  const mobileUrl = `${window.location.origin}${window.location.pathname.replace('index.html', '')}mobile.html?id=${roomId}`;
  
  if (qrDirectLink) {
    qrDirectLink.href = mobileUrl;
    qrDirectLink.textContent = mobileUrl;
  }

  try {
    new QRCode(qrcodeCanvas, {
      text: mobileUrl,
      width: 200,
      height: 200,
      colorDark: '#070d18',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } catch (err) {
    console.warn('QRCode library fallback:', err);
  }
}

if (btnOpenMobileModal) {
  btnOpenMobileModal.addEventListener('click', () => {
    initPeerConnection();
    mobileQrModal.style.display = 'flex';
  });
}

if (btnCloseQrModal) {
  btnCloseQrModal.addEventListener('click', () => {
    mobileQrModal.style.display = 'none';
  });
}

function activarModoComparacionDual() {
  if (mobileQrModal) mobileQrModal.style.display = 'none';

  viewIntro.classList.remove('active');
  viewCountrySelected.classList.remove('active');
  viewDualCompare.style.display = 'block';

  if (headerCountryBadge) headerCountryBadge.style.display = 'none';
  d3.selectAll('.country').classed('country-selected', false);

  if (chartAnimationId) {
    cancelAnimationFrame(chartAnimationId);
    chartAnimationId = null;
  }
  stopSonification();
}

async function conectarAmbosArduinosSecuencial() {
  if (!("serial" in navigator)) return;
  
  // 1. Selector nativo del navegador para Arduino 1 (se asigna a ID 0)
  if (!arduino1Writer) {
    await conectarArduino1();
  }
  
  // 2. Selector nativo del navegador para Arduino 2 (se asigna a ID 1)
  if (!arduino2Writer) {
    await conectarArduino2();
  }

  // Notificar al celular que ambos Arduinos ya están enlazados
  if (peerConnection && peerConnection.open) {
    peerConnection.send({ type: 'ARDUINOS_READY' });
  }
}

if (btnBackFromCompare) {
  btnBackFromCompare.addEventListener('click', () => {
    if (compareAnimationId) {
      cancelAnimationFrame(compareAnimationId);
      compareAnimationId = null;
    }
    stopSonification();
    enviarComandoArduino('STOP');
    viewDualCompare.style.display = 'none';
    viewIntro.classList.add('active');
  });
}

// Manejar mensajes entrantes desde el celular
async function handleMobileMessage(msg) {
  if (!msg || !msg.type) return;

  if (msg.type === 'SELECT_COUNTRY_1') {
    const rawCountry = (msg.country && msg.country.key) || msg.country;
    const countryName = normalizarNombre(rawCountry);
    compareCountry1 = countryName;
    actualizarSlotUI(1, countryName, msg.country.zone);
    verificarListosParaComparar();

    // Si aún no se ha conectado el Arduino 1, pedir puerto USB en el computador
    if (!arduino1Writer) {
      await conectarArduino1();
    }
  } else if (msg.type === 'SELECT_COUNTRY_2') {
    const rawCountry = (msg.country && msg.country.key) || msg.country;
    const countryName = normalizarNombre(rawCountry);
    compareCountry2 = countryName;
    actualizarSlotUI(2, countryName, msg.country.zone);
    verificarListosParaComparar();

    // Si aún no se ha conectado el Arduino 2, pedir puerto USB en el computador
    if (!arduino2Writer) {
      await conectarArduino2();
    }
  } else if (msg.type === 'START_RACE') {
    iniciarCarreraComparativa();
  }
}

// Actualizar ranura visual de país 1 o 2
function actualizarSlotUI(slotNum, countryName, fallbackZone) {
  const espName = NOMBRES_ESP[countryName] || countryName;
  const flagSrc = obtenerBanderaSrc(countryName);
  const zonaInfo = ZONAS_GEOGRAFICAS[countryName];
  const zoneLabel = zonaInfo ? zonaInfo.zona : (fallbackZone || 'América');
  const flagImgHtml = flagSrc ? `<img src="${flagSrc}" alt="${espName}" style="width: 32px; height: 22px; border-radius: 4px; object-fit: cover; box-shadow: 0 2px 6px rgba(0,0,0,0.4);" />` : `<span>📍</span>`;

  if (slotNum === 1) {
    pcName1.textContent = espName;
    pcZone1.textContent = `📍 ${zoneLabel}`;
    pcFlag1.innerHTML = flagImgHtml;
    pcSlot1.classList.add('slot-filled');

    d3.selectAll('.country').filter(function() {
      return d3.select(this).attr('data-name') === countryName;
    }).classed('country-selected', true);
  } else {
    pcName2.textContent = espName;
    pcZone2.textContent = `📍 ${zoneLabel}`;
    pcFlag2.innerHTML = flagImgHtml;
    pcSlot2.classList.add('slot-filled-2');

    d3.selectAll('.country').filter(function() {
      return d3.select(this).attr('data-name') === countryName;
    }).classed('country-selected', true);
  }
}

function verificarListosParaComparar() {
  if (compareCountry1 && compareCountry2) {
    btnStartCompare.style.display = 'inline-flex';
    prepararGraficoComparativoPreview();
  }
}

if (btnStartCompare) {
  btnStartCompare.addEventListener('click', async () => {
    await conectarArduinoAutomatico();
    iniciarCarreraComparativa();
  });
}

if (btnReplayCompare) {
  btnReplayCompare.addEventListener('click', async () => {
    await conectarArduinoAutomatico();
    iniciarCarreraComparativa();
  });
}

function prepararGraficoComparativoPreview() {
  if (!compareCountry1 || !compareCountry2) return;
  const d1 = energyData[compareCountry1];
  const d2 = energyData[compareCountry2];
  if (!d1 || !d2) return;

  comparePlaceholder.style.display = 'none';
  compareChartContainer.style.display = 'block';
  comparePlaybackBar.style.display = 'flex';

  const years = d1.years || [2000, 2005, 2010, 2015, 2020, 2024, 2025];
  compareYearBadge.textContent = `Año ${years[0]}`;
  comparePlaybackProgress.style.width = '0%';
  comparePlaybackStatus.textContent = 'Ambos países listos. Presiona "Iniciar Carrera Dual" o pulsa en tu celular.';

  dibujarGraficoComparativoDual(0, false);
}

function dibujarGraficoComparativoDual(progressPercent, isStaticPreview = true) {
  const d1 = energyData[compareCountry1];
  const d2 = energyData[compareCountry2];
  if (!d1 || !d2) return;

  const years = d1.years || [2000, 2005, 2010, 2015, 2020, 2024, 2025];
  const width = compareChartContainer.clientWidth || 550;
  const height = 310;
  const margin = { top: 24, right: 40, bottom: 48, left: 68 };

  compareChartContainer.innerHTML = '';

  const svg = d3.select('#compare-chart-container')
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const minYear = years[0];
  const maxYear = years[years.length - 1];

  const xScale = d3.scaleLinear()
    .domain([minYear, maxYear])
    .range([0, innerW]);

  const yScale = d3.scaleLinear()
    .domain([0, 100])
    .range([innerH, 0]);

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const xAxis = d3.axisBottom(xScale).ticks(6).tickFormat(d3.format('d'));
  const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((d) => `${d}%`);

  g.append('g')
    .attr('class', 'axis axis-x')
    .attr('transform', `translate(0,${innerH})`)
    .call(xAxis)
    .attr('color', '#64748b');

  g.append('g')
    .attr('class', 'axis axis-y')
    .call(yAxis)
    .attr('color', '#64748b');

  g.append('text')
    .attr('class', 'axis-title axis-title-x')
    .attr('x', innerW / 2)
    .attr('y', innerH + 38)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text('Línea de Tiempo (2000 — 2025)');

  g.append('text')
    .attr('class', 'axis-title axis-title-y')
    .attr('transform', 'rotate(-90)')
    .attr('x', -innerH / 2)
    .attr('y', -50)
    .attr('text-anchor', 'middle')
    .attr('fill', '#94a3b8')
    .attr('font-size', '11px')
    .attr('font-weight', '600')
    .text('Participación Renovable vs Fósil (%)');

  g.append('g')
    .attr('class', 'grid')
    .call(d3.axisLeft(yScale).ticks(5).tickSize(-innerW).tickFormat(''))
    .attr('stroke', 'rgba(255,255,255,0.06)');

  g.append('line')
    .attr('x1', 0)
    .attr('x2', innerW)
    .attr('y1', yScale(50))
    .attr('y2', yScale(50))
    .attr('stroke', 'rgba(255,255,255,0.18)')
    .attr('stroke-dasharray', '4 4');

  g.append('text')
    .attr('x', innerW - 5)
    .attr('y', yScale(50) - 6)
    .attr('text-anchor', 'end')
    .attr('fill', '#64748b')
    .attr('font-size', '10px')
    .text('50% Umbral de Transición');

  const ren1 = (d1.sources && d1.sources['Renewables'] && d1.sources['Renewables'].share) || d1.renew_share || [];
  const fos1 = (d1.sources && d1.sources['Fossil'] && d1.sources['Fossil'].share) || d1.fossil_share || [];

  const ren2 = (d2.sources && d2.sources['Renewables'] && d2.sources['Renewables'].share) || d2.renew_share || [];
  const fos2 = (d2.sources && d2.sources['Fossil'] && d2.sources['Fossil'].share) || d2.fossil_share || [];

  const clipId = `compare-clip-path`;
  svg.append('defs')
    .append('clipPath')
    .attr('id', clipId)
    .append('rect')
    .attr('id', 'compare-clip-rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', innerW * progressPercent)
    .attr('height', innerH);

  const chartArea = g.append('g').attr('clip-path', `url(#${clipId})`);

  const lineRen1 = d3.line()
    .x((d, i) => xScale(years[i]))
    .y((d) => yScale(d))
    .curve(d3.curveMonotoneX);

  const lineFos1 = d3.line()
    .x((d, i) => xScale(years[i]))
    .y((d) => yScale(d))
    .curve(d3.curveMonotoneX);

  // País 1 Renovables (Verde Sólida)
  chartArea.append('path')
    .datum(ren1)
    .attr('d', lineRen1)
    .attr('fill', 'none')
    .attr('stroke', '#10b981')
    .attr('stroke-width', 3.2);

  // País 1 Fósil (Roja Sólida)
  chartArea.append('path')
    .datum(fos1)
    .attr('d', lineFos1)
    .attr('fill', 'none')
    .attr('stroke', '#ef4444')
    .attr('stroke-width', 2.2)
    .attr('stroke-opacity', 0.85);

  const lineRen2 = d3.line()
    .x((d, i) => xScale(years[i]))
    .y((d) => yScale(d))
    .curve(d3.curveMonotoneX);

  const lineFos2 = d3.line()
    .x((d, i) => xScale(years[i]))
    .y((d) => yScale(d))
    .curve(d3.curveMonotoneX);

  // País 2 Renovables (Cian / Verde Lima con guiones)
  chartArea.append('path')
    .datum(ren2)
    .attr('d', lineRen2)
    .attr('fill', 'none')
    .attr('stroke', '#06b6d4')
    .attr('stroke-width', 3.2)
    .attr('stroke-dasharray', '6 3');

  // País 2 Fósil (Naranja con guiones)
  chartArea.append('path')
    .datum(fos2)
    .attr('d', lineFos2)
    .attr('fill', 'none')
    .attr('stroke', '#f97316')
    .attr('stroke-width', 2.2)
    .attr('stroke-dasharray', '6 3')
    .attr('stroke-opacity', 0.85);

  const currentX = innerW * progressPercent;
  g.append('line')
    .attr('id', 'compare-cursor-line')
    .attr('y1', 0)
    .attr('y2', innerH)
    .attr('stroke', '#38bdf8')
    .attr('stroke-width', 1.5)
    .attr('stroke-dasharray', '3 3')
    .attr('x1', currentX)
    .attr('x2', currentX);

  const idx = Math.min(Math.floor(progressPercent * (years.length - 1)), years.length - 1);
  if (ren1.length > 0) {
    g.append('circle')
      .attr('id', 'compare-dot-ren1')
      .attr('r', 5)
      .attr('cx', currentX)
      .attr('cy', yScale(ren1[idx]))
      .attr('fill', '#10b981')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1.5);
  }
  if (ren2.length > 0) {
    g.append('circle')
      .attr('id', 'compare-dot-ren2')
      .attr('r', 5)
      .attr('cx', currentX)
      .attr('cy', yScale(ren2[idx]))
      .attr('fill', '#06b6d4')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1.5);
  }
}

// Iniciar carrera comparativa dual con sincronización a 2 Servos Arduino
function iniciarCarreraComparativa() {
  if (!compareCountry1 || !compareCountry2) return;
  const d1 = energyData[compareCountry1];
  const d2 = energyData[compareCountry2];
  if (!d1 || !d2) return;

  const years = d1.years || [2000, 2005, 2010, 2015, 2020, 2024, 2025];
  const minYear = years[0];
  const maxYear = years[years.length - 1];

  comparePlaceholder.style.display = 'none';
  compareChartContainer.style.display = 'block';
  comparePlaybackBar.style.display = 'flex';

  const esp1 = NOMBRES_ESP[compareCountry1] || compareCountry1;
  const esp2 = NOMBRES_ESP[compareCountry2] || compareCountry2;
  document.getElementById('compare-chart-title').textContent = `${esp1} (Sólida) vs ${esp2} (Punteada)`;

  dibujarGraficoComparativoDual(0, false);
  startSonification();

  const duration = 7600;
  let startTime = null;

  if (compareAnimationId) cancelAnimationFrame(compareAnimationId);
  comparePlaybackStatus.textContent = 'Comparando carreras de descarbonización...';

  const ren1 = (d1.sources && d1.sources['Renewables'] && d1.sources['Renewables'].share) || d1.renew_share || [];
  const ren2 = (d2.sources && d2.sources['Renewables'] && d2.sources['Renewables'].share) || d2.renew_share || [];

  const width = compareChartContainer.clientWidth || 550;
  const margin = { top: 24, right: 40, bottom: 48, left: 68 };
  const innerW = width - margin.left - margin.right;
  const innerH = 310 - margin.top - margin.bottom;
  const yScale = d3.scaleLinear().domain([0, 100]).range([innerH, 0]);

  function animateCompare(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const currentX = innerW * progress;

    d3.select('#compare-clip-rect').attr('width', currentX);

    const currentYearVal = minYear + (maxYear - minYear) * progress;
    const displayYear = Math.min(Math.round(currentYearVal), maxYear);
    compareYearBadge.textContent = `Año ${displayYear}`;

    d3.select('#compare-cursor-line').attr('x1', currentX).attr('x2', currentX);

    const idx = Math.min(Math.floor(progress * (years.length - 1)), years.length - 1);

    if (ren1[idx] !== undefined) {
      d3.select('#compare-dot-ren1').attr('cx', currentX).attr('cy', yScale(ren1[idx]));
    }
    if (ren2[idx] !== undefined) {
      d3.select('#compare-dot-ren2').attr('cx', currentX).attr('cy', yScale(ren2[idx]));
    }

    const share1 = Math.round(ren1[idx] || 0);
    const share2 = Math.round(ren2[idx] || 0);

    // ==========================================
    // ENVIAR SEÑAL A ARDUINO PARA LOS 2 SERVOS: "P1,P2"
    // ==========================================
    enviarComandoArduino(`${share1},${share2}`);

    const avgRen = (share1 + share2) / 2;
    updateSonification(avgRen);

    comparePlaybackProgress.style.width = `${progress * 100}%`;

    if (progress < 1) {
      compareAnimationId = requestAnimationFrame(animateCompare);
    } else {
      const fin1 = ren1[ren1.length - 1] || 0;
      const fin2 = ren2[ren2.length - 1] || 0;
      let ganador = 'Empate técnico';
      if (fin1 > fin2) ganador = `Lidera ${esp1} con ${fin1.toFixed(1)}% renovable`;
      else if (fin2 > fin1) ganador = `Lidera ${esp2} con ${fin2.toFixed(1)}% renovable`;

      comparePlaybackStatus.textContent = `Carrera completada ✓ • ${ganador}`;
      compareAnimationId = null;
      stopSonification();
      enviarComandoArduino('STOP');
    }
  }

  compareAnimationId = requestAnimationFrame(animateCompare);
}

// Top 5 Transición
function renderTop5(rankingList, isMayor) {
  top5List.innerHTML = '';
  rankingList.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'top5-item';
    const espName = NOMBRES_ESP[item.country] || item.country;
    const sign = item.diff > 0 ? '+' : '';
    const diffClass = item.diff >= 0 ? 'diff-positive' : 'diff-negative';

    el.innerHTML = `
      <span class="top5-rank">#${index + 1}</span>
      <span class="top5-name">${espName}</span>
      <span class="top5-diff ${diffClass}">${sign}${item.diff}%</span>
    `;

    el.addEventListener('click', () => {
      selectCountry(item.country, null);
    });

    top5List.appendChild(el);
  });
}

// Top 5 Generación
function renderTopGen(rankingList, isGigantes) {
  topGenList.innerHTML = '';
  rankingList.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'top5-item';
    const espName = NOMBRES_ESP[item.country] || item.country;
    const badgeClass = isGigantes ? 'diff-positive' : 'diff-negative';

    el.innerHTML = `
      <span class="top5-rank">#${index + 1}</span>
      <span class="top5-name">${espName} <small style="color:#64748b;">(${item.year})</small></span>
      <span class="top5-diff ${badgeClass}">${item.gen} TWh</span>
    `;

    el.addEventListener('click', () => {
      selectCountry(item.country, null);
    });

    topGenList.appendChild(el);
  });
}

if (btnShowTopGen) {
  btnShowTopGen.addEventListener('click', () => {
    const isHidden = topGenContainer.style.display === 'none';
    topGenContainer.style.display = isHidden ? 'flex' : 'none';
    if (isHidden) {
      renderTopGen(TOP5_GIGANTES_GEN, true);
      tabGenGigantes.classList.add('active');
      tabGenMenores.classList.remove('active');
    }
  });

  tabGenGigantes.addEventListener('click', () => {
    tabGenGigantes.classList.add('active');
    tabGenMenores.classList.remove('active');
    renderTopGen(TOP5_GIGANTES_GEN, true);
  });

  tabGenMenores.addEventListener('click', () => {
    tabGenMenores.classList.add('active');
    tabGenGigantes.classList.remove('active');
    renderTopGen(TOP5_MENORES_GEN, false);
  });
}

if (btnShowTop5) {
  btnShowTop5.addEventListener('click', () => {
    const isHidden = top5Container.style.display === 'none';
    top5Container.style.display = isHidden ? 'flex' : 'none';
    if (isHidden) {
      renderTop5(TOP5_MAYOR, true);
      tabTopMayor.classList.add('active');
      tabTopMenor.classList.remove('active');
    }
  });

  tabTopMayor.addEventListener('click', () => {
    tabTopMayor.classList.add('active');
    tabTopMenor.classList.remove('active');
    renderTop5(TOP5_MAYOR, true);
  });

  tabTopMenor.addEventListener('click', () => {
    tabTopMenor.classList.add('active');
    tabTopMayor.classList.remove('active');
    renderTop5(TOP5_MENOR, false);
  });
}

// Inicialización de la aplicación
window.addEventListener('DOMContentLoaded', async () => {
  await loadEnergyData();
  await renderMap();
});
