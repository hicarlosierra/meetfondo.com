/* =========================================================================
   /home4 · Teaser que crece desde dentro de la frase (como vranded.haus)
   1. La sección se queda fija; el vídeo pasa del hueco entre «algo más» y
      «que inmersiones» a ocupar la pantalla (el mayor 16:9 que cabe).
   2. Mientras crece: bucle sin sonido (data-preview), que se carga al acercarse.
   3. Al tocarlo: el teaser entero con sonido desde el principio (data-full).
      Otro toque pausa y sigue. Al acabar vuelve al bucle mudo. Si sales de la
      sección mientras suena, se pausa. En móvil se abre a pantalla completa.
   ========================================================================= */
(() => {
  'use strict';
  const sec = document.querySelector('[data-tz]');
  if (!sec) return;
  const $ = (s) => sec.querySelector(s);
  const stage = $('[data-tz-stage]'), slot = $('[data-tz-slot]'), film = $('[data-tz-film]'), video = $('[data-tz-video]'), time = $('[data-tz-time]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const GROW_END = 0.72;

  /* ---------- Fuentes: la misma lógica que el hero (HEVC si se puede; vertical en móvil) ---------- */
  const hevc = /^probably$/.test(video.canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"'));
  const isTall = () => innerWidth < 700 && innerHeight > innerWidth * 1.2;
  let tall = isTall(), previewSrc = '';
  const pickPreview = (w) => {
    const base = video.dataset.preview, dpr = Math.min(devicePixelRatio || 1, 2);
    const name = tall ? (w * dpr > 800 ? 'movil' : 'movil-sd') : (w * dpr > 1400 ? '1920' : '1280');
    return `${base}-${name}${hevc ? '-hevc' : ''}.mp4`;
  };
  const fullSrc = () => {
    const d = video.dataset, w = (B ? B.w : innerWidth) * Math.min(devicePixelRatio || 1, 2);
    const saveData = navigator.connection && navigator.connection.saveData;
    if (tall) return ((w < 800 || saveData) && d.fullMovilSd) || d.fullMovil || d.full;
    return ((w < 1400 || saveData) && d.fullSd) || d.full;
  };
  const setPoster = () => { video.poster = (tall && video.dataset.posterMovil) || video.dataset.poster; film.classList.toggle('is-tall', tall); };
  setPoster();

  /* ---------- 1. Del hueco a la pantalla ---------- */
  const text = $('.tz__text');
  let A, B, raf = 0;
  const measure = () => {
    const s = stage.getBoundingClientRect(), r = slot.getBoundingClientRect();
    A = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
    const cs = getComputedStyle(stage);
    const W = stage.clientWidth, H = stage.clientHeight;
    const padX = parseFloat(cs.paddingLeft), top = parseFloat(cs.paddingTop);
    const availW = W - 2 * padX, availH = H - top - (W < 900 ? 24 : padX);
    const ratio = tall ? 9 / 16 : 16 / 9;   // ancho / alto al final
    let w = availW, h = w / ratio;
    if (h > availH) { h = availH; w = h * ratio; }
    B = { x: (W - w) / 2, y: top + (availH - h) / 2, w, h };
  };
  const progress = () => {
    const r = sec.getBoundingClientRect();
    const run = sec.offsetHeight - stage.offsetHeight;
    return run > 0 ? clamp(-r.top / run, 0, 1) : 0;
  };
  const paint = () => {
    raf = 0;
    const g = inOut(seg(progress(), 0.02, GROW_END));
    film.style.width = `${lerp(A.w, B.w, g)}px`;
    film.style.height = `${lerp(A.h, B.h, g)}px`;
    film.style.transform = `translate3d(${lerp(A.x, B.x, g)}px, ${lerp(A.y, B.y, g)}px, 0)`;
    film.classList.toggle('is-big', g > 0.96);
    text.style.opacity = (1 - seg(g, 0.5, 0.85)).toFixed(3);   // la frase se apaga bajo el vídeo
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

  if (!reduce) {
    sec.classList.add('is-live');
    const start = () => { measure(); paint(); sec.classList.add('is-ready'); };
    requestAnimationFrame(start);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => {
      // Al girar el móvil cambia el corte (vertical u horizontal)
      if (isTall() !== tall) { tall = !tall; setPoster(); if (previewSrc && !sound) { previewSrc = ''; loadPreview(); playSafe(); } }
      measure(); paint();
    });
    document.fonts && document.fonts.ready.then(() => { measure(); paint(); });
  } else {
    film.classList.add('is-big');
  }

  /* ---------- 2. Bucle mudo: se carga al acercarse y se para al alejarse ---------- */
  const playSafe = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  const loadPreview = () => {
    if (previewSrc) return;
    previewSrc = pickPreview(B ? B.w : innerWidth);
    if (hevc) video.addEventListener('error', () => { if (!sound) { previewSrc = previewSrc.replace('-hevc', ''); video.src = previewSrc; playSafe(); } }, { once: true });
    video.src = previewSrc;
  };
  let sound = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      loadPreview();
      if (!sound && !reduce) playSafe();
    } else if (!video.paused) {
      video.pause();
      if (sound) film.classList.add('is-paused');
    }
  }, { rootMargin: '60% 0px 60% 0px' });
  io.observe(sec);

  /* ---------- 3. Con sonido ---------- */
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const toPreview = () => {
    sound = false;
    film.classList.remove('is-sound', 'is-paused');
    film.setAttribute('aria-label', 'Ver el teaser de Fondo con sonido');
    video.muted = true; video.loop = true;
    video.src = previewSrc || pickPreview(B ? B.w : innerWidth);
    if (!reduce) playSafe();
  };
  const toSound = () => {
    sound = true;
    film.classList.add('is-sound'); film.classList.remove('is-paused');
    film.setAttribute('aria-label', 'Pausar el teaser');
    video.loop = false; video.muted = false;
    video.src = fullSrc(); video.currentTime = 0;
    const p = video.play();
    if (p && p.catch) p.catch(() => { video.muted = true; playSafe(); });
    // Si aún no ha crecido del todo, baja hasta que ocupe la pantalla
    if (!reduce && progress() < GROW_END) {
      const r = sec.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + (sec.offsetHeight - stage.offsetHeight) * (GROW_END + 0.04), behavior: 'smooth' });
    }
    // Móvil: a pantalla completa (iPhone usa la del propio vídeo)
    if (!fine.matches) {
      try {
        if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
        else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      } catch (_) {}
    }
  };
  film.addEventListener('click', () => {
    if (!sound) { toSound(); return; }
    if (video.paused) { playSafe(); film.classList.remove('is-paused'); film.setAttribute('aria-label', 'Pausar el teaser'); }
    else { video.pause(); film.classList.add('is-paused'); film.setAttribute('aria-label', 'Seguir viendo el teaser'); }
  });
  video.addEventListener('timeupdate', () => { if (sound && video.duration) time.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration)}`; });
  video.addEventListener('ended', () => { if (sound) toPreview(); });
  // Al salir de pantalla completa en el iPhone, sigue donde estaba
  video.addEventListener('webkitendfullscreen', () => { if (sound && video.paused) film.classList.add('is-paused'); });
})();
