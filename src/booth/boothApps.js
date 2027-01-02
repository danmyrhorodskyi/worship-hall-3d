/**
 * Interactive FOH Booth Applications for Chamber Hall (hall-1).
 * 6 exact stations matching the 3D booth desk left-to-right:
 * freeshow | lighting | atem | multiview | ytmusic | x32
 */

export const BOOTH_STATIONS = [
  {
    id: 'freeshow',
    shortLabel: 'FreeShow',
    title: 'FreeShow — Презентации и тексты',
    subtitle: 'Вывод слайдов и текстов песен на ТВ в зале и в Multiview',
    accent: '#f0008c',
  },
  {
    id: 'lighting',
    shortLabel: 'Свет',
    title: 'Lightkey DMX — Сценический свет и софты',
    subtitle: 'Прямое управление 3D-приборами Камерного зала',
    accent: '#ffb870',
  },
  {
    id: 'atem',
    shortLabel: 'ATEM / OBS',
    title: 'ATEM Software Control + OBS Studio',
    subtitle: 'Переключение камер, запись и прямая трансляция',
    accent: '#ef4444',
  },
  {
    id: 'multiview',
    shortLabel: 'Multiview',
    title: 'ATEM Multiview — Монитор режиссёра',
    subtitle: 'Сетка 2+8 · клик → Preview · двойной клик → Program',
    accent: '#22c55e',
  },
  {
    id: 'ytmusic',
    shortLabel: 'YT Music',
    title: 'YouTube Music — Фоновая музыка',
    subtitle: 'Плейлист служения · сигнал идёт в X32 (CH14) и OBS',
    accent: '#ff0033',
  },
  {
    id: 'x32',
    shortLabel: 'X32',
    title: 'Behringer X32 — Цифровой микшер',
    subtitle: '16 каналов, шины, EQ/динамика и сцены пульта',
    accent: '#38bdf8',
  },
];

const FREESHOW_THEMES = [
  { id: 'nebula', label: 'Индиго', c1: '#1d1035', c2: '#0d2b45', accent: '#c084fc' },
  { id: 'amber', label: 'Тёплый', c1: '#2e160d', c2: '#141118', accent: '#fbbf24' },
  { id: 'emerald', label: 'Изумруд', c1: '#0a2b24', c2: '#0b1824', accent: '#34d399' },
  { id: 'obsidian', label: 'Чёрный', c1: '#08090c', c2: '#050507', accent: '#e2e8f0' },
];

const FREESHOW_SHOWS = [
  {
    id: 'welcome',
    title: 'Добро пожаловать',
    category: 'Собрание',
    slides: [
      { tag: 'Титул', text: 'ДОБРО ПОЖАЛОВАТЬ\nВ КАМЕРНЫЙ ЗАЛ' },
      { tag: 'Анонс', text: 'Начало служения\n11:00 · Воскресенье' },
      { tag: 'Инфо', text: 'Пожалуйста, переведите\nтелефоны в беззвучный режим' },
      { tag: 'Благословение', text: 'Пусть мир Божий\nпребудет с каждым из вас' },
    ],
  },
  {
    id: 'lord',
    title: 'Ты — наш Господь',
    category: 'Песня',
    slides: [
      { tag: 'Куплет 1', text: 'В тишине Твоего присутствия\nМы склоняем сердца пред Тобой' },
      { tag: 'Припев', text: 'Ты достоин славы и хвалы вовек\nЦарь царей и наш Спаситель' },
      { tag: 'Куплет 2', text: 'Свет Твой гонит тьму и страх\nВ Твоей любви наш дом и мир' },
      { tag: 'Бридж', text: 'Свят, свят, свят Господь Всемогущий\nВся земля полна славы Твоей' },
      { tag: 'Финал', text: 'Аллилуйя, поём Тебе слава\nНавсегда Ты рядом с нами' },
    ],
  },
  {
    id: 'grace',
    title: 'Благодать Твоя',
    category: 'Песня',
    slides: [
      { tag: 'Титул', text: 'БЛАГОДАТЬ ТВОЯ\n(Key D · 74 BPM)' },
      { tag: 'Куплет 1', text: 'Каждый новый день начинается\nС милости Твоей бесконечной' },
      { tag: 'Припев', text: 'Благодать Твоя держит меня\nИ ведёт сквозь бурю к свету' },
      { tag: 'Бридж', text: 'Не устану славить имя Твоё\nГосподь, Ты верный во все дни' },
    ],
  },
  {
    id: 'sermon',
    title: 'Проповедь · Псалом 22',
    category: 'Писание',
    slides: [
      { tag: 'Титул', text: 'ПАСТЫРЬ ДОБРЫЙ\nПсалом 22' },
      { tag: 'Стих 1', text: 'Господь — Пастырь мой;\nя ни в чём не буду нуждаться' },
      { tag: 'Стих 2', text: 'Он покоит меня на злачных пажитях\nи водит меня к водам тихим' },
      { tag: 'Стих 4', text: 'Если я пойду и долиною смертной тени,\nне убоюсь зла, потому что Ты со мной' },
    ],
  },
  {
    id: 'backgrounds',
    title: 'Фоны и заставки',
    category: 'Медиа',
    slides: [
      { tag: 'Заставка', text: '' },
      { tag: 'Слава', text: 'БОГ ЕСТЬ ЛЮБОВЬ\n1 Иоанна 4:8' },
      { tag: 'Перерыв', text: 'ОБЩЕНИЕ И КОФЕ\nВозвращаемся через 15 минут' },
    ],
  },
];

const ATEM_INPUTS = [
  { id: 'cam1', label: 'CAM 1', title: 'Общий план', camKey: 'hero' },
  { id: 'cam2', label: 'CAM 2', title: 'Зал (сбоку)', camKey: 'section' },
  { id: 'cam3', label: 'CAM 3', title: 'План сзади', camKey: 'cam1' },
  { id: 'cam4', label: 'CAM 4', title: 'Сцена справа', camKey: 'cam2' },
  { id: 'freeshow', label: 'FREESHOW', title: 'Тексты / ТВ' },
  { id: 'ytmusic', label: 'YT MUSIC', title: 'Фон / Плеер' },
  { id: 'bars', label: 'BARS', title: 'SMPTE Bars' },
  { id: 'black', label: 'BLACK', title: 'Чёрный' },
];

const YT_TRACKS = [
  {
    id: 't1',
    title: 'Warm Pad (Key C)',
    artist: 'Worship Keys · Ambient',
    category: 'Фон',
    duration: 248,
    bpm: 'Ambient',
    freq: 130.81,
    grad: 'linear-gradient(135deg, #7f1d1d, #581c87, #1e3a8a)',
  },
  {
    id: 't2',
    title: 'Свет Твоей Любви',
    artist: 'Камерное Поклонение',
    category: 'Служение',
    duration: 274,
    bpm: '72 BPM · G',
    freq: 146.83,
    grad: 'linear-gradient(135deg, #9a3412, #b45309, #1f2937)',
  },
  {
    id: 't3',
    title: 'Тихий Вечер (Piano)',
    artist: 'Instrumental Worship',
    category: 'Фон',
    duration: 312,
    bpm: '64 BPM · F',
    freq: 174.61,
    grad: 'linear-gradient(135deg, #064e3b, #155e75, #0f172a)',
  },
  {
    id: 't4',
    title: 'Благодать (Acoustic)',
    artist: 'Live Session · Hall 1',
    category: 'Служение',
    duration: 256,
    bpm: '74 BPM · D',
    freq: 146.83,
    grad: 'linear-gradient(135deg, #4c1d95, #1d4ed8, #0f172a)',
  },
  {
    id: 't5',
    title: 'Молитва · Deep Pad',
    artist: 'Prayer Atmosphere',
    category: 'Фон',
    duration: 360,
    bpm: 'Ambient · E',
    freq: 164.81,
    grad: 'linear-gradient(135deg, #1e293b, #312e81, #0c4a6e)',
  },
  {
    id: 't6',
    title: 'Мы Благодарны',
    artist: 'Youth Worship Acoustic',
    category: 'Служение',
    duration: 238,
    bpm: '82 BPM · A',
    freq: 110.0,
    grad: 'linear-gradient(135deg, #831843, #9d174d, #1e1b4b)',
  },
];

const CROSS_SWATCHES = [
  { label: 'Тёпл.', r: 1.0, g: 0.945, b: 0.863 },
  { label: 'Бел.', r: 1.0, g: 1.0, b: 1.0 },
  { label: 'Янт.', r: 1.0, g: 0.62, b: 0.2 },
  { label: 'Крас.', r: 1.0, g: 0.22, b: 0.2 },
  { label: 'Син.', r: 0.2, g: 0.48, b: 1.0 },
  { label: 'Пурп.', r: 0.68, g: 0.28, b: 1.0 },
];

const X32_COLORS = {
  blue: '#0284c7',
  cyan: '#0891b2',
  green: '#059669',
  amber: '#d97706',
  yellow: '#ca8a04',
  red: '#dc2626',
  purple: '#7c3aed',
};

