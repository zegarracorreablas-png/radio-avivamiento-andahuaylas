(function () {
  'use strict';

  const STORAGE_KEY = 'radio_avivamiento_pwa_v1';
  const STATS_URL = 'https://stream.biszo.com:8678/status-json.xsl';

  const DEFAULT_SETTINGS = {
    name: 'Radio Avivamiento Andahuaylas',
    slogan: 'Una Radio con Poder de Dios',
    frequency: 'Online HD',
    city: 'Andahuaylas, Apurímac, Perú',
    whatsapp: '950086926',
    streamHd: 'https://stream.biszo.com:8678/stream',
    streamLite: 'http://stream.biszo.com:8678/stream'
  };

  const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  const BASE_SCHEDULE = [
    { id: 'madrugada', start: 0, end: 6, title: 'Vigilia de Adoración', host: 'Música Continua', category: 'Alabanza', desc: 'Salmos instrumentales y cánticos de intercesión para la madrugada.' },
    { id: 'amanecer', start: 6, end: 9, title: 'Amanecer con Poder', host: 'Equipo Pastoral', category: 'Devocional', desc: 'Devocional matutino, palabra de fe y oración por las familias de Andahuaylas.' },
    { id: 'alabanza_am', start: 9, end: 12, title: 'Alabanza sin Límites', host: 'Transmisión en Vivo', category: 'Alabanza', desc: 'Música cristiana de adoración, saludos y testimonios de nuestra audiencia.' },
    { id: 'palabra_mediodia', start: 12, end: 14, title: 'Palabra que Transforma', host: 'Cabina Central', category: 'Enseñanza', desc: 'Estudio bíblico edificante y mensajes de avivamiento.' },
    { id: 'familia_tarde', start: 14, end: 17, title: 'Hogar y Restauración', host: 'Radio Avivamiento', category: 'Familia', desc: 'Consejería bíblica para matrimonios, padres e hijos.' },
    { id: 'jovenes', start: 17, end: 20, title: 'Generación Avivada', host: 'Cabina Abierta', category: 'Jóvenes', desc: 'Música contemporánea cristiana y pedidos por WhatsApp.' },
    { id: 'intercesion', start: 20, end: 22, title: 'Noches de Intercesión', host: 'Ministerio de Oración', category: 'Oración', desc: 'Unidos en clamor por sanidad, provisión y avivamiento en Apurímac y el Perú.' },
    { id: 'quietud', start: 22, end: 24, title: 'Paz en la Noche', host: 'Música Continua', category: 'Alabanza', desc: 'Adoración serena y Salmos para descansar en paz.' }
  ];

  const SUNDAY_OVERRIDES = {
    9: { id: 'culto_1', start: 9, end: 12, title: 'Servicio Dominical en Vivo', host: 'Radio Avivamiento Andahuaylas', category: 'En Vivo', desc: 'Adoración congregacional y mensaje dominical transmitido en directo.' },
    17: { id: 'culto_2', start: 17, end: 20, title: 'Culto de Celebración y Oración', host: 'Equipo Pastoral', category: 'En Vivo', desc: 'Alabanza, palabra y clamor por los enfermos y las familias.' }
  };

  const MESSAGES_DATA = [
    { id: 'm1', title: 'Cuando el fuego no se apaga', speaker: 'Radio Avivamiento Andahuaylas', category: 'Avivamiento', date: '27 Dic 2026', durationSec: 2145, desc: 'Un llamado a mantener encendida la comunión diaria con el Espíritu Santo.' },
    { id: 'm2', title: 'Fe en medio de la tormenta', speaker: 'Ministerio de Enseñanza', category: 'Fe', date: '24 Dic 2026', durationSec: 1820, desc: 'Principios prácticos del Salmo 46 para conservar la calma.' },
    { id: 'm3', title: 'Restaurando el altar familiar', speaker: 'Área de Familia', category: 'Familia', date: '21 Dic 2026', durationSec: 2490, desc: 'Hábitos de gratitud, perdón y oración en casa.' },
    { id: 'm4', title: 'Una generación con propósito', speaker: 'Red de Jóvenes', category: 'Jóvenes', date: '18 Dic 2026', durationSec: 1650, desc: 'Viviendo con convicción y alegría en la comunidad.' },
    { id: 'm5', title: 'El poder de la intercesión perseverante', speaker: 'Ministerio de Oración', category: 'Oración', date: '14 Dic 2026', durationSec: 1985, desc: 'Claves bíblicas para orar con expectativa y sin desmayar.' },
    { id: 'm6', title: 'Gratitud que transforma el corazón', speaker: 'Devocional Radial', category: 'Devocional', date: '11 Dic 2026', durationSec: 1410, desc: 'Cómo dar gracias fortalece nuestra perspectiva espiritual.' }
  ];

  const DEFAULT_PRAYERS = [
    { id: 'p1', name: 'Carmen R.', city: 'Andahuaylas', category: 'Sanidad', time: 'Hace 18 min', text: 'Pido oración por la recuperación de mi mamá. Creemos en el poder sanador del Señor.', count: 14 },
    { id: 'p2', name: 'Anónimo', city: 'Talavera', category: 'Trabajo', time: 'Hace 42 min', text: 'Oremos por provisión y estabilidad laboral para mi hogar.', count: 9 },
    { id: 'p3', name: 'Luis Alberto', city: 'San Jerónimo', category: 'Familia', time: 'Hace 1 h', text: 'Por unidad y reconciliación en nuestra familia.', count: 21 },
    { id: 'p4', name: 'Sofía M.', city: 'Abancay', category: 'Gratitud', time: 'Hace 2 h', text: 'Gracias a Dios porque respondió nuestras oraciones. ¡Una Radio con Poder de Dios!', count: 32 }
  ];

  const DEFAULT_GREETINGS = [
    { id: 'g1', name: 'Familia Huamán', city: 'Andahuaylas', time: 'Hace 5 min', text: 'Buenos días a la cabina, escuchándolos desde temprano. ¡Bendiciones!' },
    { id: 'g2', name: 'Jorge Chávez', city: 'Talavera', time: 'Hace 16 min', text: 'Excelente señal en vivo por internet. Un saludo a toda la audiencia en Apurímac.' }
  ];

  const DEVOTIONALS = [
    {
      title: 'Fuego nuevo cada mañana',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.”',
      ref: 'Lamentaciones 3:22-23 (RVR1960)',
      body: [
        'Muchas veces comenzamos la jornada cargando las preocupaciones de ayer. Las Escrituras nos recuerdan que la misericordia de Dios se renueva por completo cada mañana.',
        'El avivamiento comienza en el instante en que decidimos rendir nuestro día en oración y gratitud.',
        'Hoy tómate tres minutos en silencio, reconoce Su fidelidad y entrega esa carga que no puedes controlar.'
      ],
      prayer: 'Señor, gracias porque tu fidelidad me sostiene hoy. Renueva mis fuerzas y hazme instrumento de bendición en Andahuaylas y donde me encuentre. Amén.'
    },
    {
      title: 'Donde dos o tres se reúnen',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.”',
      ref: 'Mateo 18:20 (RVR1960)',
      body: [
        'Incluso cuando sintonizas la radio en tu casa o en el trabajo, formas parte de una familia de fe que ora y adora en unidad.',
        'La presencia de Jesús transforma cualquier lugar común en tierra santa cuando le invitamos a reinar.'
      ],
      prayer: 'Jesús, te invito a reinar en mi hogar y mi trabajo hoy. Gracias por recordarme que nunca camino solo. Amén.'
    },
    {
      title: 'Paz que sobrepasa el ruido',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.”',
      ref: 'Juan 14:27 (RVR1960)',
      body: [
        'La paz de Cristo se experimenta incluso en medio de las preguntas sin respuesta.',
        'Suelta el temor y ancla tu pensamiento en las promesas firmes de Su Palabra.'
      ],
      prayer: 'Padre, reemplaza toda ansiedad por tu paz perfecta. Enséñame a descansar en tu sabiduría. Amén.'
    },
    {
      title: 'Un corazón agradecido',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.”',
      ref: '1 Tesalonicenses 5:18 (RVR1960)',
      body: [
        'La gratitud reconoce la bondad de Dios por encima de las circunstancias.',
        'Menciona tres motivos por los que estás agradecido hoy y verás fortalecido tu ánimo.'
      ],
      prayer: 'Gracias, Señor, por la vida, tu provisión y tu gracia inagotable. Amén.'
    },
    {
      title: 'Edificando sobre la roca',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Cualquiera, pues, que me oye estas palabras, y las hace, le compararé a un hombre prudente, que edificó su casa sobre la roca.”',
      ref: 'Mateo 7:24 (RVR1960)',
      body: [
        'Escuchar la Palabra es el inicio; llevarla a la práctica nos da estabilidad duradera.',
        'Piensa en un gesto concreto de perdón, servicio o honestidad que puedas vivir hoy.'
      ],
      prayer: 'Espíritu Santo, dame valentía para vivir tu Palabra cada día con integridad. Amén.'
    },
    {
      title: 'Luz en medio de la ciudad',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder.”',
      ref: 'Mateo 5:14 (RVR1960)',
      body: [
        'Una palabra amable, un oído atento o una oración sencilla iluminan el día de alguien más.',
        'Tu actitud puede ser la respuesta de Dios a la oración de una persona cercana.'
      ],
      prayer: 'Señor, úsame como luz en mi familia y comunidad. Amén.'
    },
    {
      title: 'Fuerzas renovadas',
      author: 'Radio Avivamiento Andahuaylas',
      verse: '“Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán.”',
      ref: 'Isaías 40:31 (RVR1960)',
      body: [
        'Esperar en Dios es respirar al ritmo de Su gracia mientras Él obra.',
        'Detente un momento hoy y recibe el aliento fresco del cielo.'
      ],
      prayer: 'Dios Todopoderoso, deposito mi cansancio en tus manos y recibo tus nuevas fuerzas. Amén.'
    }
  ];

  // ============================================================
  // State & Persistence
  // ============================================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  const saved = loadState() || {};
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  const state = {
    settings: Object.assign({}, DEFAULT_SETTINGS, saved.settings || {}),
    theme: saved.theme || (prefersDark ? 'dark' : 'light'),
    activeTab: 'live',
    volume: typeof saved.volume === 'number' ? saved.volume : 80,
    muted: false,
    sourceMode: saved.sourceMode || 'hd',
    likedStation: Boolean(saved.likedStation),
    reminders: Array.isArray(saved.reminders) ? saved.reminders : ['amanecer'],
    savedMessages: Array.isArray(saved.savedMessages) ? saved.savedMessages : ['m1'],
    prayers: Array.isArray(saved.prayers) && saved.prayers.length ? saved.prayers : DEFAULT_PRAYERS,
    prayedIds: Array.isArray(saved.prayedIds) ? saved.prayedIds : [],
    greetings: Array.isArray(saved.greetings) && saved.greetings.length ? saved.greetings : DEFAULT_GREETINGS,
    devoIndex: typeof saved.devoIndex === 'number' ? saved.devoIndex : 0,
    devoRead: Array.isArray(saved.devoRead) ? saved.devoRead : [],
    devoFontSize: typeof saved.devoFontSize === 'number' ? saved.devoFontSize : 15,
    installDismissed: Boolean(saved.installDismissed),
    isPlaying: false,
    isBuffering: false,
    playbackSeconds: 0,
    selectedDay: getPeruNow().getDay(),
    msgCategory: 'Todos',
    msgSearch: '',
    prayerCategory: 'Todos',
    sleepRemainingSec: 0,
    activeSermon: null,
    sermonPlaying: false,
    sermonPosSec: 0,
    metaOnline: null,
    metaTrack: '',
    metaListeners: null,
    metaBitrate: 128
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        settings: state.settings,
        theme: state.theme,
        volume: state.volume,
        sourceMode: state.sourceMode,
        likedStation: state.likedStation,
        reminders: state.reminders,
        savedMessages: state.savedMessages,
        prayers: state.prayers,
        prayedIds: state.prayedIds,
        greetings: state.greetings,
        devoIndex: state.devoIndex,
        devoRead: state.devoRead,
        devoFontSize: state.devoFontSize,
        installDismissed: state.installDismissed
      }));
    } catch {}
  }

  // ============================================================
  // Helpers
  // ============================================================
  const $ = (id) => document.getElementById(id);
  const radioAudio = $('radioAudio');
  const spectrumCanvas = $('spectrumCanvas');
  const ctx = spectrumCanvas.getContext('2d');

  function getPeruNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs - 5 * 3600000);
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
  }
  function formatWhatsappDisplay(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    const local = digits.startsWith('51') && digits.length === 11 ? digits.slice(2) : digits;
    if (local.length === 9) return `+51 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
    return raw || '+51 950 086 926';
  }
  function buildWhatsappUrl(message) {
    const digits = String(state.settings.whatsapp || '950086926').replace(/\D/g, '');
    const phone = digits.length === 9 ? `51${digits}` : digits;
    return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  }
  function getScheduleForDay(dayIndex) {
    return BASE_SCHEDULE.map((show) => (
      dayIndex === 0 && SUNDAY_OVERRIDES[show.start]
        ? Object.assign({}, SUNDAY_OVERRIDES[show.start])
        : Object.assign({}, show)
    ));
  }
  function getCurrentShowInfo() {
    const pNow = getPeruNow();
    const hr = pNow.getHours();
    const dayShows = getScheduleForDay(pNow.getDay());
    const current = dayShows.find((s) => hr >= s.start && hr < s.end) || dayShows[0];
    const idx = dayShows.indexOf(current);
    const upcoming = [1, 2, 3].map((i) => dayShows[(idx + i) % dayShows.length]);
    return { current, upcoming, pNow };
  }
  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(okMsg); } catch {}
    ta.remove();
  }

  // ============================================================
  // Theme & PWA Install Logic
  // ============================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('iconSun').classList.toggle('hidden', state.theme === 'light');
    $('iconMoon').classList.toggle('hidden', state.theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#0b1220' : '#0c3694');
  }

  let deferredInstallPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  function updateInstallUI() {
    if (isStandalone) {
      $('installAppBtn').classList.add('hidden');
      $('installBanner').classList.add('hidden');
      return;
    }
    $('installAppBtn').classList.remove('hidden');
    if (!state.installDismissed) {
      $('installBanner').classList.remove('hidden');
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    $('installAppBtn').classList.add('hidden');
    $('installBanner').classList.add('hidden');
    showToast('¡Radio Avivamiento instalada en tu dispositivo!');
  });

  function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') showToast('Instalando Radio Avivamiento...');
        deferredInstallPrompt = null;
      });
    } else {
      $('installModal').classList.remove('hidden');
    }
  }

  // Service Worker registration
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ============================================================
  // Media Session API (Lockscreen controls on Android / iPhone)
  // ============================================================
  function updateMediaSession() {
    if (!('mediaSession' in navigator)) return;
    try {
      const { current } = getCurrentShowInfo();
      const artUrl = new URL('./icons/icon-512.png', location.href).href;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: (state.sourceMode !== 'demo' && state.metaTrack) ? state.metaTrack : current.title,
        artist: state.settings.name,
        album: state.settings.slogan,
        artwork: [
          { src: new URL('./icons/icon-192.png', location.href).href, sizes: '192x192', type: 'image/png' },
          { src: artUrl, sizes: '512x512', type: 'image/png' }
        ]
      });
      navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => { if (!state.isPlaying) togglePlayback(); });
      navigator.mediaSession.setActionHandler('pause', () => { if (state.isPlaying) togglePlayback(); });
      navigator.mediaSession.setActionHandler('stop', () => { if (state.isPlaying || state.isBuffering) togglePlayback(); });
    } catch {}
  }

  // ============================================================
  // Icecast Live Metadata
  // ============================================================
  function cleanTrackTitle(source) {
    if (!source) return '';
    let raw = (source.yp_currently_playing || source.title || '').trim();
    raw = raw.replace(/^Int[eé]rprete desconocido\s*-\s*/i, '');
    raw = raw.replace(/^Unknown\s*-\s*/i, '');
    if (!raw) return '';
    if (/^Pista\s*\d+$/i.test(raw)) return `${raw} · Transmisión en vivo`;
    return raw;
  }

  async function fetchLiveMetadata(manual) {
    try {
      const res = await fetch(`${STATS_URL}?_=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const src = data && data.icestats ? data.icestats.source : null;
      const activeSrc = Array.isArray(src) ? src[0] : src;
      if (activeSrc) {
        state.metaOnline = true;
        state.metaTrack = cleanTrackTitle(activeSrc) || 'Programación en vivo — Radio Avivamiento';
        state.metaListeners = typeof activeSrc.listeners === 'number' ? activeSrc.listeners : null;
        state.metaBitrate = activeSrc.bitrate || 128;
      } else {
        state.metaOnline = false;
        state.metaTrack = 'Señal en espera de transmisión';
        state.metaListeners = 0;
      }
      if (manual) showToast('Información actualizada.');
    } catch {
      if (state.metaOnline === null) {
        state.metaTrack = `${state.settings.name} — Transmisión continua`;
      }
      if (manual) showToast('No se pudo actualizar los metadatos.');
    }
    renderLiveMetaOnly();
    updateMediaSession();
  }

  function renderLiveMetaOnly() {
    if (state.sourceMode === 'demo') {
      $('currentTrackText').textContent = 'Audio de respaldo ambiental (Adoración)';
      $('listenersCount').textContent = 'Respaldo';
      $('liveModeChip').textContent = 'Audio de Respaldo';
      return;
    }
    $('currentTrackText').textContent = state.metaTrack || `${state.settings.name} · ${state.settings.slogan}`;
    $('listenersCount').textContent = state.metaListeners !== null ? `${state.metaListeners} oyente${state.metaListeners === 1 ? '' : 's'}` : '--';
    const br = state.metaBitrate || 128;
    $('liveModeChip').textContent = state.sourceMode === 'hd' ? `Señal Oficial HD · ${br} kbps` : `Señal Alterna HTTP · ${br} kbps`;
  }

  // ============================================================
  // Audio Engine
  // ============================================================
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let mediaElementSource = null;
  let padInterval = null;
  let activePadNodes = [];
  let chordStep = 0;
  let retriedWithoutCors = false;

  const CHORDS = [
    [130.81, 196.00, 246.94, 293.66, 329.63],
    [110.00, 164.81, 220.00, 246.94, 261.63],
    [87.31,  130.81, 174.61, 220.00, 329.63],
    [98.00,  146.83, 196.00, 261.63, 329.63]
  ];

  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = state.muted ? 0 : (state.volume / 100) * 0.42;
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.84;
      analyser.connect(audioCtx.destination);
      masterGain.connect(analyser);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  }

  function playWarmChord() {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    const freqs = CHORDS[chordStep % CHORDS.length];
    chordStep++;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.linearRampToValueAtTime(980, now + 2.4);
    filter.frequency.linearRampToValueAtTime(480, now + 5.8);
    const cg = audioCtx.createGain();
    cg.gain.setValueAtTime(0.0001, now);
    cg.gain.exponentialRampToValueAtTime(0.24, now + 1.6);
    cg.gain.exponentialRampToValueAtTime(0.18, now + 4.4);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 6.4);
    filter.connect(cg);
    cg.connect(masterGain);
    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 4.5, now);
      const vg = audioCtx.createGain();
      vg.gain.value = idx === 0 ? 0.34 : 0.16;
      osc.connect(vg);
      vg.connect(filter);
      osc.start(now);
      osc.stop(now + 6.6);
      activePadNodes.push(osc);
    });
    if (activePadNodes.length > 40) activePadNodes = activePadNodes.slice(-24);
  }

  function startDemoAudio() {
    stopExternalStream();
    ensureAudioContext();
    updateMasterVolume();
    if (padInterval) clearInterval(padInterval);
    playWarmChord();
    padInterval = setInterval(playWarmChord, 5400);
    state.isPlaying = true;
    state.isBuffering = false;
    $('streamErrorBanner').classList.add('hidden');
    syncPlayerUI();
    renderLiveMetaOnly();
    updateMediaSession();
  }

  function stopDemoAudio() {
    if (padInterval) { clearInterval(padInterval); padInterval = null; }
    activePadNodes.forEach((osc) => { try { osc.stop(); } catch {} });
    activePadNodes = [];
  }

  function getSelectedStreamUrl() {
    if (state.sourceMode === 'hd') return state.settings.streamHd.trim();
    if (state.sourceMode === 'lite') return (state.settings.streamLite || state.settings.streamHd).trim();
    return '';
  }

  function startExternalStream(url) {
    stopDemoAudio();
    $('streamErrorBanner').classList.add('hidden');
    state.isBuffering = true;
    state.isPlaying = false;
    retriedWithoutCors = false;
    syncPlayerUI();

    radioAudio.crossOrigin = 'anonymous';
    radioAudio.src = url;
    radioAudio.volume = state.muted ? 0 : state.volume / 100;

    try {
      ensureAudioContext();
      if (!mediaElementSource) {
        mediaElementSource = audioCtx.createMediaElementSource(radioAudio);
        mediaElementSource.connect(analyser);
      }
    } catch {}

    const p = radioAudio.play();
    if (p && p.then) {
      p.then(() => {
        state.isBuffering = false;
        state.isPlaying = true;
        syncPlayerUI();
        fetchLiveMetadata(false);
        updateMediaSession();
      }).catch(() => {
        state.isBuffering = false;
        state.isPlaying = false;
        showStreamError('El navegador no pudo iniciar el streaming ahora. Verifica tu conexión o pulsa Reintentar.');
        syncPlayerUI();
      });
    }
  }

  function stopExternalStream() {
    try {
      radioAudio.pause();
      radioAudio.removeAttribute('src');
      radioAudio.load();
    } catch {}
  }

  function showStreamError(msg) {
    $('streamErrorText').textContent = msg;
    $('streamErrorBanner').classList.remove('hidden');
  }

  function updateMasterVolume() {
    const eff = state.muted ? 0 : state.volume / 100;
    radioAudio.volume = eff;
    if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(eff * 0.42, audioCtx.currentTime, 0.05);
    $('volumeSlider').value = state.muted ? 0 : state.volume;
    $('volumeReadout').textContent = `${state.muted ? 0 : state.volume}%`;
    $('volHighIcon').classList.toggle('hidden', state.muted || state.volume === 0);
    $('volMuteIcon').classList.toggle('hidden', !state.muted && state.volume > 0);
  }

  function togglePlayback() {
    if (state.isPlaying || state.isBuffering) {
      stopDemoAudio();
      stopExternalStream();
      state.isPlaying = false;
      state.isBuffering = false;
      syncPlayerUI();
      updateMediaSession();
      return;
    }
    if (state.sermonPlaying) { state.sermonPlaying = false; syncSermonPlayer(); }
    const url = getSelectedStreamUrl();
    if (state.sourceMode !== 'demo' && url) startExternalStream(url);
    else startDemoAudio();
  }

  radioAudio.addEventListener('error', () => {
    if (state.sourceMode !== 'demo' && (state.isBuffering || state.isPlaying)) {
      if (!retriedWithoutCors) {
        retriedWithoutCors = true;
        const url = getSelectedStreamUrl();
        if (url) {
          radioAudio.removeAttribute('crossorigin');
          radioAudio.src = url;
          radioAudio.play().catch(() => {
            state.isBuffering = false;
            state.isPlaying = false;
            showStreamError('No se pudo conectar con stream.biszo.com:8678. Reintenta o usa el audio de respaldo.');
            syncPlayerUI();
          });
          return;
        }
      }
      state.isBuffering = false;
      state.isPlaying = false;
      showStreamError('Se perdió la conexión con la señal en vivo.');
      syncPlayerUI();
    }
  });

  radioAudio.addEventListener('playing', () => {
    state.isBuffering = false;
    state.isPlaying = true;
    $('streamErrorBanner').classList.add('hidden');
    syncPlayerUI();
    updateMediaSession();
  });

  radioAudio.addEventListener('waiting', () => {
    if (state.sourceMode !== 'demo' && state.isPlaying) {
      state.isBuffering = true;
      syncPlayerUI();
    }
  });

  // ============================================================
  // Visualizer
  // ============================================================
  function readCss(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }
  const freqData = new Uint8Array(64);
  let phase = 0;

  function resizeCanvas() {
    const r = spectrumCanvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = window.devicePixelRatio || 1;
    spectrumCanvas.width = Math.round(r.width * dpr);
    spectrumCanvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawVisualizer() {
    const r = spectrumCanvas.getBoundingClientRect();
    const w = r.width, h = r.height;
    if (w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);
      const primary = readCss('--primary', '#0c3694');
      const accent = readCss('--accent', '#f59e0b');
      const border = readCss('--border', '#d9e1ee');
      const bars = Math.max(24, Math.min(48, Math.floor(w / 10)));
      const gap = 3;
      const barW = (w - gap * (bars - 1)) / bars;

      let hasSignal = false;
      if (state.isPlaying && analyser) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < 20; i++) { if (freqData[i] > 4) { hasSignal = true; break; } }
      }
      phase += state.isPlaying ? 0.08 : 0.018;

      for (let i = 0; i < bars; i++) {
        let ratio;
        if (state.isPlaying && hasSignal) {
          const bin = Math.min(freqData.length - 1, Math.floor((i / bars) * 44));
          ratio = Math.max(0.12, freqData[bin] / 255);
        } else if (state.isPlaying) {
          ratio = 0.16 + (Math.sin(phase * 1.7 + i * 0.42) * 0.5 + 0.5) * 0.58 * Math.sin((i / bars) * Math.PI);
        } else {
          ratio = 0.09 + (Math.sin(phase + i * 0.35) * 0.5 + 0.5) * 0.08;
        }
        const barH = Math.max(4, ratio * (h - 6));
        const x = i * (barW + gap);
        ctx.fillStyle = state.isPlaying ? (i % 3 === 0 ? accent : primary) : border;
        ctx.globalAlpha = state.isPlaying ? (0.65 + ratio * 0.35) : 0.55;
        ctx.beginPath();
        const rad = Math.min(3, barW / 2);
        if (ctx.roundRect) ctx.roundRect(x, h - barH, barW, barH, [rad, rad, 1, 1]);
        else ctx.rect(x, h - barH, barW, barH);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(drawVisualizer);
  }
  window.addEventListener('resize', resizeCanvas);

  // ============================================================
  // UI Renderers
  // ============================================================
  function showToast(msg) {
    const stack = $('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-dot"></span><span></span>`;
    el.querySelector('span:last-child').textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function syncHeaderAndSettings() {
    const s = state.settings;
    const waDisp = formatWhatsappDisplay(s.whatsapp);
    $('headerStationName').textContent = s.name;
    $('headerSubtitle').textContent = `${s.slogan} · ${s.city}`;
    $('frequencyChip').textContent = s.frequency;
    $('streamQualitySelect').value = state.sourceMode;
    $('headerWhatsappLink').href = buildWhatsappUrl(`Hola ${s.name}, ¡los escucho en vivo!`);
    $('headerWhatsappLink').querySelector('span').textContent = waDisp.replace(/^\+51\s*/, '');
    $('liveWhatsappCta').href = buildWhatsappUrl(`Hola ${s.name}, los estoy escuchando en vivo. ¡Bendiciones!`);
    $('cabinaWhatsappBtn').href = buildWhatsappUrl(`Hola ${s.name}, quiero enviar un saludo al aire.`);
    $('copyWhatsappBtn').textContent = `Copiar ${waDisp}`;
    $('prayerWhatsappTop').href = buildWhatsappUrl(`Hola ${s.name}, quisiera pedir oración por: `);
    $('sendPrayerWhatsappBtn').textContent = `Enviar directo por WhatsApp (${waDisp.replace(/^\+51\s*/, '')})`;
    renderLiveMetaOnly();
  }

  function syncPlayerUI() {
    const p = state.isPlaying, b = state.isBuffering;
    $('mainPlayIcon').classList.toggle('hidden', p || b);
    $('mainPauseIcon').classList.toggle('hidden', !p);
    $('mainSpinnerIcon').classList.toggle('hidden', !b);
    $('miniPlayIcon').classList.toggle('hidden', p);
    $('miniPauseIcon').classList.toggle('hidden', !p);
    $('logoPlate').classList.toggle('logo-float-active', p);
    document.querySelectorAll('.eq-bar').forEach((bar) => bar.classList.toggle('paused', !p));

    const dot = $('headerStatusDot'), txt = $('headerStatusText');
    if (b) { txt.textContent = 'Conectando'; dot.className = 'status-dot warn'; }
    else if (p) { txt.textContent = state.sourceMode === 'demo' ? 'Respaldo' : 'En vivo'; dot.className = 'status-dot live'; }
    else if (state.metaOnline === true) { txt.textContent = 'Al aire'; dot.className = 'status-dot live'; }
    else { txt.textContent = 'Listo'; dot.className = 'status-dot'; }

    if (b) { $('playerActionLabel').textContent = 'Conectando señal...'; $('playerSubStatus').textContent = 'stream.biszo.com:8678'; }
    else if (p) { $('playerActionLabel').textContent = state.sourceMode === 'demo' ? 'Audio de respaldo' : 'Transmitiendo en vivo'; $('playerSubStatus').textContent = 'Pulsa para pausar'; }
    else { $('playerActionLabel').textContent = 'Escuchar en vivo'; $('playerSubStatus').textContent = 'Señal directa · stream.biszo.com'; }

    const { current } = getCurrentShowInfo();
    $('miniTitle').textContent = (state.sourceMode !== 'demo' && state.metaTrack) ? state.metaTrack : current.title;
    $('miniSubtitle').textContent = `${state.settings.name} · ${p ? 'En vivo' : 'En pausa'}`;
    $('likeStationIcon').setAttribute('fill', state.likedStation ? 'var(--error)' : 'none');
    $('likeStationIcon').setAttribute('stroke', state.likedStation ? 'var(--error)' : 'currentColor');
    $('likeStationLabel').textContent = state.likedStation ? 'Guardado' : 'Guardar';
    $('miniPlayer').classList.toggle('hidden', state.activeTab === 'live');
  }

  function renderClockAndLiveShow() {
    const { current, upcoming, pNow } = getCurrentShowInfo();
    $('showTimeRange').textContent = `${pad2(current.start)}:00 – ${pad2(current.end)}:00 PET`;
    $('currentShowTitle').textContent = current.title;
    $('currentShowMeta').innerHTML = `<strong>${escapeHtml(state.settings.slogan)}</strong> · ${escapeHtml(current.desc)}`;
    $('footerYear').textContent = String(pNow.getFullYear());

    const container = $('upcomingShowsList');
    container.innerHTML = '';
    upcoming.forEach((show) => {
      const hasRem = state.reminders.includes(show.id);
      const row = document.createElement('div');
      row.className = 'sub-row';
      row.innerHTML = `
        <div class="min-w-0">
          <div class="mono tabular" style="font-size:12px;font-weight:700;color:var(--primary);">${pad2(show.start)}:00 – ${pad2(show.end)}:00</div>
          <div class="truncate" style="font-size:14px;font-weight:700;">${escapeHtml(show.title)}</div>
          <div class="truncate" style="font-size:12px;color:var(--muted);">${escapeHtml(show.host)}</div>
        </div>
        <button type="button" class="btn btn-sm ${hasRem ? 'btn-primary' : ''}">${hasRem ? 'Recordado' : 'Recordar'}</button>
      `;
      row.querySelector('button').addEventListener('click', () => toggleReminder(show.id, show.title));
      container.appendChild(row);
    });
  }

  function toggleReminder(id, title) {
    if (state.reminders.includes(id)) {
      state.reminders = state.reminders.filter((x) => x !== id);
      showToast(`Recordatorio quitado: ${title}`);
    } else {
      state.reminders.push(id);
      showToast(`Recordatorio guardado: ${title}`);
    }
    persist();
    renderClockAndLiveShow();
    renderSchedule();
  }

  function renderSchedule() {
    const bar = $('daySelectorBar');
    bar.innerHTML = '';
    const todayIdx = getPeruNow().getDay();
    const curHr = getPeruNow().getHours();
    $('scheduleDayIndicator').textContent = state.selectedDay === todayIdx ? `Hoy · ${DAYS_ES[state.selectedDay]}` : DAYS_ES[state.selectedDay];
    DAYS_ES.forEach((dayName, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn ${idx === state.selectedDay ? 'active' : ''}`;
      btn.textContent = idx === todayIdx ? `${dayName} (Hoy)` : dayName;
      btn.addEventListener('click', () => { state.selectedDay = idx; renderSchedule(); });
      bar.appendChild(btn);
    });

    const grid = $('scheduleGrid');
    grid.innerHTML = '';
    getScheduleForDay(state.selectedDay).forEach((show) => {
      const isNow = state.selectedDay === todayIdx && curHr >= show.start && curHr < show.end;
      const hasRem = state.reminders.includes(show.id);
      const card = document.createElement('div');
      card.className = `item-card ${isNow ? 'is-now' : ''}`;
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="mono tabular" style="font-size:12px;font-weight:700;color:${isNow ? 'var(--primary)' : 'var(--muted)'};">${pad2(show.start)}:00 – ${pad2(show.end)}:00 PET</span>
            <span class="chip">${isNow ? 'Al aire ahora' : escapeHtml(show.category)}</span>
          </div>
          <h3>${escapeHtml(show.title)}</h3>
          <p style="font-weight:600;margin-bottom:4px;">${escapeHtml(show.host)}</p>
          <p>${escapeHtml(show.desc)}</p>
        </div>
        <div class="item-foot">
          <button type="button" class="rem-btn btn btn-sm ${hasRem ? 'btn-primary' : ''}">${hasRem ? '✓ Recordatorio activo' : '+ Recordar'}</button>
          ${isNow ? '<button type="button" class="listen-now-btn link-btn">Escuchar ahora →</button>' : ''}
        </div>
      `;
      card.querySelector('.rem-btn').addEventListener('click', () => toggleReminder(show.id, show.title));
      const ln = card.querySelector('.listen-now-btn');
      if (ln) ln.addEventListener('click', () => { switchTab('live'); if (!state.isPlaying) togglePlayback(); });
      grid.appendChild(card);
    });
  }

  function renderMessages() {
    const cats = ['Todos', 'Avivamiento', 'Fe', 'Familia', 'Jóvenes', 'Oración', 'Devocional', 'Guardados'];
    const bar = $('messageCategoryBar');
    bar.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn ${state.msgCategory === cat ? 'active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => { state.msgCategory = cat; renderMessages(); });
      bar.appendChild(btn);
    });
    const q = state.msgSearch.trim().toLowerCase();
    const filtered = MESSAGES_DATA.filter((m) => {
      const mc = state.msgCategory === 'Todos' || (state.msgCategory === 'Guardados' ? state.savedMessages.includes(m.id) : m.category === state.msgCategory);
      const mq = !q || m.title.toLowerCase().includes(q) || m.speaker.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
      return mc && mq;
    });
    const list = $('messagesList');
    list.innerHTML = '';
    if (!filtered.length) {
      list.innerHTML = `<div class="card card-pad" style="grid-column:1/-1;text-align:center;color:var(--muted);">No hay mensajes que coincidan.</div>`;
      return;
    }
    filtered.forEach((msg) => {
      const isSaved = state.savedMessages.includes(msg.id);
      const isActive = state.activeSermon && state.activeSermon.id === msg.id;
      const card = document.createElement('article');
      card.className = `item-card ${isActive ? 'is-now' : ''}`;
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="chip">${escapeHtml(msg.category)}</span>
            <span class="mono tabular" style="font-size:12px;color:var(--muted);">${formatDuration(msg.durationSec)}</span>
          </div>
          <h3>${escapeHtml(msg.title)}</h3>
          <p style="margin-bottom:4px;">${escapeHtml(msg.speaker)} · ${escapeHtml(msg.date)}</p>
          <p>${escapeHtml(msg.desc)}</p>
        </div>
        <div class="item-foot">
          <button type="button" class="play-sermon-btn btn btn-primary btn-sm">${isActive && state.sermonPlaying ? 'Pausar vista previa' : 'Escuchar mensaje'}</button>
          <button type="button" class="save-sermon-btn btn btn-sm">${isSaved ? 'Guardado' : 'Guardar'}</button>
        </div>
      `;
      card.querySelector('.play-sermon-btn').addEventListener('click', () => {
        if (isActive) state.sermonPlaying = !state.sermonPlaying;
        else { if (state.isPlaying) togglePlayback(); state.activeSermon = msg; state.sermonPosSec = 0; state.sermonPlaying = true; }
        syncSermonPlayer(); renderMessages();
      });
      card.querySelector('.save-sermon-btn').addEventListener('click', () => {
        state.savedMessages = isSaved ? state.savedMessages.filter((x) => x !== msg.id) : [...state.savedMessages, msg.id];
        showToast(isSaved ? 'Quitado de guardados.' : 'Mensaje guardado.');
        persist(); renderMessages();
      });
      list.appendChild(card);
    });
  }

  function syncSermonPlayer() {
    const box = $('sermonPlayerBox');
    if (!state.activeSermon) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    $('sermonActiveTitle').textContent = state.activeSermon.title;
    $('sermonActiveSpeaker').textContent = `${state.activeSermon.speaker} · ${state.activeSermon.date}`;
    $('sermonPlaySvg').classList.toggle('hidden', state.sermonPlaying);
    $('sermonPauseSvg').classList.toggle('hidden', !state.sermonPlaying);
    $('sermonTimeCurr').textContent = formatDuration(state.sermonPosSec);
    $('sermonTimeTotal').textContent = formatDuration(state.activeSermon.durationSec);
    $('sermonSeekSlider').value = Math.min(100, (state.sermonPosSec / state.activeSermon.durationSec) * 100);
  }

  function renderPrayers() {
    $('prayerCountBadge').textContent = String(state.prayers.length);
    const cats = ['Todos', 'Sanidad', 'Familia', 'Trabajo', 'Salvación', 'Gratitud'];
    const bar = $('prayerFilterBar');
    bar.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn ${state.prayerCategory === cat ? 'active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => { state.prayerCategory = cat; renderPrayers(); });
      bar.appendChild(btn);
    });
    const list = $('prayerList');
    list.innerHTML = '';
    const items = state.prayers.filter((p) => state.prayerCategory === 'Todos' || p.category === state.prayerCategory);
    if (!items.length) {
      list.innerHTML = `<div class="card card-pad" style="text-align:center;color:var(--muted);">Aún no hay peticiones en esta categoría.</div>`;
      return;
    }
    items.forEach((p) => {
      const prayed = state.prayedIds.includes(p.id);
      const card = document.createElement('div');
      card.className = 'card card-pad form-stack';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
          <div><strong>${escapeHtml(p.name)}</strong> <span style="font-size:12px;color:var(--muted);">· ${escapeHtml(p.city || 'Andahuaylas')} · ${escapeHtml(p.time)}</span></div>
          <span class="chip">${escapeHtml(p.category)}</span>
        </div>
        <p style="margin:0;font-size:14px;">${escapeHtml(p.text)}</p>
        <div class="item-foot" style="padding-top:10px;">
          <button type="button" class="pray-btn btn btn-sm ${prayed ? 'btn-primary' : ''}">
            ${prayed ? '♥ Oramos contigo' : '♡ Estoy orando'} (${p.count})
          </button>
        </div>
      `;
      card.querySelector('.pray-btn').addEventListener('click', () => {
        if (prayed) { state.prayedIds = state.prayedIds.filter((x) => x !== p.id); p.count = Math.max(0, p.count - 1); }
        else { state.prayedIds.push(p.id); p.count += 1; showToast('Gracias por unirte en oración.'); }
        persist(); renderPrayers();
      });
      list.appendChild(card);
    });
  }

  function renderGreetings() {
    const feed = $('greetingsFeed');
    feed.innerHTML = '';
    state.greetings.slice(0, 4).forEach((g) => {
      const el = document.createElement('div');
      el.className = 'sub-row';
      el.style.flexDirection = 'column';
      el.style.gap = '4px';
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;width:100%;font-size:12px;">
          <strong>${escapeHtml(g.name)} <span style="font-weight:400;color:var(--muted);">· ${escapeHtml(g.city || 'Andahuaylas')}</span></strong>
          <span style="color:var(--muted);">${escapeHtml(g.time)}</span>
        </div>
        <div style="font-size:13px;">${escapeHtml(g.text)}</div>
      `;
      feed.appendChild(el);
    });
  }

  function renderDevotional() {
    const d = DEVOTIONALS[state.devoIndex];
    const isRead = state.devoRead.includes(state.devoIndex);
    $('devoIndexLabel').textContent = `Día ${state.devoIndex + 1} de ${DEVOTIONALS.length}`;
    $('devoLabel').textContent = isRead ? 'Lectura completada ✓' : 'Lectura del día';
    $('devoTitle').textContent = d.title;
    $('devoAuthor').textContent = `Por ${d.author}`;
    $('devoVerse').textContent = d.verse;
    $('devoRef').textContent = d.ref;
    $('devoPrayer').textContent = d.prayer;
    const body = $('devoBody');
    body.innerHTML = '';
    body.style.fontSize = `${state.devoFontSize}px`;
    $('devoVerse').style.fontSize = `${Math.min(22, state.devoFontSize + 1)}px`;
    d.body.forEach((txt) => {
      const p = document.createElement('p');
      p.style.margin = '0';
      p.textContent = txt;
      body.appendChild(p);
    });
    $('markDevoReadBtn').textContent = isRead ? '✓ Leído' : 'Marcar como leído';
    $('homeVerseText').textContent = d.verse;
    $('homeVerseRef').textContent = d.ref;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
    ['live', 'schedule', 'messages', 'prayer', 'devotional'].forEach((t) => {
      $(`tab-${t}`).classList.toggle('hidden', t !== tabName);
    });
    syncPlayerUI();
    if (tabName === 'live') resizeCanvas();
  }

  // ============================================================
  // Event Wiring
  // ============================================================
  document.querySelectorAll('.nav-tab').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-goto]').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.goto)));
  $('brandHomeBtn').addEventListener('click', () => switchTab('live'));
  $('mainPlayBtn').addEventListener('click', togglePlayback);
  $('miniPlayBtn').addEventListener('click', togglePlayback);
  $('miniJumpLiveBtn').addEventListener('click', () => switchTab('live'));
  $('refreshMetaBtn').addEventListener('click', () => fetchLiveMetadata(true));

  $('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    persist();
  });

  $('installAppBtn').addEventListener('click', triggerInstall);
  $('bannerInstallBtn').addEventListener('click', triggerInstall);
  $('dismissInstallBannerBtn').addEventListener('click', () => {
    state.installDismissed = true;
    $('installBanner').classList.add('hidden');
    persist();
  });
  $('closeInstallModalBtn').addEventListener('click', () => $('installModal').classList.add('hidden'));
  $('okInstallModalBtn').addEventListener('click', () => $('installModal').classList.add('hidden'));
  $('installModal').addEventListener('click', (e) => { if (e.target === $('installModal')) $('installModal').classList.add('hidden'); });

  $('volumeSlider').addEventListener('input', (e) => {
    state.volume = Number(e.target.value);
    state.muted = state.volume === 0;
    updateMasterVolume();
    persist();
  });
  function toggleMute() {
    state.muted = !state.muted;
    if (!state.muted && state.volume === 0) state.volume = 60;
    updateMasterVolume();
  }
  $('muteBtn').addEventListener('click', toggleMute);
  $('miniMuteBtn').addEventListener('click', toggleMute);

  $('streamQualitySelect').addEventListener('change', (e) => {
    state.sourceMode = e.target.value;
    persist();
    syncHeaderAndSettings();
    if (state.isPlaying || state.isBuffering) {
      stopDemoAudio(); stopExternalStream();
      state.isPlaying = false; state.isBuffering = false;
      togglePlayback();
    } else syncPlayerUI();
  });

  function syncTimerBadge() {
    const b = $('headerTimerBadge');
    b.classList.toggle('hidden', state.sleepRemainingSec <= 0);
    if (state.sleepRemainingSec > 0) $('headerTimerText').textContent = formatDuration(state.sleepRemainingSec);
  }
  $('sleepTimerSelect').addEventListener('change', (e) => {
    const mins = Number(e.target.value);
    state.sleepRemainingSec = mins * 60;
    showToast(mins > 0 ? `Apagado programado en ${mins} min.` : 'Temporizador desactivado.');
    syncTimerBadge();
  });
  $('headerTimerBadge').addEventListener('click', () => {
    state.sleepRemainingSec = 0; $('sleepTimerSelect').value = '0'; syncTimerBadge();
    showToast('Temporizador cancelado.');
  });

  $('likeStationBtn').addEventListener('click', () => {
    state.likedStation = !state.likedStation;
    persist(); syncPlayerUI();
    showToast(state.likedStation ? 'Guardada en favoritos.' : 'Quitada de favoritos.');
  });
  $('shareStationBtn').addEventListener('click', () => {
    const url = location.href.startsWith('http') ? location.href : '';
    const shareText = `Escucha en vivo ${state.settings.name} — "${state.settings.slogan}" (${state.settings.city}). WhatsApp: ${formatWhatsappDisplay(state.settings.whatsapp)}.${url ? ' ' + url : ''}`;
    if (navigator.share) {
      navigator.share({ title: state.settings.name, text: shareText, url: url || undefined }).catch(() => {});
    } else {
      copyText(shareText, 'Mensaje para compartir copiado.');
    }
  });
  $('copyVerseBtn').addEventListener('click', () => {
    const d = DEVOTIONALS[state.devoIndex];
    copyText(`${d.verse} — ${d.ref}`, 'Versículo copiado.');
  });
  $('copyWhatsappBtn').addEventListener('click', () => {
    const disp = formatWhatsappDisplay(state.settings.whatsapp);
    copyText(disp, `WhatsApp copiado: ${disp}`);
  });
  $('retryStreamBtn').addEventListener('click', () => {
    const url = getSelectedStreamUrl(); if (url) startExternalStream(url);
  });
  $('fallbackDemoBtn').addEventListener('click', () => {
    state.sourceMode = 'demo'; $('streamQualitySelect').value = 'demo';
    persist(); syncHeaderAndSettings(); startDemoAudio();
  });

  $('greetingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('greetingName').value.trim();
    const city = $('greetingCity').value.trim() || 'Andahuaylas';
    const text = $('greetingText').value.trim();
    if (!name || !text) return;
    state.greetings.unshift({ id: `g_${Date.now()}`, name, city, time: 'Ahora', text });
    state.greetings = state.greetings.slice(0, 12);
    persist(); renderGreetings(); e.target.reset();
    showToast('¡Saludo publicado en el muro!');
  });
  $('sendGreetingWhatsappBtn').addEventListener('click', () => {
    const name = $('greetingName').value.trim();
    const city = $('greetingCity').value.trim();
    const text = $('greetingText').value.trim();
    const msg = text
      ? `Hola ${state.settings.name}, soy ${name || 'un oyente'}${city ? ` desde ${city}` : ''}: ${text}`
      : `Hola ${state.settings.name}, quiero enviar un saludo y pedir una alabanza.`;
    window.open(buildWhatsappUrl(msg), '_blank', 'noopener,noreferrer');
  });

  $('prayerAnon').addEventListener('change', (e) => {
    $('prayerName').disabled = e.target.checked;
    if (e.target.checked) $('prayerName').value = '';
  });
  $('prayerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const anon = $('prayerAnon').checked;
    const name = anon ? 'Anónimo' : ($('prayerName').value.trim() || 'Oyente');
    const category = $('prayerCategory').value;
    const text = $('prayerText').value.trim();
    if (!text) return;
    state.prayers.unshift({ id: `p_${Date.now()}`, name, city: 'Andahuaylas', category, time: 'Ahora', text, count: 1 });
    state.prayedIds.push(state.prayers[0].id);
    persist(); renderPrayers(); e.target.reset(); $('prayerName').disabled = false;
    showToast('Petición publicada en el muro de oración.');
  });
  $('sendPrayerWhatsappBtn').addEventListener('click', () => {
    const anon = $('prayerAnon').checked;
    const name = anon ? 'Anónimo' : ($('prayerName').value.trim() || 'Oyente');
    const cat = $('prayerCategory').value;
    const text = $('prayerText').value.trim();
    window.open(buildWhatsappUrl(`Hola ${state.settings.name}, pido oración (${cat}) — ${name}: ${text || ''}`), '_blank', 'noopener,noreferrer');
  });

  $('messageSearch').addEventListener('input', (e) => { state.msgSearch = e.target.value; renderMessages(); });
  $('sermonToggleBtn').addEventListener('click', () => { state.sermonPlaying = !state.sermonPlaying; syncSermonPlayer(); renderMessages(); });
  $('sermonCloseBtn').addEventListener('click', () => { state.activeSermon = null; state.sermonPlaying = false; syncSermonPlayer(); renderMessages(); });
  $('sermonSeekSlider').addEventListener('input', (e) => {
    if (!state.activeSermon) return;
    state.sermonPosSec = Math.round((Number(e.target.value) / 100) * state.activeSermon.durationSec);
    syncSermonPlayer();
  });

  $('devoPrevBtn').addEventListener('click', () => { state.devoIndex = (state.devoIndex - 1 + DEVOTIONALS.length) % DEVOTIONALS.length; persist(); renderDevotional(); });
  $('devoNextBtn').addEventListener('click', () => { state.devoIndex = (state.devoIndex + 1) % DEVOTIONALS.length; persist(); renderDevotional(); });
  $('fontSmallerBtn').addEventListener('click', () => { state.devoFontSize = Math.max(13, state.devoFontSize - 1); persist(); renderDevotional(); });
  $('fontLargerBtn').addEventListener('click', () => { state.devoFontSize = Math.min(20, state.devoFontSize + 1); persist(); renderDevotional(); });
  $('copyDevoBtn').addEventListener('click', () => {
    const d = DEVOTIONALS[state.devoIndex];
    copyText(`${d.title}\n${d.verse} (${d.ref})\n\n${d.body.join('\n\n')}\n\nOración: ${d.prayer}`, 'Devocional copiado.');
  });
  $('markDevoReadBtn').addEventListener('click', () => {
    state.devoRead = state.devoRead.includes(state.devoIndex)
      ? state.devoRead.filter((i) => i !== state.devoIndex)
      : [...state.devoRead, state.devoIndex];
    persist(); renderDevotional();
  });

  function openSettings() {
    $('cfgName').value = state.settings.name;
    $('cfgFreq').value = state.settings.frequency;
    $('cfgCity').value = state.settings.city;
    $('cfgWhatsapp').value = state.settings.whatsapp;
    $('cfgSlogan').value = state.settings.slogan;
    $('cfgStreamHd').value = state.settings.streamHd;
    $('cfgStreamLite').value = state.settings.streamLite;
    $('settingsModal').classList.remove('hidden');
  }
  function closeSettings() { $('settingsModal').classList.add('hidden'); }
  $('openSettingsBtn').addEventListener('click', openSettings);
  $('closeSettingsBtn').addEventListener('click', closeSettings);
  $('cancelSettingsBtn').addEventListener('click', closeSettings);
  $('settingsModal').addEventListener('click', (e) => { if (e.target === $('settingsModal')) closeSettings(); });
  $('resetSettingsBtn').addEventListener('click', () => {
    state.settings = Object.assign({}, DEFAULT_SETTINGS); state.sourceMode = 'hd';
    persist(); openSettings(); syncHeaderAndSettings(); renderClockAndLiveShow(); syncPlayerUI();
    showToast('Configuración oficial restaurada.');
  });
  $('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings = {
      name: $('cfgName').value.trim() || DEFAULT_SETTINGS.name,
      frequency: $('cfgFreq').value.trim() || DEFAULT_SETTINGS.frequency,
      city: $('cfgCity').value.trim() || DEFAULT_SETTINGS.city,
      whatsapp: $('cfgWhatsapp').value.trim() || DEFAULT_SETTINGS.whatsapp,
      slogan: $('cfgSlogan').value.trim() || DEFAULT_SETTINGS.slogan,
      streamHd: $('cfgStreamHd').value.trim() || DEFAULT_SETTINGS.streamHd,
      streamLite: $('cfgStreamLite').value.trim() || DEFAULT_SETTINGS.streamLite
    };
    persist(); closeSettings(); syncHeaderAndSettings(); renderClockAndLiveShow(); syncPlayerUI();
    showToast('Configuración guardada.');
  });

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'Escape') { closeSettings(); $('installModal').classList.add('hidden'); }
    if (e.code === 'Space') { e.preventDefault(); togglePlayback(); }
    if (e.key.toLowerCase() === 'm') toggleMute();
  });

  // Timers
  setInterval(() => {
    if (state.isPlaying) { state.playbackSeconds += 1; $('elapsedTime').textContent = formatDuration(state.playbackSeconds); }
    if (state.sermonPlaying && state.activeSermon) {
      state.sermonPosSec += 1;
      if (state.sermonPosSec >= state.activeSermon.durationSec) { state.sermonPosSec = state.activeSermon.durationSec; state.sermonPlaying = false; }
      syncSermonPlayer();
    }
    if (state.sleepRemainingSec > 0) {
      state.sleepRemainingSec -= 1; syncTimerBadge();
      if (state.sleepRemainingSec === 0) {
        $('sleepTimerSelect').value = '0';
        if (state.isPlaying || state.isBuffering) togglePlayback();
        showToast('Temporizador cumplido. Radio pausada.');
      }
    }
  }, 1000);
  setInterval(renderClockAndLiveShow, 30000);
  setInterval(() => fetchLiveMetadata(false), 20000);

  // Boot (supports ?tab=... PWA shortcuts)
  applyTheme();
  updateInstallUI();
  syncHeaderAndSettings();
  updateMasterVolume();
  renderClockAndLiveShow();
  renderSchedule();
  renderMessages();
  renderPrayers();
  renderGreetings();
  renderDevotional();

  const urlTab = new URLSearchParams(location.search).get('tab');
  const validTabs = ['live', 'schedule', 'messages', 'prayer', 'devotional'];
  switchTab(validTabs.includes(urlTab) ? urlTab : 'live');

  resizeCanvas();
  drawVisualizer();
  fetchLiveMetadata(false);
})();
