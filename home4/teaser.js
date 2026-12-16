/* =========================================================================
   /home4 · Teaser que crece desde dentro de la frase (como vranded.haus)
   1. El vídeo es el teaser entero y se reproduce siempre, en bucle y sin
      sonido, desde que te acercas a la sección.
   2. La frase va siempre a la misma distancia del hero que del borde de
      abajo (sube despacio mientras se va el hero) y, cuando la sección se
      fija, queda centrada. Al bajar, el vídeo se abre paso: el hueco crece
      dentro de la línea y empuja «algo más» y «que inmersiones.» a los
      lados y las otras líneas arriba y abajo, hasta ocupar casi toda la
      pantalla (recortado para llenar, como object-fit: cover). Luego sube
      con la sección y entra «Dentro y fuera».
   3. El óvalo (o tocar el vídeo) activa y quita el sonido. El vídeo no se
      para ni vuelve al principio. Al salir de la sección se queda en pausa y
      sin sonido; al volver sigue sin sonido.
   4. La flecha en círculo de abajo a la izquierda vuelve a empezar el
      teaser. Con ratón, al acercarte el óvalo se pone azul, se encaja en la
      esquina y lleva ese mismo icono.
   ========================================================================= */
(() => {
  'use strict';
  const sec = document.querySelector('[data-tz]');
  if (!sec) return;
  const $ = (s) => sec.querySelector(s);
  const stage = $('[data-tz-stage]'), slot = $('[data-tz-slot]'), film = $('[data-tz-film]'), video = $('[data-tz-video]'), text = $('.tz__text');
  const line = $('.tz__ln--v');
  const hit = $('[data-tz-sound]'), reset = $('[data-tz-reset]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const lerp = (a, b, t) => a + (b - a) * t;
  const GROW_END = 0.94;    // el vídeo llega a su tamaño final justo antes de que la sección suba
  const MAX_RATIO = 2.2;    // en pantallas muy anchas no se estira más (no corta los subtítulos)

  /* ---------- Fuente: horizontal o vertical (Reels), ligera o HD ---------- */
  let S0, B, raf = 0;
  const isTall = () => innerWidth < 700 && innerHeight > innerWidth * 1.2;
  let tall = isTall(), loaded = false, sound = false;
  const pickSrc = () => {
    const d = video.dataset, dpr = Math.min(devicePixelRatio || 1, 2);
    const saveData = navigator.connection && navigator.connection.saveData;
    const w = (B ? B.w : innerWidth) * dpr;
    if (tall) return (!saveData && w > 900 && d.vHd) || d.v;
    return (!saveData && w > 1500 && d.hHd) || d.h;
  };
  const setPoster = () => {
    video.poster = (tall && video.dataset.posterMovil) || video.dataset.poster;
    film.classList.toggle('is-tall', tall);
    video.style.objectPosition = tall ? '50% 50%' : '50% 80%';   // al recortar, que se coma antes el cielo que los subtítulos
    film.style.backgroundImage = `url("${video.poster}")`;        // mientras carga el primer fotograma, el póster (no negro)
    film.style.backgroundPosition = video.style.objectPosition;
  };
  const playSafe = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  const load = () => {
    if (loaded) return;
    loaded = true;
    video.src = pickSrc();
    // El teaser abre con un segundo en negro: la primera vez arranca en el ojo
    video.addEventListener('loadedmetadata', () => { if (video.currentTime < 1) video.currentTime = 1; }, { once: true });
    // Hasta que no está en el ojo, se ve el póster (no el negro del principio)
    const show = () => { if (video.currentTime >= 1) { film.classList.add('is-on'); video.removeEventListener('timeupdate', show); } };
    video.addEventListener('timeupdate', show);
  };

  /* ---------- 1. La frase centrada en el blanco y el vídeo abriéndose paso ---------- */
  const GAP_MIN = 48;   // al entrar la sección, la frase nunca se pega al hero
  const measure = () => {
    slot.style.width = slot.style.height = '';
    S0 = { w: slot.offsetWidth, h: slot.offsetHeight };   // el hueco en reposo (2,3 × 0,74 em)
    const W = stage.clientWidth, H = stage.clientHeight;
    const m = clamp(Math.min(W, H) * 0.04, 16, 40);   // casi a sangre, como vranded (33 px en un portátil)
    let w = W - 2 * m, h = H - 2 * m;
    if (w / h > MAX_RATIO) w = h * MAX_RATIO;
    B = { w, h };
  };
  // Posición del hueco dentro del bloque de texto, sin contar transformaciones
  const offsetIn = (el) => { let x = 0, y = 0; while (el && el !== text) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y }; };
  const progress = () => {
    const r = sec.getBoundingClientRect();
    const run = sec.offsetHeight - stage.offsetHeight;
    return run > 0 ? clamp(-r.top / run, 0, 1) : 0;
  };
  const growth = () => clamp(progress() / GROW_END, 0, 1);
  const paint = () => {
    raf = 0;
    const W = stage.clientWidth, H = stage.clientHeight;
    const top = sec.getBoundingClientRect().top;   // = borde de abajo del hero
    const p = growth();
    const g = p < 0.85 ? p : 0.85 + (1 - Math.pow(1 - (p - 0.85) / 0.15, 2)) * 0.15;   // casi lineal, frena al final
    // El hueco crece dentro de la línea (empuja las palabras)
    const w = lerp(S0.w, B.w, g), h = lerp(S0.h, B.h, g);
    slot.style.width = `${w}px`;
    slot.style.height = `${h}px`;
    const o = offsetIn(slot), cx = o.x + w / 2, cy = o.y + h / 2, bh = text.offsetHeight;
    // Centro de la frase: a medio camino entre el hero y el borde de abajo; fijada, en el centro
    const C = top > 0 ? Math.max((H - top) / 2, bh / 2 + GAP_MIN) : H / 2;
    // A medida que crece, el vídeo (no la frase) es lo que queda centrado
    const dx = (W / 2 - cx) * g;
    const ty = C - cy * g - (bh / 2) * (1 - g);
    line.style.transform = `translate3d(${dx.toFixed(2)}px, 0, 0)`;
    text.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0)`;
    text.style.setProperty('--tz-fade', (1 - clamp((g - 0.72) / 0.2, 0, 1)).toFixed(3));   // las palabras se apagan al final
    // El vídeo va justo encima del hueco
    film.style.width = `${w}px`;
    film.style.height = `${h}px`;
    film.style.setProperty('--tz-fh', `${h}px`);   // para encajar el óvalo azul en la esquina
    film.style.transform = `translate3d(${(cx - w / 2 + dx).toFixed(2)}px, ${(ty + cy - h / 2).toFixed(2)}px, 0)`;
    film.classList.toggle('is-big', g > 0.6);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

  setPoster();
  if (!reduce) {
    sec.classList.add('is-live');
    const start = () => { measure(); paint(); sec.classList.add('is-ready'); };
    requestAnimationFrame(start);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => {
      if (isTall() !== tall) {   // al girar el móvil cambia el corte (vertical u horizontal)
        tall = !tall; setPoster();
        if (loaded) {
          const t = video.currentTime;
          video.src = pickSrc();
          video.addEventListener('loadedmetadata', () => { video.currentTime = t; if (visible) playSafe(); }, { once: true });
        }
      }
      measure(); paint();
    });
    document.fonts && document.fonts.ready.then(() => { measure(); paint(); });
  } else {
    film.classList.add('is-big');
  }

  /* ---------- 2. Sonido sí, sonido no ---------- */
  const setSound = (on) => {
    sound = on;
    video.muted = !on;
    film.classList.toggle('is-sound', on);
    hit.setAttribute('aria-pressed', String(on));
    hit.setAttribute('aria-label', on ? 'Quitar el sonido del teaser de Fondo' : 'Activar el sonido del teaser de Fondo');
  };
  hit.addEventListener('click', () => {
    if (film.classList.contains('is-reset')) { restart(); return; }   // el óvalo azul encajado reinicia
    load();
    setSound(!sound);
    if (video.paused) playSafe();
    // Si aún es pequeño, baja hasta que ocupe la pantalla
    if (!reduce && sound && growth() < 1) {
      const r = sec.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + (sec.offsetHeight - stage.offsetHeight) * GROW_END, behavior: 'smooth' });
    }
  });

  /* ---------- 3. Reiniciar: desde el segundo 0, con el sonido como esté ---------- */
  const restart = () => {
    load();
    video.currentTime = 0;
    playSafe();
    reset.classList.remove('is-spin'); void reset.offsetWidth; reset.classList.add('is-spin');
  };
  reset.addEventListener('click', restart);
  const resetOn = () => { film.style.setProperty('--tz-fh', `${film.offsetHeight}px`); film.classList.add('is-reset'); };
  const resetOff = () => film.classList.remove('is-reset');
  // Imán: entra solo muy cerca del icono y no suelta hasta salir del óvalo azul (con un poco de margen)
  const IMAN_IN = 34, IMAN_OUT = 10;
  film.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !film.classList.contains('is-big')) return;
    const f = film.getBoundingClientRect(), cs = getComputedStyle(film);
    const m = parseFloat(cs.getPropertyValue('--rz-m')), w = parseFloat(cs.getPropertyValue('--rz-w')), h = w * 119 / 303;
    const x = e.clientX - f.left, y = f.bottom - e.clientY;   // desde la esquina de abajo a la izquierda
    if (!film.classList.contains('is-reset')) {
      if (Math.hypot(x - (m + w / 2), y - (m + h / 2)) < IMAN_IN) resetOn();
    } else if (x > m + w + IMAN_OUT || y > m + h + IMAN_OUT) {
      resetOff();
    }
  });
  film.addEventListener('pointerleave', resetOff);
  reset.addEventListener('focus', () => { if (reset.matches(':focus-visible')) resetOn(); });
  reset.addEventListener('blur', resetOff);

  /* ---------- 4. Siempre en bucle: se carga al acercarse y se para fuera de pantalla ---------- */
  let visible = false;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '50% 0px 50% 0px' }).observe(sec);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { load(); if (!reduce || sound) playSafe(); }
    else { video.pause(); if (sound) setSound(false); }
  }).observe(film);
})();
