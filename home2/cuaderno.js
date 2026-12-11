/* =========================================================================
   /home2 · Experimento B · Tu cuaderno de inmersiones
   1. Wow 1: la página 001 se escribe sola. Al cargar: número, fecha y lugar.
      Con el scroll (la sección se queda fija): el resto de campos, las notas,
      el perfil y la firma. Al final cae el sello «Día cero».
   2. Al entrar en pantalla: sellos de las páginas, rotulador de la columna NOTAS
      y checks dibujados a mano.
   3. Wow 2: el formulario es la página 001 en blanco. Al apuntarte, cae el sello
      «Llegaste al fondo» en su hueco. No envía nada todavía (como el resto de la web).
   ========================================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const out = (t) => 1 - Math.pow(1 - t, 3);

  // Longitud de cada trazo (para dibujarlo con stroke-dashoffset)
  $$('[data-draw]').forEach((p) => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (_) {} });

  /* ---------- 0. La página 001 cabe siempre en el hero (alto y ancho disponibles) ---------- */
  const book = $('.cu-book');
  if (book) {
    const fit = () => {
      const cs = getComputedStyle(book);
      const w = book.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = book.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      let pw = Math.min(h, 780) * 540 / 740;
      pw = Math.min(pw, w * 0.86, 560);
      $$('.cu-page, .cu-cover', book).forEach((el) => { el.style.width = `${Math.max(150, pw)}px`; });
    };
    fit(); addEventListener('resize', fit);
  }

  /* ---------- 1. La página que se escribe sola ---------- */
  const hero = $('[data-write-hero]');
  if (hero && reduce) {
    $$('[data-w], [data-draw], [data-stamp]', hero).forEach((el) => { el.style.setProperty('--w', 1); el.style.setProperty('--d', 1); el.style.setProperty('--s', 1); });
  } else if (hero) {
    const page = $('[data-page]', hero);
    const stamp = $('[data-stamp]', page);
    const items = $$('[data-w], [data-draw]', page);
    const weight = (el) => (el.hasAttribute('data-draw') ? 26 : el.textContent.length + 5);
    const total = items.reduce((n, el) => n + weight(el), 0);
    let acc = 0;
    const steps = items.map((el) => { const a = acc / total; acc += weight(el); return { el, a, b: acc / total, draw: el.hasAttribute('data-draw') }; });
    const introEnd = steps[2].b;   // número, fecha y lugar
    let intro = 0, raf = 0;
    hero.classList.add('is-live');

    const paint = () => {
      raf = 0;
      const r = hero.getBoundingClientRect();
      const run = hero.offsetHeight - innerHeight;
      const p = run > 0 ? clamp(-r.top / run, 0, 1) : 0;
      const q = Math.max(intro * introEnd, p > 0 ? introEnd + (1 - introEnd) * seg(p, 0.03, 0.78) : 0);
      steps.forEach(({ el, a, b, draw }) => el.style.setProperty(draw ? '--d' : '--w', out(seg(q, a, b)).toFixed(3)));
      stamp.style.setProperty('--s', out(seg(p, 0.8, 0.9)).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    paint();
    // Al cargar se escriben solos el número, la fecha y el lugar
    const t0 = performance.now() + 450;
    const run = (t) => { intro = clamp((t - t0) / 1500, 0, 1); paint(); if (intro < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }

  /* ---------- 2. Al entrar en pantalla ---------- */
  const inEls = $$('[data-in]');
  if (reduce || !('IntersectionObserver' in window)) inEls.forEach((el) => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.3 });
    inEls.forEach((el) => io.observe(el));
  }

  /* ---------- 3. El sello al apuntarte ---------- */
  const form = $('[data-join]');
  if (form) {
    const name = $('input[name="nombre"]', form), mail = $('input[name="email"]', form), msg = $('.cu-form__msg', form);
    const ok = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    [name, mail].forEach((i) => i.addEventListener('input', () => i.closest('.cu-in').classList.remove('is-error')));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = [];
      if (!name.value.trim()) bad.push(name);
      if (!ok(mail.value.trim())) bad.push(mail);
      bad.forEach((i) => i.closest('.cu-in').classList.add('is-error'));
      if (bad.length) { msg.textContent = 'Falta tu nombre o el email no está bien.'; bad[0].focus(); return; }
      $$('input, button', form).forEach((i) => { i.disabled = true; });
      msg.textContent = '';
      form.classList.add('is-sealed');
      if (navigator.vibrate && !reduce) setTimeout(() => navigator.vibrate(18), 720);
      const live = document.createElement('p'); live.className = 'sr-only'; live.setAttribute('role', 'status');
      live.textContent = 'Hecho. Te escribimos para cerrar fecha. Nos vemos en junio.';
      form.appendChild(live);
    });
  }
})();
