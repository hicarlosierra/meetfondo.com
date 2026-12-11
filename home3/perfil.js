/* =========================================================================
   /home3 · Experimento C · Perfil de inmersión
   1. Wow 1: la línea de flotación. El hero se queda fijo y el agua sube hasta
      cubrirlo todo. Debajo, el mismo contenido en blanco y el wordmark refractado.
   2. Profundímetro fijo y línea de profundidad: 0 m en el hero, 6 m en las
      experiencias, 18 m en el fondo, 5 m en la parada y 0 m en la superficie.
      El tiempo corre mientras estás bajo el agua, como en un ordenador de buceo.
   3. Wow 2: la parada de seguridad. Sección fija y cuenta atrás de 3:00 a 0:00
      con el scroll; cada punto aparece en su minuto. Al llegar a 0:00, burbujas.
   Con «reducir movimiento»: nada se fija; el profundímetro sigue marcando.
   ========================================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const hero = $('[data-dive]');
  const stage = $('[data-stage]');
  const stop = $('[data-pin]');
  const gauge = $('[data-gauge]');
  const rail = $('[data-rail]');
  // Fijos de verdad: fuera de .page (que es un contenedor y los arrastraría con el scroll)
  [gauge, rail].forEach((el) => el && document.body.appendChild(el));

  if (!reduce) { hero && hero.classList.add('is-live'); stop && stop.classList.add('is-live'); }

  /* ---------- 1. Composición del hero: el wordmark cabe y la línea de flotación lo corta ---------- */
  let wl0 = 0;
  const layout = () => {
    if (!stage) return;
    const copy = $('[data-copy]', stage);
    const W = stage.clientWidth, H = stage.clientHeight;
    const pad = copy.offsetLeft;
    const bottomCopy = copy.offsetTop + copy.offsetHeight;
    const gap = W < 900 ? 20 : 28;
    const avail = H - bottomCopy - gap - (W < 900 ? 64 : 56);   // abajo queda sitio para «baja, que te enseñamos»
    let w = W < 900 ? W - 12 : W - 2 * pad, h = w * 436 / 1376;
    if (h > avail) { h = Math.max(60, avail); w = h * 1376 / 436; }
    const top = bottomCopy + gap + Math.max(0, (avail - h) * (W < 900 ? 0.3 : 0.5));
    wl0 = Math.round(top + h * 0.5);
    stage.style.setProperty('--wm-w', `${w}px`);
    stage.style.setProperty('--wm-x', `${(W - w) / 2}px`);
    stage.style.setProperty('--wm-top', `${top}px`);
    stage.style.setProperty('--wl0', `${wl0}px`);
  };

  /* ---------- 2. Profundidad según el scroll ---------- */
  let anchors = [];
  const sec = (d) => $(`[data-depth-sec="${d}"]`);
  const measure = () => {
    layout();
    const vh = innerHeight, y = (el) => el.getBoundingClientRect().top + scrollY;
    const six = sec('6'), deep = sec('18'), top = sec('0');
    const heroEnd = hero ? y(hero) + hero.offsetHeight - vh : 0;
    anchors = [[0, 0], [Math.max(1, heroEnd), 3]];
    if (six) anchors.push([y(six) + six.offsetHeight / 2 - vh / 2, 6]);
    if (deep) anchors.push([y(deep) + deep.offsetHeight / 2 - vh / 2, 18]);
    if (stop) { anchors.push([y(stop), 5]); anchors.push([y(stop) + Math.max(1, stop.offsetHeight - vh), 5]); }
    if (top) anchors.push([y(top) - vh * 0.35, 0]);
    anchors.sort((a, b) => a[0] - b[0]);
  };
  const depthAt = (s) => {
    if (!anchors.length) return 0;
    if (s <= anchors[0][0]) return anchors[0][1];
    for (let i = 1; i < anchors.length; i++) {
      const [x0, d0] = anchors[i - 1], [x1, d1] = anchors[i];
      if (s <= x1) return lerp(d0, d1, x1 > x0 ? (s - x0) / (x1 - x0) : 1);
    }
    return anchors[anchors.length - 1][1];
  };
  const darkSecs = ['.pf-six', '.pf-deep', '.pf-stop'].map((q) => $(q)).filter(Boolean);
  const isDarkAt = (yy, wl) => {
    if (hero) { const r = hero.getBoundingClientRect(); if (yy >= r.top && yy <= r.bottom) return yy > wl; }
    return darkSecs.some((el) => { const r = el.getBoundingClientRect(); return yy >= r.top && yy <= r.bottom; });
  };

  let depth = 0, raf = 0;
  const paint = () => {
    raf = 0;
    const vh = innerHeight;
    // Hero: el agua sube
    let wl = wl0;
    if (hero && stage) {
      const r = hero.getBoundingClientRect();
      const run = hero.offsetHeight - stage.offsetHeight;
      const p = run > 0 ? clamp(-r.top / run, 0, 1) : 0;
      wl = reduce ? wl0 : lerp(wl0, -6, inOut(seg(p, 0.04, 0.92)));
      stage.style.setProperty('--wl', `${wl.toFixed(1)}px`);
      stage.style.setProperty('--p', p.toFixed(3));
      wl += r.top > 0 ? r.top : 0;
      // La cabecera se pone blanca cuando el agua ya la cubre
      const air = $('.pf-air', stage);
      if (air) air.dataset.theme = wl < 70 ? 'dark' : 'light';
    }
    // Profundímetro
    depth = Math.max(0, depthAt(scrollY));
    if (gauge) {
      $('[data-depth]', gauge).textContent = depth.toFixed(1).replace('.', ',');
      const g = gauge.getBoundingClientRect();
      gauge.classList.toggle('is-dark', isDarkAt(g.top + g.height / 2, wl));
    }
    if (rail) {
      rail.style.setProperty('--depth-p', (depth / 18).toFixed(4));
      const d = $('[data-dot]', rail).getBoundingClientRect();
      rail.classList.toggle('is-dark', isDarkAt(d.top + 4, wl));
    }
    // Parada de seguridad
    if (stop) {
      const r = stop.getBoundingClientRect();
      const run = stop.offsetHeight - vh;
      const q = reduce || run <= 0 ? 0 : clamp(-r.top / run, 0, 1);
      const left = Math.round(180 * (1 - seg(q, 0.02, 0.96)));
      $('[data-timer]', stop).textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      $('[data-bar]', stop).parentElement.style.setProperty('--q', seg(q, 0.02, 0.96).toFixed(4));
      $$('[data-at]', stop).forEach((li) => li.classList.toggle('is-on', q >= parseFloat(li.dataset.at)));
      stop.classList.toggle('is-up', q >= 0.96);
    }
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const refresh = () => { measure(); paint(); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', refresh);
  addEventListener('load', refresh);
  document.fonts && document.fonts.ready.then(refresh);
  refresh();

  // Tiempo de inmersión: corre mientras estás por debajo de la superficie
  let secs = 0;
  const tEl = gauge && $('[data-time]', gauge);
  setInterval(() => {
    if (depth > 0.3 && !document.hidden) secs++;
    if (tEl) tEl.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  }, 1000);

  /* ---------- Las tarjetas caen a su profundidad al entrar ---------- */
  const inEls = $$('[data-in]');
  if (reduce || !('IntersectionObserver' in window)) inEls.forEach((el) => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    inEls.forEach((el) => io.observe(el));
  }
})();