function makeInitialX32Channels() {
  const ch = [
    { id: 0, code: 'CH01', name: 'Lead Voc', color: 'blue', fader: 0.78, mute: false, solo: false, active: 0.72, gain: 32, lowCut: true, eq: [0, -2, 3, 2] },
    { id: 1, code: 'CH02', name: 'BGV 1', color: 'blue', fader: 0.66, mute: false, solo: false, active: 0.48, gain: 28, lowCut: true, eq: [-1, 0, 2, 1] },
    { id: 2, code: 'CH03', name: 'BGV 2', color: 'blue', fader: 0.62, mute: true, solo: false, active: 0.36, gain: 27, lowCut: true, eq: [0, 0, 1, 1] },
    { id: 3, code: 'CH04', name: 'Pastor', color: 'cyan', fader: 0.74, mute: false, solo: false, active: 0.56, gain: 30, lowCut: true, eq: [-2, -3, 2, 3] },
    { id: 4, code: 'CH05', name: 'Acoustic', color: 'green', fader: 0.68, mute: false, solo: false, active: 0.52, gain: 18, lowCut: true, eq: [-1, -2, 1, 4] },
    { id: 5, code: 'CH06', name: 'E-Guitar', color: 'green', fader: 0.54, mute: true, solo: false, active: 0.35, gain: 16, lowCut: true, eq: [0, -1, 3, 0] },
    { id: 6, code: 'CH07', name: 'Bass', color: 'amber', fader: 0.64, mute: false, solo: false, active: 0.55, gain: 14, lowCut: false, eq: [3, 1, -2, 0] },
    { id: 7, code: 'CH08', name: 'Keys L/R', color: 'purple', fader: 0.7, mute: false, solo: false, active: 0.62, gain: 12, lowCut: false, eq: [1, -1, 0, 2] },
    { id: 8, code: 'CH09', name: 'Cajon', color: 'amber', fader: 0.62, mute: false, solo: false, active: 0.44, gain: 24, lowCut: false, eq: [4, -3, 2, 1] },
    { id: 9, code: 'CH10', name: 'OH L', color: 'amber', fader: 0.48, mute: true, solo: false, active: 0.25, gain: 22, lowCut: true, eq: [-2, 0, 0, 2] },
    { id: 10, code: 'CH11', name: 'OH R', color: 'amber', fader: 0.48, mute: true, solo: false, active: 0.25, gain: 22, lowCut: true, eq: [-2, 0, 0, 2] },
    { id: 11, code: 'CH12', name: 'Room L', color: 'cyan', fader: 0.42, mute: false, solo: false, active: 0.32, gain: 20, lowCut: true, eq: [0, -2, 1, 0] },
    { id: 12, code: 'CH13', name: 'FreeShow', color: 'purple', fader: 0.58, mute: false, solo: false, active: 0.14, gain: 8, lowCut: false, eq: [0, 0, 0, 0] },
    { id: 13, code: 'CH14', name: 'YT Music', color: 'red', fader: 0.72, mute: false, solo: false, active: 0.0, gain: 10, lowCut: false, eq: [1, 0, 0, 1] },
    { id: 14, code: 'CH15', name: 'Click', color: 'yellow', fader: 0.38, mute: true, solo: false, active: 0.0, gain: 6, lowCut: false, eq: [0, 0, 2, 0] },
    { id: 15, code: 'CH16', name: 'Talkback', color: 'yellow', fader: 0.5, mute: true, solo: false, active: 0.0, gain: 26, lowCut: true, eq: [0, -2, 3, 2] },
  ];
  const buses = [
    { id: 16, code: 'BUS1', name: 'Mon Left', color: 'cyan', fader: 0.7, mute: false, solo: false, active: 0.5, gain: 0, lowCut: false, eq: [0, -1, 1, 0] },
    { id: 17, code: 'BUS2', name: 'Mon Right', color: 'cyan', fader: 0.7, mute: false, solo: false, active: 0.48, gain: 0, lowCut: false, eq: [0, -1, 1, 0] },
    { id: 18, code: 'BUS3', name: 'IEM Band', color: 'green', fader: 0.76, mute: false, solo: false, active: 0.6, gain: 0, lowCut: false, eq: [0, 0, 0, 0] },
    { id: 19, code: 'BUS4', name: 'Stream', color: 'red', fader: 0.82, mute: false, solo: false, active: 0.66, gain: 0, lowCut: false, eq: [1, 0, 1, 2] },
    { id: 20, code: 'BUS5', name: 'Reverb', color: 'purple', fader: 0.56, mute: false, solo: false, active: 0.4, gain: 0, lowCut: true, eq: [-2, 0, 0, -1] },
    { id: 21, code: 'BUS6', name: 'Delay', color: 'purple', fader: 0.48, mute: false, solo: false, active: 0.3, gain: 0, lowCut: true, eq: [-3, 0, 1, -2] },
    { id: 22, code: 'DCA1', name: 'Vocals', color: 'blue', fader: 0.78, mute: false, solo: false, active: 0.64, gain: 0, lowCut: false, eq: [0, 0, 0, 0] },
    { id: 23, code: 'DCA2', name: 'Band', color: 'amber', fader: 0.72, mute: false, solo: false, active: 0.58, gain: 0, lowCut: false, eq: [0, 0, 0, 0] },
  ];
  return { channels: ch, buses, master: { code: 'LR', name: 'MAIN LR', color: 'yellow', fader: 0.78, mute: false, solo: false } };
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function fmtHms(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function faderToDb(val) {
  if (val <= 0.01) return '-∞';
  const db = (val - 0.75) * 40;
  return `${db > 0 ? '+' : ''}${db.toFixed(1)}`;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function rgbToHex(r, g, b) {
  const toH = (x) => Math.round(clamp(x, 0, 1) * 255).toString(16).padStart(2, '0');
  return `#${toH(r)}${toH(g)}${toH(b)}`;
}

export function createBoothController(deps) {
  const overlay = document.getElementById('booth-app-overlay');
  const bodyEl = document.getElementById('booth-app-body');
  const switcherEl = document.getElementById('booth-app-switcher');
  const titleEl = document.getElementById('booth-app-title');
  const subtitleEl = document.getElementById('booth-app-subtitle');
  const closeBtn = document.getElementById('booth-app-close');

  let activeStationId = null;
  let timerId = null;
  let lastTickMs = performance.now();

  // Persistent app states across station switches
  const fsState = {
    showId: 'lord',
    slideIdx: 1,
    themeId: 'nebula',
    fontScale: 1.0,
    clearBg: false,
    clearText: false,
    sendToTv: true,
    hasPushedOnce: false,
  };

  const atemState = {
    splitMode: 'both', // 'both' | 'atem' | 'obs'
    program: 'cam1',
    preview: 'cam2',
    style: 'MIX',
    tbar: 0, // 0..1
    key1: false,
    ftb: false,
    autoAnim: null,
  };

  const obsState = {
    scene: 'Общий план',
    sources: [
      { id: 'atem', name: 'ATEM Video Capture', visible: true },
      { id: 'fs', name: 'FreeShow Lower-Third', visible: true },
      { id: 'logo', name: 'Логотип зала', visible: true },
      { id: 'x32', name: 'X32 USB Audio', visible: true },
    ],
    streaming: false,
    recording: false,
    streamSec: 0,
    recSec: 0,
    muted: { x32: false, yt: false, room: false },
  };

  const ytState = {
    trackIdx: 0,
    playing: false,
    posSec: 28,
    volume: 0.72,
    shuffle: false,
    repeat: false,
    filter: 'all', // 'all' | 'Служение' | 'Фон'
    synthEnabled: false,
    audioCtx: null,
    oscNodes: null,
    gainNode: null,
  };

  const x32State = {
    ...makeInitialX32Channels(),
    layer: 'ch1', // 'ch1' | 'ch9' | 'bus'
    selectedId: 0,
    activeScene: 'worship',
  };

  // Optional gentle Web Audio ambient pad when user enables sound inside YT Music
  function stopSynth() {
    if (ytState.oscNodes) {
      ytState.oscNodes.forEach((o) => {
        try { o.stop(); } catch { /* noop */ }
      });
      ytState.oscNodes = null;
    }
    if (ytState.audioCtx) {
      try { ytState.audioCtx.suspend(); } catch { /* noop */ }
    }
  }

  function syncSynth() {
    if (!ytState.playing || !ytState.synthEnabled) {
      stopSynth();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ytState.audioCtx) {
        ytState.audioCtx = new AC();
        ytState.gainNode = ytState.audioCtx.createGain();
        ytState.gainNode.connect(ytState.audioCtx.destination);
      }
      if (ytState.audioCtx.state === 'suspended') {
        ytState.audioCtx.resume();
      }
      stopSynth();
      ytState.audioCtx.resume();
      const track = YT_TRACKS[ytState.trackIdx];
      const base = track.freq || 130.81;
      const filter = ytState.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      filter.connect(ytState.gainNode);
      const ytCh = x32State.channels[13];
      const gainMul = ytCh && !ytCh.mute && !x32State.master.mute ? ytCh.fader * x32State.master.fader : 0;
      ytState.gainNode.gain.value = 0.045 * ytState.volume * gainMul;
      const freqs = [base, base * 1.5, base * 2, base * 1.25];
      ytState.oscNodes = freqs.map((f, i) => {
        const osc = ytState.audioCtx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        osc.detune.value = (i - 1.5) * 4;
        osc.connect(filter);
        osc.start();
        return osc;
      });
    } catch {
      ytState.synthEnabled = false;
    }
  }

  function updateSynthGain() {
    if (!ytState.gainNode || !ytState.audioCtx) return;
    const ytCh = x32State.channels[13];
    const gainMul = ytCh && !ytCh.mute && !x32State.master.mute ? ytCh.fader * x32State.master.fader : 0;
    try {
      ytState.gainNode.gain.setTargetAtTime(
        ytState.playing && ytState.synthEnabled ? 0.045 * ytState.volume * gainMul : 0,
        ytState.audioCtx.currentTime,
        0.08
      );
    } catch { /* noop */ }
  }

  function getActiveShow() {
    return FREESHOW_SHOWS.find((s) => s.id === fsState.showId) || FREESHOW_SHOWS[0];
  }

  function getActiveSlide() {
    const show = getActiveShow();
    return show.slides[Math.min(show.slides.length - 1, Math.max(0, fsState.slideIdx))] || show.slides[0];
  }

  function getActiveTheme() {
    return FREESHOW_THEMES.find((t) => t.id === fsState.themeId) || FREESHOW_THEMES[0];
  }

  function drawFreeShowSlideToCanvas(canvas, showTag = false) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const theme = getActiveTheme();
    const slide = getActiveSlide();

    if (fsState.clearBg) {
      ctx.fillStyle = '#030406';
      ctx.fillRect(0, 0, w, h);
    } else {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, theme.c1);
      g.addColorStop(1, theme.c2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const rg = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.03, w * 0.5, h * 0.42, w * 0.48);
      rg.addColorStop(0, `${theme.accent}33`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }

    if (!fsState.clearText && slide.text) {
      const lines = slide.text.split('\n');
      const baseFont = Math.round(h * 0.088 * fsState.fontScale);
      ctx.font = `700 ${baseFont}px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = Math.round(h * 0.025);
      ctx.fillStyle = '#ffffff';
      const lineH = baseFont * 1.28;
      const startY = h / 2 - ((lines.length - 1) * lineH) / 2;
      lines.forEach((line, i) => {
        ctx.fillText(line, w / 2, startY + i * lineH, w * 0.88);
      });
      ctx.shadowBlur = 0;
    }

    if (showTag && slide.tag) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(8, 8, Math.max(70, slide.tag.length * 8 + 16), 20);
      ctx.fillStyle = '#ff9bd4';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(slide.tag.toUpperCase(), 16, 18);
    }
  }

  function pushFreeshowTo3D() {
    if (!deps.onFreeshowOutput) return;
    if (fsState.sendToTv && fsState.hasPushedOnce) {
      deps.onFreeshowOutput(true, (canvas) => drawFreeShowSlideToCanvas(canvas, false));
    } else if (!fsState.sendToTv) {
      deps.onFreeshowOutput(false, null);
    }
  }

  function ensureTimer() {
    const needTick =
      Boolean(activeStationId) ||
      obsState.streaming ||
      obsState.recording ||
      ytState.playing ||
      Boolean(atemState.autoAnim);
    if (needTick && timerId === null) {
      lastTickMs = performance.now();
      timerId = window.setInterval(onTick, 160);
    } else if (!needTick && timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function getAudioLevels() {
    const t = performance.now() / 1000;
    const ytActive = ytState.playing ? 0.65 * ytState.volume : 0;
    const ytCh = x32State.channels[13];
    const ytPost = ytCh && !ytCh.mute ? ytActive * ytCh.fader : 0;
    const masterGain = x32State.master.mute ? 0 : x32State.master.fader;
    const roomActive = !x32State.channels[3].mute ? 0.34 + 0.14 * Math.sin(t * 6.2) : 0;
    const x32Mix = Math.min(
      1,
      (0.28 + 0.18 * Math.sin(t * 4.3) + 0.12 * Math.cos(t * 9.1) + ytPost * 0.55) * masterGain
    );
    return {
      ytPost: Math.min(1, ytPost * masterGain),
      room: Math.min(1, roomActive * masterGain),
      x32Mix: Math.max(0, x32Mix),
    };
  }

  function onTick() {
    const now = performance.now();
    const dt = Math.min(0.5, (now - lastTickMs) / 1000);
    lastTickMs = now;

    if (obsState.streaming) obsState.streamSec += dt;
    if (obsState.recording) obsState.recSec += dt;

    if (ytState.playing) {
      const tr = YT_TRACKS[ytState.trackIdx];
      ytState.posSec += dt;
      if (ytState.posSec >= tr.duration) {
        if (ytState.repeat) {
          ytState.posSec = 0;
        } else {
          ytState.trackIdx = ytState.shuffle
            ? Math.floor(Math.random() * YT_TRACKS.length)
            : (ytState.trackIdx + 1) % YT_TRACKS.length;
          ytState.posSec = 0;
          syncSynth();
        }
        if (activeStationId === 'ytmusic') renderStation();
      }
    }

    if (atemState.autoAnim) {
      const p = Math.min(1, (now - atemState.autoAnim.start) / 900);
      atemState.tbar = atemState.autoAnim.fromTop ? p : 1 - p;
      if (p >= 1) {
        const tmp = atemState.program;
        atemState.program = atemState.preview;
        atemState.preview = tmp;
        atemState.tbar = 0;
        atemState.autoAnim = null;
        if (activeStationId === 'atem' || activeStationId === 'multiview') {
          renderStation();
        }
      } else if (activeStationId === 'atem') {
        const slider = bodyEl?.querySelector('#atem-tbar');
        if (slider) slider.value = String(Math.round(atemState.tbar * 100));
      }
    }

    if (activeStationId === 'atem') {
      updateAtemObsLiveDom();
    } else if (activeStationId === 'multiview') {
      updateMultiviewLiveDom();
    } else if (activeStationId === 'ytmusic') {
      updateYtLiveDom();
    } else if (activeStationId === 'x32') {
      updateX32MetersDom();
    }

    ensureTimer();
  }

  // ---- ATEM helpers ----
  function performCut() {
    const tmp = atemState.program;
    atemState.program = atemState.preview;
    atemState.preview = tmp;
    atemState.tbar = 0;
    atemState.autoAnim = null;
    if (activeStationId === 'atem' || activeStationId === 'multiview') renderStation();
  }

  function performAuto() {
    if (atemState.autoAnim) return;
    atemState.autoAnim = { start: performance.now(), fromTop: atemState.tbar < 0.5 };
    ensureTimer();
  }

  // ---- Draw simulated broadcast feeds for Multiview & OBS ----
  function drawBroadcastTile(ctx, w, h, inputId, labelOverride = null) {
    const t = performance.now() / 1000;
    const ch = deps.getChamberState ? deps.getChamberState() : null;
    const crossCol = ch?.cross?.dimmer > 0.05 ? rgbToHex(ch.cross.r, ch.cross.g, ch.cross.b) : '#fbbf24';
    const sbDim = Math.max(ch?.softboxes?.stage?.dimmer || 0, ch?.softboxes?.wall?.dimmer || 0);

    if (inputId === 'black') {
      ctx.fillStyle = '#040405';
      ctx.fillRect(0, 0, w, h);
    } else if (inputId === 'bars') {
      const cols = ['#e5e7eb', '#eab308', '#06b6d4', '#22c55e', '#d946ef', '#ef4444', '#2563eb'];
      cols.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect((i * w) / 7, 0, w / 7 + 1, h * 0.72);
      });
      const bot = ['#1d4ed8', '#111', '#c026d3', '#111', '#0891b2', '#111', '#d4d4d8'];
      bot.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect((i * w) / 7, h * 0.72, w / 7 + 1, h * 0.28);
      });
    } else if (inputId === 'freeshow') {
      const tmp = document.createElement('canvas');
      tmp.width = Math.max(256, Math.round(w));
      tmp.height = Math.max(144, Math.round(h));
      drawFreeShowSlideToCanvas(tmp, false);
      ctx.drawImage(tmp, 0, 0, w, h);
    } else if (inputId === 'ytmusic') {
      const tr = YT_TRACKS[ytState.trackIdx];
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#3a0b0b');
      g.addColorStop(1, '#121216');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ff0033';
      ctx.beginPath();
      ctx.arc(w * 0.14, h * 0.24, Math.max(6, h * 0.08), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.max(10, Math.round(h * 0.13))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(tr.title, w * 0.5, h * 0.48, w * 0.85);
      ctx.fillStyle = '#fda4af';
      ctx.font = `${Math.max(8, Math.round(h * 0.08))}px sans-serif`;
      ctx.fillText(ytState.playing ? '▶ PLAYING' : '❚❚ PAUSED', w * 0.5, h * 0.65);
      ctx.textAlign = 'left';
    } else {
      // Stylized live camera feed preview synced with hall lighting colors
      const skyG = ctx.createLinearGradient(0, 0, 0, h);
      skyG.addColorStop(0, sbDim > 0.2 ? '#232833' : '#10141c');
      skyG.addColorStop(1, '#0c1012');
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, w, h);

      // Curtain glow behind cross
      const cx = inputId === 'cam4' ? w * 0.38 : inputId === 'cam2' ? w * 0.62 : w * 0.5;
      const halo = ctx.createRadialGradient(cx, h * 0.38, 4, cx, h * 0.38, w * 0.34);
      halo.addColorStop(0, `${crossCol}${ch?.cross?.dimmer > 0.05 ? '66' : '22'}`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Stage deck
      ctx.fillStyle = '#25322b';
      ctx.fillRect(0, h * 0.68, w, h * 0.32);

      // Subtle architectural cross silhouette
      ctx.fillStyle = '#2b2e33';
      ctx.fillRect(cx - w * 0.012, h * 0.16, w * 0.024, h * 0.42);
      ctx.fillRect(cx - w * 0.065, h * 0.28, w * 0.13, h * 0.032);

      // Pew rows foreground hints for cam1 / cam3
      if (inputId === 'cam1' || inputId === 'cam3') {
        ctx.fillStyle = '#5c3118';
        for (let r = 0; r < 3; r++) {
          ctx.fillRect(w * 0.08, h * (0.74 + r * 0.08), w * 0.34, h * 0.032);
          ctx.fillRect(w * 0.58, h * (0.74 + r * 0.08), w * 0.34, h * 0.032);
        }
      }

      // Live tally shimmer dot
      const pulse = 0.65 + 0.35 * Math.sin(t * 3 + inputId.length);
      ctx.fillStyle = `rgba(255,255,255,${(0.06 * pulse).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Optional Key 1 FreeShow lower-third on Program
    if (atemState.key1 && labelOverride === 'PROGRAM') {
      ctx.fillStyle = 'rgba(18, 12, 28, 0.82)';
      ctx.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.2);
      ctx.fillStyle = '#f0008c';
      ctx.fillRect(w * 0.08, h * 0.72, 4, h * 0.2);
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.max(10, Math.round(h * 0.08))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(getActiveSlide().text.split('\n')[0] || 'FreeShow', w * 0.5, h * 0.835, w * 0.78);
      ctx.textAlign = 'left';
    }

    if (atemState.ftb && labelOverride === 'PROGRAM') {
      ctx.fillStyle = 'rgba(0,0,0,0.96)';
      ctx.fillRect(0, 0, w, h);
    }

    // Label pill
    const meta = ATEM_INPUTS.find((x) => x.id === inputId);
    const pillText = labelOverride
      ? `${labelOverride} · ${meta?.label || inputId}`
      : meta?.label || inputId;
    const pillH = Math.max(16, Math.round(h * 0.13));
    const pillW = Math.min(w - 16, Math.max(72, pillText.length * Math.max(6, h * 0.055) + 14));
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect((w - pillW) / 2, h - pillH - 6, pillW, pillH);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(9, Math.round(pillH * 0.62))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pillText, w / 2, h - pillH / 2 - 6);
    ctx.textAlign = 'left';
  }

  // ---- Header Switcher ----
  function renderSwitcher() {
    if (!switcherEl) return;
    switcherEl.innerHTML = '';
    BOOTH_STATIONS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `booth-switch-btn${st.id === activeStationId ? ' active' : ''}`;
      btn.style.setProperty('--st-accent', st.accent);
      btn.dataset.boothOpen = st.id;
      btn.textContent = st.shortLabel;
      btn.addEventListener('click', () => openStation(st.id));
      switcherEl.appendChild(btn);
    });
  }

  // ---- 1. FreeShow Renderer ----
  function renderFreeShow() {
    const show = getActiveShow();
    const theme = getActiveTheme();
    bodyEl.innerHTML = `
      <div class="app-freeshow">
        <aside class="fs-sidebar">
          <div class="fs-brand">FreeShow <span>v1.3</span></div>
          <div class="fs-section-label">ПРОЕКТ · СЛУЖЕНИЕ</div>
          <div class="fs-show-list">
            ${FREESHOW_SHOWS.map((s) => `
              <button type="button" class="fs-show-item${s.id === fsState.showId ? ' active' : ''}" data-fs-show="${s.id}">
                <span class="fs-show-name">${s.title}</span>
                <span class="fs-show-cat">${s.category}</span>
              </button>
            `).join('')}
          </div>
          <div class="fs-section-label" style="margin-top:10px">ФОН / ТЕМА</div>
          <div class="fs-themes">
            ${FREESHOW_THEMES.map((th) => `
              <button type="button" class="fs-theme-btn${th.id === fsState.themeId ? ' active' : ''}" data-fs-theme="${th.id}" style="background:linear-gradient(135deg,${th.c1},${th.c2})">
                ${th.label}
              </button>
            `).join('')}
          </div>
        </aside>

        <section class="fs-center">
          <div class="fs-toolbar">
            <span class="fs-current-title">${show.title}</span>
            <div class="fs-font-controls">
              <button type="button" class="fs-mini-btn" id="fs-font-down" title="Меньше">A−</button>
              <span id="fs-font-val">${Math.round(fsState.fontScale * 100)}%</span>
              <button type="button" class="fs-mini-btn" id="fs-font-up" title="Больше">A+</button>
            </div>
          </div>
          <div class="fs-slide-grid">
            ${show.slides.map((sl, idx) => `
              <button type="button" class="fs-slide-card${idx === fsState.slideIdx && !fsState.clearText ? ' is-live' : ''}" data-fs-slide="${idx}" style="background:linear-gradient(135deg,${theme.c1},${theme.c2})">
                <span class="fs-slide-tag">${sl.tag}</span>
                <span class="fs-slide-text">${(sl.text || '(только фон)').replace(/\n/g, '<br/>')}</span>
              </button>
            `).join('')}
          </div>
        </section>

        <aside class="fs-output">
          <div class="fs-output-head">
            <span class="fs-live-pill">LIVE OUTPUT</span>
            <label class="fs-tv-toggle">
              <input type="checkbox" id="fs-send-tv" ${fsState.sendToTv ? 'checked' : ''} />
              <span>На 3D ТВ</span>
            </label>
          </div>
          <canvas id="fs-output-canvas" width="512" height="288" class="fs-out-canvas"></canvas>
          <div class="fs-clear-grid">
            <button type="button" class="fs-clear-btn danger" id="fs-clear-all">Очистить всё</button>
            <button type="button" class="fs-clear-btn${fsState.clearBg ? ' active' : ''}" id="fs-clear-bg">Очистить фон</button>
            <button type="button" class="fs-clear-btn${fsState.clearText ? ' active' : ''}" id="fs-clear-text">Очистить текст</button>
          </div>
          <div class="fs-hint">Клик по любому слайду сразу отправляет его на потолочный ТВ в Камерном зале и на плитку FREESHOW в Multiview.</div>
        </aside>
      </div>
    `;

    drawFreeShowSlideToCanvas(bodyEl.querySelector('#fs-output-canvas'), true);

    bodyEl.querySelectorAll('[data-fs-show]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fsState.showId = btn.dataset.fsShow;
        fsState.slideIdx = 0;
        fsState.clearText = false;
        fsState.hasPushedOnce = true;
        pushFreeshowTo3D();
        renderFreeShow();
      });
    });

    bodyEl.querySelectorAll('[data-fs-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fsState.themeId = btn.dataset.fsTheme;
        fsState.clearBg = false;
        fsState.hasPushedOnce = true;
        pushFreeshowTo3D();
        renderFreeShow();
      });
    });

    bodyEl.querySelectorAll('[data-fs-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fsState.slideIdx = Number(btn.dataset.fsSlide);
        fsState.clearText = false;
        fsState.clearBg = false;
        fsState.hasPushedOnce = true;
        pushFreeshowTo3D();
        renderFreeShow();
      });
    });

    bodyEl.querySelector('#fs-font-down')?.addEventListener('click', () => {
      fsState.fontScale = clamp(fsState.fontScale - 0.1, 0.7, 1.4);
      fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
      renderFreeShow();
    });
    bodyEl.querySelector('#fs-font-up')?.addEventListener('click', () => {
      fsState.fontScale = clamp(fsState.fontScale + 0.1, 0.7, 1.4);
      fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
      renderFreeShow();
    });
    bodyEl.querySelector('#fs-send-tv')?.addEventListener('change', (e) => {
      fsState.sendToTv = Boolean(e.target.checked);
      if (fsState.sendToTv) fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
    });
    bodyEl.querySelector('#fs-clear-all')?.addEventListener('click', () => {
      fsState.clearBg = true;
      fsState.clearText = true;
      fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
      renderFreeShow();
    });
    bodyEl.querySelector('#fs-clear-bg')?.addEventListener('click', () => {
      fsState.clearBg = !fsState.clearBg;
      fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
      renderFreeShow();
    });
    bodyEl.querySelector('#fs-clear-text')?.addEventListener('click', () => {
      fsState.clearText = !fsState.clearText;
      fsState.hasPushedOnce = true;
      pushFreeshowTo3D();
      renderFreeShow();
    });
  }

  // ---- 2. Lighting Controller Renderer ----
  function renderLighting() {
    const ch = deps.getChamberState();
    const houseDim = Math.round((ch?.house?.dimmer ?? 1) * 100);
    const sbStage = ch?.softboxes?.stage || { dimmer: 0, cct: 4500 };
    const sbWall = ch?.softboxes?.wall || { dimmer: 0, cct: 4500 };
    const cross = ch?.cross || { dimmer: 0, r: 1, g: 0.945, b: 0.863 };
    const leds = ch?.leds || [];
    const ledLabels = ['ВЛ', 'ВП', 'НЛ', 'НП'];

    const crossHex = cross.dimmer > 0.02 ? rgbToHex(cross.r, cross.g, cross.b) : '#2a2e36';
    const sbStageCol = sbStage.dimmer > 0.02 ? (sbStage.cct < 3800 ? '#ffb866' : sbStage.cct > 5300 ? '#b8daff' : '#fff1d6') : '#2a2e36';
    const sbWallCol = sbWall.dimmer > 0.02 ? (sbWall.cct < 3800 ? '#ffb866' : sbWall.cct > 5300 ? '#b8daff' : '#fff1d6') : '#2a2e36';

    bodyEl.innerHTML = `
      <div class="app-lighting">
        <div class="lt-top-row">
          <div class="lt-cues-card">
            <div class="lt-label">СЦЕНИЧЕСКИЕ КЬЮ (ОДИН КЛИК)</div>
            <div class="lt-cue-grid">
              <button type="button" class="lt-cue" data-lt-cue="hall" style="--c:#94a3b8">Сбор / Зал</button>
              <button type="button" class="lt-cue" data-lt-cue="worship" style="--c:#8b5cf6">Поклонение</button>
              <button type="button" class="lt-cue" data-lt-cue="preach" style="--c:#f59e0b">Проповедь</button>
              <button type="button" class="lt-cue" data-lt-cue="sunset" style="--c:#ea580c">Закат</button>
              <button type="button" class="lt-cue" data-lt-cue="wave" style="--c:#0284c7">Волна (Чейз)</button>
              <button type="button" class="lt-cue lt-blackout" data-lt-cue="blackout" style="--c:#dc2626">Blackout</button>
            </div>
          </div>

          <div class="lt-viz-card">
            <div class="lt-label">КАРТА ПРИБОРОВ (LIVE 3D)</div>
            <div class="lt-stage-map">
              <div class="lt-viz-row">
                ${Array.from({ length: 6 }, (_, i) => `<span class="lt-dot-ceil" style="opacity:${0.18 + (ch.house.dimmer ?? 0) * 0.82}" title="Деж. LED ${i + 1}"></span>`).join('')}
              </div>
              <div class="lt-viz-row">
                <span class="lt-sb-pill" style="background:${sbStageCol};opacity:${0.35 + sbStage.dimmer * 0.65}">СЦЕНА ×2</span>
                <span class="lt-sb-pill" style="background:${sbWallCol};opacity:${0.35 + sbWall.dimmer * 0.65}">СТЕНА</span>
              </div>
              <div class="lt-viz-row lt-viz-back">
                <span class="lt-led-dot" style="background:${(leds[0]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[0]?.r ?? 0, leds[0]?.g ?? 0, leds[0]?.b ?? 0) : '#2a2e36'}">ВЛ</span>
                <span class="lt-cross-badge" style="border-color:${crossHex};box-shadow:${cross.dimmer > 0.02 ? `0 0 12px ${crossHex}` : 'none'}">✚</span>
                <span class="lt-led-dot" style="background:${(leds[1]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[1]?.r ?? 0, leds[1]?.g ?? 0, leds[1]?.b ?? 0) : '#2a2e36'}">ВП</span>
              </div>
              <div class="lt-viz-row lt-viz-back">
                <span class="lt-led-dot" style="background:${(leds[2]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[2]?.r ?? 0, leds[2]?.g ?? 0, leds[2]?.b ?? 0) : '#2a2e36'}">НЛ</span>
                <span class="lt-led-dot" style="background:${(leds[3]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[3]?.r ?? 0, leds[3]?.g ?? 0, leds[3]?.b ?? 0) : '#2a2e36'}">НП</span>
              </div>
            </div>
          </div>
        </div>

        <div class="lt-fader-bank">
          <div class="lt-strip">
            <span class="lt-strip-title">Дежурн.</span>
            <span class="lt-strip-val" id="lt-val-house">${houseDim}%</span>
            <input type="range" class="lt-vfader" id="lt-house-dim" min="0" max="100" value="${houseDim}" />
            <span class="lt-strip-sub">Потолок ×6</span>
          </div>

          <div class="lt-strip">
            <span class="lt-strip-title">Софт Сцена</span>
            <span class="lt-strip-val" id="lt-val-sbs">${Math.round(sbStage.dimmer * 100)}%</span>
            <input type="range" class="lt-vfader" id="lt-sbs-dim" min="0" max="100" value="${Math.round(sbStage.dimmer * 100)}" />
            <input type="range" class="lt-cct-slider" id="lt-sbs-cct" min="2700" max="6500" step="100" value="${sbStage.cct}" />
            <span class="lt-strip-sub" id="lt-val-sbs-cct">${sbStage.cct}K</span>
          </div>

          <div class="lt-strip">
            <span class="lt-strip-title">Софт Стена</span>
            <span class="lt-strip-val" id="lt-val-sbw">${Math.round(sbWall.dimmer * 100)}%</span>
            <input type="range" class="lt-vfader" id="lt-sbw-dim" min="0" max="100" value="${Math.round(sbWall.dimmer * 100)}" />
            <input type="range" class="lt-cct-slider" id="lt-sbw-cct" min="2700" max="6500" step="100" value="${sbWall.cct}" />
            <span class="lt-strip-sub" id="lt-val-sbw-cct">${sbWall.cct}K</span>
          </div>

          <div class="lt-strip lt-strip-cross">
            <span class="lt-strip-title">Крест RGB</span>
            <span class="lt-strip-val" id="lt-val-cross">${Math.round(cross.dimmer * 100)}%</span>
            <input type="range" class="lt-vfader" id="lt-cross-dim" min="0" max="100" value="${Math.round(cross.dimmer * 100)}" />
            <div class="lt-swatches">
              ${CROSS_SWATCHES.map((sw, idx) => `<button type="button" class="lt-sw" data-lt-cross-sw="${idx}" style="background:${rgbToHex(sw.r, sw.g, sw.b)}" title="${sw.label}"></button>`).join('')}
            </div>
          </div>

          ${ledLabels.map((lbl, i) => `
            <div class="lt-strip">
              <span class="lt-strip-title">LED ${lbl}</span>
              <span class="lt-strip-val" id="lt-val-led-${i}">${Math.round((leds[i]?.dimmer ?? 0) * 100)}%</span>
              <input type="range" class="lt-vfader" data-lt-led-dim="${i}" min="0" max="100" value="${Math.round((leds[i]?.dimmer ?? 0) * 100)}" />
              <div class="lt-swatches">
                <button type="button" class="lt-sw" data-lt-led-col="${i}:w" style="background:#fffdf4" title="Белый"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${i}:b" style="background:#2563eb" title="Синий"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${i}:p" style="background:#9333ea" title="Пурпур"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${i}:o" style="background:#ea580c" title="Янтарь"></button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="lt-chase-bar">
          <span class="lt-label">ЧЕЙЗЫ FREECOLOR:</span>
          <button type="button" class="lt-chase-btn${!ch.activeChase ? ' active' : ''}" data-lt-chase="">Стоп</button>
          <button type="button" class="lt-chase-btn${ch.activeChase === 'chase_wave' ? ' active' : ''}" data-lt-chase="chase_wave">Волна</button>
          <button type="button" class="lt-chase-btn${ch.activeChase === 'chase_runner' ? ' active' : ''}" data-lt-chase="chase_runner">Бегущий</button>
          <button type="button" class="lt-chase-btn${ch.activeChase === 'chase_spectrum' ? ' active' : ''}" data-lt-chase="chase_spectrum">Радуга</button>
          <button type="button" class="lt-chase-btn${ch.activeChase === 'chase_pulse' ? ' active' : ''}" data-lt-chase="chase_pulse">Пульс</button>
        </div>
      </div>
    `;

    // Bind cue pads
    bodyEl.querySelectorAll('[data-lt-cue]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cue = btn.dataset.ltCue;
        if (cue === 'hall') {
          deps.setChamberHouse({ dimmer: 1.0 });
          deps.setChamberSoftbox({ dimmer: 0, cct: 4500 }, 'all');
          deps.setChamberCross({ dimmer: 0.25, r: 1, g: 0.945, b: 0.863 });
          deps.setChamberLedPreset('off');
        } else if (cue === 'worship') {
          deps.setChamberHouse({ dimmer: 0.08 });
          deps.setChamberSoftbox({ dimmer: 0.5, cct: 3400 }, 'stage');
          deps.setChamberSoftbox({ dimmer: 0.15, cct: 5600 }, 'wall');
          deps.setChamberCross({ dimmer: 1.0, r: 0.35, g: 0.52, b: 1.0 });
          deps.setChamberLedPreset('worship');
        } else if (cue === 'preach') {
          deps.setChamberHouse({ dimmer: 0.3 });
          deps.setChamberSoftbox({ dimmer: 1.0, cct: 4200 }, 'stage');
          deps.setChamberSoftbox({ dimmer: 0.75, cct: 4500 }, 'wall');
          deps.setChamberCross({ dimmer: 0.65, r: 1.0, g: 0.945, b: 0.863 });
          deps.setChamberLedPreset('off');
        } else if (cue === 'sunset') {
          deps.setChamberHouse({ dimmer: 0.0 });
          deps.setChamberSoftbox({ dimmer: 0.45, cct: 2700 }, 'stage');
          deps.setChamberSoftbox({ dimmer: 0.0, cct: 2700 }, 'wall');
          deps.setChamberCross({ dimmer: 1.0, r: 1.0, g: 0.5, b: 0.16 });
          deps.setChamberLedPreset('sunset');
        } else if (cue === 'wave') {
          deps.setChamberHouse({ dimmer: 0.0 });
          deps.setChamberSoftbox({ dimmer: 0.35, cct: 4500 }, 'stage');
          deps.setChamberCross({ dimmer: 0.8, r: 0.2, g: 0.48, b: 1.0 });
          deps.setChamberLedChase('chase_wave');
        } else if (cue === 'blackout') {
          deps.setChamberHouse({ dimmer: 0.0 });
          deps.setChamberSoftbox({ dimmer: 0.0 }, 'all');
          deps.setChamberCross({ dimmer: 0.0 });
          deps.setChamberLedPreset('off');
        }
        renderLighting();
      });
    });

    bodyEl.querySelector('#lt-house-dim')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberHouse({ dimmer: v / 100 });
      bodyEl.querySelector('#lt-val-house').textContent = `${v}%`;
    });
    bodyEl.querySelector('#lt-sbs-dim')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberSoftbox({ dimmer: v / 100 }, 'stage');
      bodyEl.querySelector('#lt-val-sbs').textContent = `${v}%`;
    });
    bodyEl.querySelector('#lt-sbs-cct')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberSoftbox({ cct: v }, 'stage');
      bodyEl.querySelector('#lt-val-sbs-cct').textContent = `${v}K`;
    });
    bodyEl.querySelector('#lt-sbw-dim')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberSoftbox({ dimmer: v / 100 }, 'wall');
      bodyEl.querySelector('#lt-val-sbw').textContent = `${v}%`;
    });
    bodyEl.querySelector('#lt-sbw-cct')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberSoftbox({ cct: v }, 'wall');
      bodyEl.querySelector('#lt-val-sbw-cct').textContent = `${v}K`;
    });
    bodyEl.querySelector('#lt-cross-dim')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      deps.setChamberCross({ dimmer: v / 100 });
      bodyEl.querySelector('#lt-val-cross').textContent = `${v}%`;
    });
    bodyEl.querySelectorAll('[data-lt-cross-sw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sw = CROSS_SWATCHES[Number(btn.dataset.ltCrossSw)];
        if (sw) deps.setChamberCross({ dimmer: Math.max(0.5, ch.cross.dimmer || 0), r: sw.r, g: sw.g, b: sw.b });
        renderLighting();
      });
    });
    bodyEl.querySelectorAll('[data-lt-led-dim]').forEach((el) => {
      el.addEventListener('input', () => {
        const idx = Number(el.dataset.ltLedDim);
        const v = Number(el.value);
        deps.setChamberLed(idx, { dimmer: v / 100 });
        bodyEl.querySelector(`#lt-val-led-${idx}`).textContent = `${v}%`;
      });
    });
    bodyEl.querySelectorAll('[data-lt-led-col]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iStr, key] = btn.dataset.ltLedCol.split(':');
        const idx = Number(iStr);
        const map = {
          w: { dimmer: 1, r: 0, g: 0, b: 0, w: 1 },
          b: { dimmer: 1, r: 0.08, g: 0.3, b: 1, w: 0.05 },
          p: { dimmer: 1, r: 0.58, g: 0.14, b: 1, w: 0.05 },
          o: { dimmer: 1, r: 1, g: 0.45, b: 0.08, w: 0.08 },
        };
        deps.setChamberLed(idx, map[key]);
        renderLighting();
      });
    });
    bodyEl.querySelectorAll('[data-lt-chase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deps.setChamberLedChase(btn.dataset.ltChase || null);
        renderLighting();
      });
    });
  }

  // ---- 3. ATEM Software Control + OBS Studio ----
  function renderAtemObs() {
    const mode = atemState.splitMode;
    bodyEl.innerHTML = `
      <div class="app-atem-wrap">
        <div class="atem-mode-bar">
          <div class="atem-mode-tabs">
            <button type="button" class="atem-tab${mode === 'both' ? ' active' : ''}" data-atem-mode="both">Оба (ATEM + OBS)</button>
            <button type="button" class="atem-tab${mode === 'atem' ? ' active' : ''}" data-atem-mode="atem">Только ATEM</button>
            <button type="button" class="atem-tab${mode === 'obs' ? ' active' : ''}" data-atem-mode="obs">Только OBS</button>
          </div>
          <div class="atem-live-status">
            <span class="obs-pill${obsState.streaming ? ' is-live' : ''}" id="atem-hdr-live">${obsState.streaming ? `● LIVE ${fmtHms(obsState.streamSec)}` : 'OFFLINE'}</span>
            <span class="obs-pill${obsState.recording ? ' is-rec' : ''}" id="atem-hdr-rec">${obsState.recording ? `● REC ${fmtHms(obsState.recSec)}` : 'NO REC'}</span>
          </div>
        </div>

        <div class="atem-obs-grid mode-${mode}">
          ${mode !== 'obs' ? `
            <section class="atem-panel">
              <div class="panel-hdr">ATEM Software Control · M/E 1</div>
              <div class="atem-bus-row">
                <span class="atem-bus-label pgm">PROGRAM</span>
                <div class="atem-keys">
                  ${ATEM_INPUTS.map((inp) => `
                    <button type="button" class="atem-key pgm${atemState.program === inp.id ? ' active' : ''}" data-atem-pgm="${inp.id}">
                      ${inp.label}
                    </button>
                  `).join('')}
                </div>
              </div>
              <div class="atem-bus-row">
                <span class="atem-bus-label pvw">PREVIEW</span>
                <div class="atem-keys">
                  ${ATEM_INPUTS.map((inp) => `
                    <button type="button" class="atem-key pvw${atemState.preview === inp.id ? ' active' : ''}" data-atem-pvw="${inp.id}">
                      ${inp.label}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="atem-lower">
                <div class="atem-trans-styles">
                  <span class="lt-label">TRANSITION STYLE</span>
                  <div class="atem-style-grid">
                    ${['MIX', 'DIP', 'WIPE', 'STING'].map((st) => `
                      <button type="button" class="atem-style-btn${atemState.style === st ? ' active' : ''}" data-atem-style="${st}">${st}</button>
                    `).join('')}
                  </div>
                  <div class="atem-cut-auto">
                    <button type="button" class="atem-cut-btn" id="atem-cut">CUT</button>
                    <button type="button" class="atem-auto-btn" id="atem-auto">AUTO</button>
                  </div>
                </div>

                <div class="atem-tbar-box">
                  <span class="lt-label">T-BAR</span>
                  <input type="range" id="atem-tbar" class="atem-tbar-slider" min="0" max="100" value="${Math.round(atemState.tbar * 100)}" />
                </div>

                <div class="atem-key-ftb">
                  <button type="button" class="atem-aux-btn${atemState.key1 ? ' is-on' : ''}" id="atem-key1">KEY 1<br/><small>Титры FS</small></button>
                  <button type="button" class="atem-ftb-btn${atemState.ftb ? ' is-on' : ''}" id="atem-ftb">FTB<br/><small>Fade Black</small></button>
                </div>
              </div>
            </section>
          ` : ''}

          ${mode !== 'atem' ? `
            <section class="obs-panel">
              <div class="panel-hdr">OBS Studio · Трансляция и запись</div>
              <canvas id="obs-preview-canvas" width="440" height="220" class="obs-preview"></canvas>
              <div class="obs-docks">
                <div class="obs-dock">
                  <div class="obs-dock-title">Сцены</div>
                  ${['Общий план', 'Проповедь', 'Поклонение + Титры', 'Заставка'].map((sc) => `
                    <button type="button" class="obs-list-item${obsState.scene === sc ? ' active' : ''}" data-obs-scene="${sc}">${sc}</button>
                  `).join('')}
                </div>
                <div class="obs-dock">
                  <div class="obs-dock-title">Источники</div>
                  ${obsState.sources.map((src) => `
                    <button type="button" class="obs-list-item${src.visible ? '' : ' is-off'}" data-obs-src="${src.id}">
                      <span>${src.visible ? '👁' : '🚫'}</span> ${src.name}
                    </button>
                  `).join('')}
                </div>
                <div class="obs-dock">
                  <div class="obs-dock-title">Микшер аудио</div>
                  ${[
                    ['x32', 'X32 Master'],
                    ['yt', 'YT Music'],
                    ['room', 'Микр. зала'],
                  ].map(([k, lbl]) => `
                    <div class="obs-meter-row">
                      <div class="obs-meter-lbl">
                        <span>${lbl}</span>
                        <button type="button" class="obs-mute-btn${obsState.muted[k] ? ' muted' : ''}" data-obs-mute="${k}">${obsState.muted[k] ? '🔇' : '🔊'}</button>
                      </div>
                      <div class="obs-meter-track"><div class="obs-meter-fill" id="obs-vu-${k}"></div></div>
                    </div>
                  `).join('')}
                </div>
                <div class="obs-dock obs-controls-dock">
                  <button type="button" class="obs-ctrl-btn stream${obsState.streaming ? ' active' : ''}" id="obs-toggle-stream">
                    ${obsState.streaming ? 'Остановить трансляцию' : 'Запустить трансляцию'}
                  </button>
                  <button type="button" class="obs-ctrl-btn rec${obsState.recording ? ' active' : ''}" id="obs-toggle-rec">
                    ${obsState.recording ? 'Остановить запись' : 'Начать запись'}
                  </button>
                  <div class="obs-stats" id="obs-stats">6000 kbps · 1080p60 · CPU 14%</div>
                </div>
              </div>
            </section>
          ` : ''}
        </div>
      </div>
    `;

    updateAtemObsLiveDom();

    bodyEl.querySelectorAll('[data-atem-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        atemState.splitMode = btn.dataset.atemMode;
        renderAtemObs();
      });
    });
    bodyEl.querySelectorAll('[data-atem-pgm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        atemState.program = btn.dataset.atemPgm;
        renderAtemObs();
      });
    });
    bodyEl.querySelectorAll('[data-atem-pvw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        atemState.preview = btn.dataset.atemPvw;
        renderAtemObs();
      });
    });
    bodyEl.querySelectorAll('[data-atem-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        atemState.style = btn.dataset.atemStyle;
        renderAtemObs();
      });
    });
    bodyEl.querySelector('#atem-cut')?.addEventListener('click', performCut);
    bodyEl.querySelector('#atem-auto')?.addEventListener('click', performAuto);
    bodyEl.querySelector('#atem-tbar')?.addEventListener('input', (e) => {
      const v = Number(e.target.value) / 100;
      atemState.tbar = v;
      if (v >= 0.99 || v <= 0.01) {
        if ((v >= 0.99 && !atemState.autoAnim)) {
          performCut();
        }
      }
    });
    bodyEl.querySelector('#atem-key1')?.addEventListener('click', () => {
      atemState.key1 = !atemState.key1;
      renderAtemObs();
    });
    bodyEl.querySelector('#atem-ftb')?.addEventListener('click', () => {
      atemState.ftb = !atemState.ftb;
      renderAtemObs();
    });

    bodyEl.querySelectorAll('[data-obs-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        obsState.scene = btn.dataset.obsScene;
        if (obsState.scene === 'Проповедь') atemState.program = 'cam3';
        if (obsState.scene === 'Общий план') atemState.program = 'cam1';
        if (obsState.scene === 'Поклонение + Титры') { atemState.program = 'cam4'; atemState.key1 = true; }
        if (obsState.scene === 'Заставка') atemState.program = 'freeshow';
        renderAtemObs();
      });
    });
    bodyEl.querySelectorAll('[data-obs-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = obsState.sources.find((s) => s.id === btn.dataset.obsSrc);
        if (src) src.visible = !src.visible;
        renderAtemObs();
      });
    });
    bodyEl.querySelectorAll('[data-obs-mute]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.obsMute;
        obsState.muted[k] = !obsState.muted[k];
        renderAtemObs();
      });
    });
    bodyEl.querySelector('#obs-toggle-stream')?.addEventListener('click', () => {
      obsState.streaming = !obsState.streaming;
      if (!obsState.streaming) obsState.streamSec = 0;
      ensureTimer();
      renderAtemObs();
    });
    bodyEl.querySelector('#obs-toggle-rec')?.addEventListener('click', () => {
      obsState.recording = !obsState.recording;
      if (!obsState.recording) obsState.recSec = 0;
      ensureTimer();
      renderAtemObs();
    });
  }

  function updateAtemObsLiveDom() {
    const hdrLive = bodyEl?.querySelector('#atem-hdr-live');
    if (hdrLive) {
      hdrLive.textContent = obsState.streaming ? `● LIVE ${fmtHms(obsState.streamSec)}` : 'OFFLINE';
    }
    const hdrRec = bodyEl?.querySelector('#atem-hdr-rec');
    if (hdrRec) {
      hdrRec.textContent = obsState.recording ? `● REC ${fmtHms(obsState.recSec)}` : 'NO REC';
    }
    const canvas = bodyEl?.querySelector('#obs-preview-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      drawBroadcastTile(ctx, canvas.width, canvas.height, atemState.program, 'PROGRAM');
    }
    const lv = getAudioLevels();
    const map = { x32: lv.x32Mix, yt: lv.ytPost, room: lv.room };
    for (const [k, v] of Object.entries(map)) {
      const el = bodyEl?.querySelector(`#obs-vu-${k}`);
      if (el) el.style.width = `${obsState.muted[k] ? 0 : Math.round(v * 100)}%`;
    }
    const stats = bodyEl?.querySelector('#obs-stats');
    if (stats) {
      stats.textContent = obsState.streaming
        ? `6120 kbps · 60fps · LIVE ${fmtHms(obsState.streamSec)}`
        : obsState.recording
          ? `12000 kbps · MP4 · REC ${fmtHms(obsState.recSec)}`
          : '6000 kbps · 1080p60 · CPU 14%';
    }
  }

  // ---- 4. ATEM Multiview 2+8 Grid ----
  function renderMultiview() {
    bodyEl.innerHTML = `
      <div class="app-multiview">
        <div class="mv-top-grid">
          <div class="mv-big-cell is-pvw">
            <canvas id="mv-canvas-pvw" width="480" height="270"></canvas>
          </div>
          <div class="mv-big-cell is-pgm">
            <canvas id="mv-canvas-pgm" width="480" height="270"></canvas>
          </div>
        </div>
        <div class="mv-bot-grid">
          ${ATEM_INPUTS.map((inp) => {
            const cls = inp.id === atemState.program ? 'is-pgm' : inp.id === atemState.preview ? 'is-pvw' : '';
            return `
              <button type="button" class="mv-tile ${cls}" data-mv-input="${inp.id}" title="Клик → Preview, двойной клик → Program">
                <canvas id="mv-canvas-${inp.id}" width="256" height="144"></canvas>
                ${inp.camKey ? `<span class="mv-jump" data-mv-jump="${inp.camKey}" title="Перейти к этой 3D камере">↗</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
        <div class="mv-footer-bar">
          <span id="mv-clock" class="mv-clock">--:--:--</span>
          <span class="obs-pill${obsState.streaming ? ' is-live' : ''}" id="mv-live">${obsState.streaming ? `● LIVE ${fmtHms(obsState.streamSec)}` : 'OFFLINE'}</span>
          <span class="obs-pill${obsState.recording ? ' is-rec' : ''}" id="mv-rec">${obsState.recording ? `● REC ${fmtHms(obsState.recSec)}` : 'NO REC'}</span>
          <div class="mv-actions">
            <button type="button" class="atem-cut-btn mv-mini-btn" id="mv-cut">CUT</button>
            <button type="button" class="atem-auto-btn mv-mini-btn" id="mv-auto">AUTO</button>
          </div>
        </div>
      </div>
    `;

    updateMultiviewLiveDom();

    bodyEl.querySelectorAll('[data-mv-input]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.target.closest('[data-mv-jump]')) return;
        atemState.preview = btn.dataset.mvInput;
        renderMultiview();
      });
      btn.addEventListener('dblclick', () => {
        atemState.program = btn.dataset.mvInput;
        renderMultiview();
      });
    });

    bodyEl.querySelectorAll('[data-mv-jump]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const camKey = el.dataset.mvJump;
        close();
        deps.onJumpToCamera?.(camKey);
      });
    });

    bodyEl.querySelector('#mv-cut')?.addEventListener('click', performCut);
    bodyEl.querySelector('#mv-auto')?.addEventListener('click', performAuto);
  }

  function updateMultiviewLiveDom() {
    const pvwC = bodyEl?.querySelector('#mv-canvas-pvw');
    if (pvwC) drawBroadcastTile(pvwC.getContext('2d'), pvwC.width, pvwC.height, atemState.preview, 'PREVIEW');
    const pgmC = bodyEl?.querySelector('#mv-canvas-pgm');
    if (pgmC) drawBroadcastTile(pgmC.getContext('2d'), pgmC.width, pgmC.height, atemState.program, 'PROGRAM');
    ATEM_INPUTS.forEach((inp) => {
      const c = bodyEl?.querySelector(`#mv-canvas-${inp.id}`);
      if (c) drawBroadcastTile(c.getContext('2d'), c.width, c.height, inp.id, null);
    });
    const clk = bodyEl?.querySelector('#mv-clock');
    if (clk) clk.textContent = new Date().toLocaleTimeString('ru-RU');
    const lv = bodyEl?.querySelector('#mv-live');
    if (lv) lv.textContent = obsState.streaming ? `● LIVE ${fmtHms(obsState.streamSec)}` : 'OFFLINE';
    const rc = bodyEl?.querySelector('#mv-rec');
    if (rc) rc.textContent = obsState.recording ? `● REC ${fmtHms(obsState.recSec)}` : 'NO REC';
  }

  // ---- 5. YouTube Music ----
  function renderYtMusic() {
    const tr = YT_TRACKS[ytState.trackIdx];
    const filtered = ytState.filter === 'all' ? YT_TRACKS : YT_TRACKS.filter((x) => x.category === ytState.filter);

    bodyEl.innerHTML = `
      <div class="app-ytmusic">
        <div class="yt-topbar">
          <div class="yt-logo"><span class="yt-dot">▶</span> Music</div>
          <div class="yt-filters">
            ${[['all', 'Очередь'], ['Служение', 'Служение'], ['Фон', 'Фон']].map(([k, lbl]) => `
              <button type="button" class="yt-chip${ytState.filter === k ? ' active' : ''}" data-yt-filter="${k}">${lbl}</button>
            `).join('')}
          </div>
          <button type="button" class="yt-synth-btn${ytState.synthEnabled ? ' active' : ''}" id="yt-synth">
            ${ytState.synthEnabled ? '🔊 Web Audio: Вкл' : '🔇 Web Audio: Выкл'}
          </button>
        </div>

        <div class="yt-main">
          <div class="yt-art-col">
            <div class="yt-art" style="background:${tr.grad}">
              <div class="yt-art-inner">
                <div class="yt-art-bpm">${tr.bpm}</div>
                <div class="yt-art-title">${tr.title}</div>
                <div class="yt-art-artist">${tr.artist}</div>
              </div>
            </div>
            <div class="yt-route-badge">Сигнал → X32 CH14 (YT Music) · OBS</div>
          </div>

          <div class="yt-queue-col">
            <div class="yt-queue-title">СЛЕДУЮЩИЕ В ОЧЕРЕДИ</div>
            <div class="yt-queue-list">
              ${filtered.map((item) => {
                const realIdx = YT_TRACKS.indexOf(item);
                const isCur = realIdx === ytState.trackIdx;
                return `
                  <button type="button" class="yt-track-row${isCur ? ' active' : ''}" data-yt-track="${realIdx}">
                    <span class="yt-thumb" style="background:${item.grad}">${isCur && ytState.playing ? '❚❚' : '▶'}</span>
                    <span class="yt-track-meta">
                      <span class="yt-track-name">${item.title}</span>
                      <span class="yt-track-sub">${item.artist} · ${item.bpm}</span>
                    </span>
                    <span class="yt-track-dur">${fmtTime(item.duration)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="yt-player-bar">
          <input type="range" id="yt-seek" class="yt-seek" min="0" max="${tr.duration}" value="${Math.floor(ytState.posSec)}" />
          <div class="yt-bar-row">
            <div class="yt-ctrl-group">
              <button type="button" class="yt-icon-btn" id="yt-prev" title="Назад">⏮</button>
              <button type="button" class="yt-play-btn" id="yt-play">${ytState.playing ? '❚❚' : '▶'}</button>
              <button type="button" class="yt-icon-btn" id="yt-next" title="Далее">⏭</button>
              <span class="yt-time" id="yt-time">${fmtTime(ytState.posSec)} / ${fmtTime(tr.duration)}</span>
            </div>
            <div class="yt-now-mini">${tr.title} — <span>${tr.artist}</span></div>
            <div class="yt-ctrl-group">
              <button type="button" class="yt-icon-btn${ytState.shuffle ? ' active' : ''}" id="yt-shuffle" title="Перемешать">⇄</button>
              <button type="button" class="yt-icon-btn${ytState.repeat ? ' active' : ''}" id="yt-repeat" title="Повтор">↻</button>
              <span class="yt-vol-icon">🔊</span>
              <input type="range" id="yt-vol" class="yt-vol" min="0" max="100" value="${Math.round(ytState.volume * 100)}" />
            </div>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelectorAll('[data-yt-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ytState.filter = btn.dataset.ytFilter;
        renderYtMusic();
      });
    });
    bodyEl.querySelectorAll('[data-yt-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ytState.trackIdx = Number(btn.dataset.ytTrack);
        ytState.posSec = 0;
        ytState.playing = true;
        syncSynth();
        ensureTimer();
        renderYtMusic();
      });
    });
    bodyEl.querySelector('#yt-play')?.addEventListener('click', () => {
      ytState.playing = !ytState.playing;
      syncSynth();
      ensureTimer();
      renderYtMusic();
    });
    bodyEl.querySelector('#yt-prev')?.addEventListener('click', () => {
      ytState.trackIdx = (ytState.trackIdx - 1 + YT_TRACKS.length) % YT_TRACKS.length;
      ytState.posSec = 0;
      syncSynth();
      renderYtMusic();
    });
    bodyEl.querySelector('#yt-next')?.addEventListener('click', () => {
      ytState.trackIdx = (ytState.trackIdx + 1) % YT_TRACKS.length;
      ytState.posSec = 0;
      syncSynth();
      renderYtMusic();
    });
    bodyEl.querySelector('#yt-shuffle')?.addEventListener('click', () => {
      ytState.shuffle = !ytState.shuffle;
      renderYtMusic();
    });
    bodyEl.querySelector('#yt-repeat')?.addEventListener('click', () => {
      ytState.repeat = !ytState.repeat;
      renderYtMusic();
    });
    bodyEl.querySelector('#yt-seek')?.addEventListener('input', (e) => {
      ytState.posSec = Number(e.target.value);
      updateYtLiveDom();
    });
    bodyEl.querySelector('#yt-vol')?.addEventListener('input', (e) => {
      ytState.volume = Number(e.target.value) / 100;
      updateSynthGain();
    });
    bodyEl.querySelector('#yt-synth')?.addEventListener('click', () => {
      ytState.synthEnabled = !ytState.synthEnabled;
      syncSynth();
      renderYtMusic();
    });
  }

  function updateYtLiveDom() {
    const tr = YT_TRACKS[ytState.trackIdx];
    const seek = bodyEl?.querySelector('#yt-seek');
    if (seek && document.activeElement !== seek) seek.value = String(Math.floor(ytState.posSec));
    const tEl = bodyEl?.querySelector('#yt-time');
    if (tEl) tEl.textContent = `${fmtTime(ytState.posSec)} / ${fmtTime(tr.duration)}`;
  }

  // ---- 6. Behringer X32 Console ----
  function getX32SelectedStrip() {
    return [...x32State.channels, ...x32State.buses].find((x) => x.id === x32State.selectedId) || x32State.channels[0];
  }

  function renderX32EqSvg(eq) {
    const [b1, b2, b3, b4] = eq; // -12..+12
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const g1 = b1 * Math.exp(-Math.pow((u - 0.14) / 0.14, 2));
      const g2 = b2 * Math.exp(-Math.pow((u - 0.36) / 0.16, 2));
      const g3 = b3 * Math.exp(-Math.pow((u - 0.64) / 0.16, 2));
      const g4 = b4 * Math.exp(-Math.pow((u - 0.88) / 0.14, 2));
      const y = 42 - (g1 + g2 + g3 + g4) * 2.2;
      pts.push(`${(u * 260).toFixed(1)},${clamp(y, 6, 78).toFixed(1)}`);
    }
    return `
      <svg viewBox="0 0 260 84" class="x32-eq-svg">
        <line x1="0" y1="42" x2="260" y2="42" stroke="#334155" stroke-width="1" />
        <line x1="65" y1="0" x2="65" y2="84" stroke="#1e293b" stroke-width="1" />
        <line x1="130" y1="0" x2="130" y2="84" stroke="#1e293b" stroke-width="1" />
        <line x1="195" y1="0" x2="195" y2="84" stroke="#1e293b" stroke-width="1" />
        <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${pts.join(' ')}" />
      </svg>
    `;
  }

  function renderX32() {
    const sel = getX32SelectedStrip();
    const strips =
      x32State.layer === 'ch1'
        ? x32State.channels.slice(0, 8)
        : x32State.layer === 'ch9'
          ? x32State.channels.slice(8, 16)
          : x32State.buses;

    bodyEl.innerHTML = `
      <div class="app-x32">
        <div class="x32-top-deck">
          <div class="x32-proc-box">
            <div class="x32-proc-title">PREAMP &amp; 4-BAND EQ · ${sel.code} ${sel.name}</div>
            <div class="x32-proc-row">
              <label class="x32-knob-lbl">GAIN <span id="x32-gain-val">+${sel.gain}dB</span>
                <input type="range" id="x32-gain" min="0" max="60" value="${sel.gain}" />
              </label>
              <button type="button" class="x32-mini-btn${sel.lowCut ? ' active' : ''}" id="x32-lowcut">LOW CUT</button>
            </div>
            <div class="x32-eq-sliders">
              ${['LOW', 'L-MID', 'H-MID', 'HIGH'].map((bLbl, bi) => `
                <label class="x32-eq-lbl">${bLbl}
                  <input type="range" data-x32-eq="${bi}" min="-12" max="12" step="1" value="${sel.eq[bi]}" />
                </label>
              `).join('')}
            </div>
          </div>

          <div class="x32-tft">
            <div class="x32-tft-hdr">
              <span>BEHRINGER X32</span>
              <span>${sel.code}: ${sel.name}</span>
            </div>
            ${renderX32EqSvg(sel.eq)}
            <div class="x32-tft-foot">48 kHz · SCENE: ${x32State.activeScene.toUpperCase()}</div>
          </div>

          <div class="x32-scenes-box">
            <div class="x32-proc-title">SCENES / СЦЕНЫ</div>
            <div class="x32-scene-grid">
              <button type="button" class="x32-scene-btn${x32State.activeScene === 'hall' ? ' active' : ''}" data-x32-scene="hall">01 Сбор</button>
              <button type="button" class="x32-scene-btn${x32State.activeScene === 'worship' ? ' active' : ''}" data-x32-scene="worship">02 Поклон.</button>
              <button type="button" class="x32-scene-btn${x32State.activeScene === 'preach' ? ' active' : ''}" data-x32-scene="preach">03 Пропов.</button>
              <button type="button" class="x32-scene-btn danger${x32State.activeScene === 'mute' ? ' active' : ''}" data-x32-scene="mute">04 Mute All</button>
            </div>
            <div class="x32-layers">
              <button type="button" class="x32-layer-btn${x32State.layer === 'ch1' ? ' active' : ''}" data-x32-layer="ch1">CH 1–8</button>
              <button type="button" class="x32-layer-btn${x32State.layer === 'ch9' ? ' active' : ''}" data-x32-layer="ch9">CH 9–16</button>
              <button type="button" class="x32-layer-btn${x32State.layer === 'bus' ? ' active' : ''}" data-x32-layer="bus">BUS / DCA</button>
            </div>
          </div>
        </div>

        <div class="x32-fader-deck">
          ${strips.map((st) => `
            <div class="x32-strip${st.id === sel.id ? ' is-sel' : ''}">
              <button type="button" class="x32-btn-sel${st.id === sel.id ? ' active' : ''}" data-x32-sel="${st.id}">SEL</button>
              <button type="button" class="x32-btn-solo${st.solo ? ' active' : ''}" data-x32-solo="${st.id}">SOLO</button>
              <div class="x32-scribble" style="background:${X32_COLORS[st.color] || '#0284c7'}">
                <span class="x32-sc-code">${st.code}</span>
                <span class="x32-sc-name">${st.name}</span>
              </div>
              <button type="button" class="x32-btn-mute${st.mute ? ' active' : ''}" data-x32-mute="${st.id}">MUTE</button>
              <div class="x32-fader-wrap">
                <div class="x32-meter"><div class="x32-meter-fill" id="x32-vu-${st.id}"></div></div>
                <input type="range" class="x32-vfader" data-x32-fader="${st.id}" min="0" max="100" value="${Math.round(st.fader * 100)}" />
              </div>
              <span class="x32-db" id="x32-db-${st.id}">${faderToDb(st.fader)}</span>
            </div>
          `).join('')}

          <div class="x32-strip x32-master-strip">
            <span class="x32-master-badge">MAIN</span>
            <button type="button" class="x32-btn-solo${x32State.master.solo ? ' active' : ''}" id="x32-master-solo">CLR</button>
            <div class="x32-scribble" style="background:#eab308;color:#111">
              <span class="x32-sc-code">LR</span>
              <span class="x32-sc-name">MAIN LR</span>
            </div>
            <button type="button" class="x32-btn-mute${x32State.master.mute ? ' active' : ''}" id="x32-master-mute">MUTE</button>
            <div class="x32-fader-wrap">
              <div class="x32-meter"><div class="x32-meter-fill" id="x32-vu-master"></div></div>
              <input type="range" class="x32-vfader master" id="x32-master-fader" min="0" max="100" value="${Math.round(x32State.master.fader * 100)}" />
            </div>
            <span class="x32-db" id="x32-db-master">${faderToDb(x32State.master.fader)}</span>
          </div>
        </div>
      </div>
    `;

    updateX32MetersDom();

    const findStrip = (id) => [...x32State.channels, ...x32State.buses].find((x) => x.id === id);

    bodyEl.querySelectorAll('[data-x32-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        x32State.layer = btn.dataset.x32Layer;
        renderX32();
      });
    });
    bodyEl.querySelectorAll('[data-x32-sel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        x32State.selectedId = Number(btn.dataset.x32Sel);
        renderX32();
      });
    });
    bodyEl.querySelectorAll('[data-x32-solo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = findStrip(Number(btn.dataset.x32Solo));
        if (s) s.solo = !s.solo;
        renderX32();
      });
    });
    bodyEl.querySelectorAll('[data-x32-mute]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = findStrip(Number(btn.dataset.x32Mute));
        if (s) s.mute = !s.mute;
        updateSynthGain();
        renderX32();
      });
    });
    bodyEl.querySelectorAll('[data-x32-fader]').forEach((el) => {
      el.addEventListener('input', () => {
        const id = Number(el.dataset.x32Fader);
        const s = findStrip(id);
        if (!s) return;
        s.fader = Number(el.value) / 100;
        const dbEl = bodyEl.querySelector(`#x32-db-${id}`);
        if (dbEl) dbEl.textContent = faderToDb(s.fader);
        if (id === 13) updateSynthGain();
      });
    });
    bodyEl.querySelector('#x32-master-fader')?.addEventListener('input', (e) => {
      x32State.master.fader = Number(e.target.value) / 100;
      const dbEl = bodyEl.querySelector('#x32-db-master');
      if (dbEl) dbEl.textContent = faderToDb(x32State.master.fader);
      updateSynthGain();
    });
    bodyEl.querySelector('#x32-master-mute')?.addEventListener('click', () => {
      x32State.master.mute = !x32State.master.mute;
      updateSynthGain();
      renderX32();
    });
    bodyEl.querySelector('#x32-master-solo')?.addEventListener('click', () => {
      [...x32State.channels, ...x32State.buses].forEach((x) => { x.solo = false; });
      renderX32();
    });
    bodyEl.querySelector('#x32-gain')?.addEventListener('input', (e) => {
      sel.gain = Number(e.target.value);
      const valEl = bodyEl.querySelector('#x32-gain-val');
      if (valEl) valEl.textContent = `+${sel.gain}dB`;
    });
    bodyEl.querySelector('#x32-lowcut')?.addEventListener('click', () => {
      sel.lowCut = !sel.lowCut;
      renderX32();
    });
    bodyEl.querySelectorAll('[data-x32-eq]').forEach((el) => {
      el.addEventListener('input', () => {
        sel.eq[Number(el.dataset.x32Eq)] = Number(el.value);
        const svgWrap = bodyEl.querySelector('.x32-eq-svg');
        if (svgWrap) svgWrap.outerHTML = renderX32EqSvg(sel.eq);
      });
    });
    bodyEl.querySelectorAll('[data-x32-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = btn.dataset.x32Scene;
        x32State.activeScene = sc;
        if (sc === 'hall') {
          x32State.channels.forEach((c, i) => { c.mute = i !== 13 && i !== 3; });
          x32State.channels[13].fader = 0.72;
          x32State.master.mute = false;
        } else if (sc === 'worship') {
          x32State.channels.forEach((c, i) => { c.mute = [2, 5, 9, 10, 14, 15].includes(i); });
          x32State.master.mute = false;
        } else if (sc === 'preach') {
          x32State.channels.forEach((c, i) => { c.mute = i !== 3 && i !== 12 && i !== 13; });
          x32State.channels[3].fader = 0.8;
          x32State.master.mute = false;
        } else if (sc === 'mute') {
          x32State.channels.forEach((c) => { c.mute = true; });
          x32State.master.mute = true;
        }
        updateSynthGain();
        renderX32();
      });
    });
  }

  function updateX32MetersDom() {
    const t = performance.now() / 1000;
    const all = [...x32State.channels, ...x32State.buses];
    all.forEach((st) => {
      const el = bodyEl?.querySelector(`#x32-vu-${st.id}`);
      if (!el) return;
      let base = st.active;
      if (st.id === 13) base = ytState.playing ? 0.78 * ytState.volume : 0;
      const lvl = st.mute || x32State.master.mute
        ? 0
        : clamp(base * st.fader * (0.7 + 0.35 * Math.sin(t * 5.2 + st.id * 1.4)), 0, 1);
      el.style.height = `${Math.round(lvl * 100)}%`;
    });
    const mEl = bodyEl?.querySelector('#x32-vu-master');
    if (mEl) {
      mEl.style.height = `${Math.round(getAudioLevels().x32Mix * 100)}%`;
    }
  }

  // ---- Lighting In-Place DOM Sync (preserves active slider drag) ----
  function updateLightingDom() {
    if (activeStationId !== 'lighting' || !bodyEl) return;
    const ch = deps.getChamberState?.();
    if (!ch) return;
    const activeEl = document.activeElement;
    const setRange = (sel, val) => {
      const el = bodyEl.querySelector(sel);
      if (el && el !== activeEl) el.value = String(val);
    };
    const setText = (sel, text) => {
      const el = bodyEl.querySelector(sel);
      if (el) el.textContent = text;
    };

    const houseDim = Math.round((ch.house?.dimmer ?? 1) * 100);
    const sbStage = ch.softboxes?.stage || { dimmer: 0, cct: 4500 };
    const sbWall = ch.softboxes?.wall || { dimmer: 0, cct: 4500 };
    const cross = ch.cross || { dimmer: 0, r: 1, g: 0.945, b: 0.863 };
    const leds = ch.leds || [];

    setRange('#lt-house-dim', houseDim);
    setText('#lt-val-house', `${houseDim}%`);
    setRange('#lt-sbs-dim', Math.round((sbStage.dimmer ?? 0) * 100));
    setText('#lt-val-sbs', `${Math.round((sbStage.dimmer ?? 0) * 100)}%`);
    setRange('#lt-sbs-cct', Math.round(sbStage.cct ?? 4500));
    setText('#lt-val-sbs-cct', `${Math.round(sbStage.cct ?? 4500)}K`);
    setRange('#lt-sbw-dim', Math.round((sbWall.dimmer ?? 0) * 100));
    setText('#lt-val-sbw', `${Math.round((sbWall.dimmer ?? 0) * 100)}%`);
    setRange('#lt-sbw-cct', Math.round(sbWall.cct ?? 4500));
    setText('#lt-val-sbw-cct', `${Math.round(sbWall.cct ?? 4500)}K`);
    setRange('#lt-cross-dim', Math.round((cross.dimmer ?? 0) * 100));
    setText('#lt-val-cross', `${Math.round((cross.dimmer ?? 0) * 100)}%`);

    for (let i = 0; i < 4; i++) {
      const d = Math.round((leds[i]?.dimmer ?? 0) * 100);
      setRange(`[data-lt-led-dim="${i}"]`, d);
      setText(`#lt-val-led-${i}`, `${d}%`);
    }

    const stageMap = bodyEl.querySelector('.lt-stage-map');
    if (stageMap) {
      const crossHex = cross.dimmer > 0.02 ? rgbToHex(cross.r, cross.g, cross.b) : '#2a2e36';
      const sbStageCol = sbStage.dimmer > 0.02 ? (sbStage.cct < 3800 ? '#ffb866' : sbStage.cct > 5300 ? '#b8daff' : '#fff1d6') : '#2a2e36';
      const sbWallCol = sbWall.dimmer > 0.02 ? (sbWall.cct < 3800 ? '#ffb866' : sbWall.cct > 5300 ? '#b8daff' : '#fff1d6') : '#2a2e36';
      stageMap.innerHTML = `
        <div class="lt-viz-row">
          ${Array.from({ length: 6 }, (_, i) => `<span class="lt-dot-ceil" style="opacity:${0.18 + (ch.house.dimmer ?? 0) * 0.82}" title="Деж. LED ${i + 1}"></span>`).join('')}
        </div>
        <div class="lt-viz-row">
          <span class="lt-sb-pill" style="background:${sbStageCol};opacity:${0.35 + sbStage.dimmer * 0.65}">СЦЕНА ×2</span>
          <span class="lt-sb-pill" style="background:${sbWallCol};opacity:${0.35 + sbWall.dimmer * 0.65}">СТЕНА</span>
        </div>
        <div class="lt-viz-row lt-viz-back">
          <span class="lt-led-dot" style="background:${(leds[0]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[0]?.r ?? 0, leds[0]?.g ?? 0, leds[0]?.b ?? 0) : '#2a2e36'}">ВЛ</span>
          <span class="lt-cross-badge" style="border-color:${crossHex};box-shadow:${cross.dimmer > 0.02 ? `0 0 12px ${crossHex}` : 'none'}">✚</span>
          <span class="lt-led-dot" style="background:${(leds[1]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[1]?.r ?? 0, leds[1]?.g ?? 0, leds[1]?.b ?? 0) : '#2a2e36'}">ВП</span>
        </div>
        <div class="lt-viz-row lt-viz-back">
          <span class="lt-led-dot" style="background:${(leds[2]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[2]?.r ?? 0, leds[2]?.g ?? 0, leds[2]?.b ?? 0) : '#2a2e36'}">НЛ</span>
          <span class="lt-led-dot" style="background:${(leds[3]?.dimmer ?? 0) > 0.02 || ch.activeChase ? rgbToHex(leds[3]?.r ?? 0, leds[3]?.g ?? 0, leds[3]?.b ?? 0) : '#2a2e36'}">НП</span>
        </div>
      `;
    }

    bodyEl.querySelectorAll('[data-lt-chase]').forEach((btn) => {
      const id = btn.dataset.ltChase || null;
      btn.classList.toggle('active', id === (ch.activeChase || null));
    });
  }

  // ---- Station Router ----
  function renderStation() {
    if (!activeStationId || !bodyEl) return;
    const meta = BOOTH_STATIONS.find((s) => s.id === activeStationId) || BOOTH_STATIONS[0];
    if (titleEl) titleEl.textContent = meta.title;
    if (subtitleEl) subtitleEl.textContent = meta.subtitle;
    renderSwitcher();

    if (activeStationId === 'freeshow') renderFreeShow();
    else if (activeStationId === 'lighting') renderLighting();
    else if (activeStationId === 'atem') renderAtemObs();
    else if (activeStationId === 'multiview') renderMultiview();
    else if (activeStationId === 'ytmusic') renderYtMusic();
    else if (activeStationId === 'x32') renderX32();
  }

  function openStation(stationId) {
    if (!overlay || !BOOTH_STATIONS.some((s) => s.id === stationId)) return;
    activeStationId = stationId;
    overlay.classList.remove('is-hidden');
    overlay.setAttribute('data-station', stationId);
    deps.onOpenChange?.(true);
    renderStation();
    ensureTimer();
  }

  function close() {
    if (!activeStationId) return;
    activeStationId = null;
    if (overlay) {
      overlay.classList.add('is-hidden');
      overlay.removeAttribute('data-station');
    }
    deps.onOpenChange?.(false);
    ensureTimer();
  }

  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  return {
    openStation,
    close,
    isOpen: () => Boolean(activeStationId),
    getActiveStation: () => activeStationId,
    syncLighting() {
      if (activeStationId === 'lighting') updateLightingDom();
    },
    resetForHallSwitch() {
      close();
      stopSynth();
      ytState.playing = false;
      fsState.hasPushedOnce = false;
      obsState.streaming = false;
      obsState.recording = false;
      obsState.streamSec = 0;
      obsState.recSec = 0;
      ensureTimer();
    },
  };
}
