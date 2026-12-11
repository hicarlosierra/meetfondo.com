/* =========================================================================
   /home1 · Experimento A · Postales desde el fondo
   1. Wow 1: la postal del hero viaja al centro, crece y se da la vuelta con el scroll.
      El reverso se escribe a mano línea a línea y al final cae el matasellos.
   2. Las tres postales del catálogo: se enderezan con el ratón y se dan la vuelta al tocarlas.
   3. Wow 2: el buzón. La newsletter es una postal; al enviarla entra por la ranura.
   Con «reducir movimiento»: nada se fija ni vuela; el reverso va en su propia sección.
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
  const out = (t) => 1 - Math.pow(1 - t, 3);

  /* ---------- 1. La postal que se da la vuelta ---------- */
  const flip = $('[data-flip]');
  if (flip) {
    const stage = $('[data-flip-stage]', flip);
    const card = $('[data-flip-card]', flip);
    const inner = $('[data-flip-in]', flip);
    const slot = $('[data-flip-slot]', flip);
    const claim = $('[data-flip-claim]', flip);
    const lines = $$('[data-write] > span', card);
    const stamp = $('[data-stamp]', card);
    // Cada línea escrita ocupa un tramo proporcional a su longitud
    const total = lines.reduce((n, l) => n + l.textContent.length + 6, 0);
    let acc = 0;
    const spans = lines.map((l) => { const a = acc / total; acc += l.textContent.length + 6; return [l, a, acc / total]; });

    let A, B, raf = 0, last = -1;

    const measure = () => {
      const s = stage.getBoundingClientRect();
      const r = slot.getBoundingClientRect();
      A = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      const W = stage.clientWidth, H = stage.clientHeight;
      const top = claim.offsetTop + claim.offsetHeight + (W < 900 ? 18 : 28);
      const bottom = H - (W < 900 ? 22 : 36);
      const avail = Math.max(200, bottom - top);
      let w, h;
      if (W < 700) {                        // móvil: el reverso se pone en vertical
        w = Math.min(W - 40, 420); h = Math.min(avail, w * 1.62);
      } else {
        w = Math.min(1040, W * 0.74); h = w * 660 / 1040;
        if (h > avail) { h = avail; w = h * 1040 / 660; }
      }
      B = { x: (W - w) / 2, y: top + (avail - h) / 2, w, h };
      last = -1;
    };

    const paint = (p) => {
      if (p === last) return;
      last = p;
      const fade = inOut(seg(p, 0.02, 0.18));
      const move = inOut(seg(p, 0.1, 0.52));
      const turn = inOut(seg(p, 0.2, 0.5));
      stage.style.setProperty('--fade', fade.toFixed(4));
      stage.style.setProperty('--bg', seg(p, 0.14, 0.44).toFixed(4));
      stage.style.setProperty('--claim', out(seg(p, 0.48, 0.6)).toFixed(4));
      const x = lerp(A.x, B.x, move), y = lerp(A.y, B.y, move), w = lerp(A.w, B.w, move), h = lerp(A.h, B.h, move);
      card.style.width = `${w}px`; card.style.height = `${h}px`;
      card.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      inner.style.transform = `rotateY(${(turn * 180).toFixed(2)}deg)`;
      inner.style.rotate = `z ${lerp(-1.5, -0.8, move).toFixed(2)}deg`;
      const wp = seg(p, 0.55, 0.9);
      spans.forEach(([el, a, b]) => el.style.setProperty('--w', out(seg(wp, a, b)).toFixed(3)));
      stamp.style.setProperty('--s', out(seg(p, 0.88, 0.95)).toFixed(3));
    };

    const progress = () => {
      const r = flip.getBoundingClientRect();
      const run = flip.offsetHeight - stage.offsetHeight;
      return run > 0 ? clamp(-r.top / run, 0, 1) : 0;
    };
    const tick = () => { raf = 0; paint(progress()); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };

    if (reduce) {
      // Estática: la postal se queda en la pila y el reverso va en su propia sección
      const st = $('[data-flip-static]');
      const c = document.createElement('div'); c.className = 'pz-card';
      const back = $('[data-flip-back]', card).cloneNode(true); back.removeAttribute('data-flip-back');
      c.appendChild(back);
      const cl = claim.cloneNode(true); cl.removeAttribute('aria-hidden');
      st.append(cl, c); st.hidden = false;
      measure(); paint(0);
      addEventListener('resize', () => { measure(); paint(0); });
    } else {
      flip.classList.add('is-live');
      requestAnimationFrame(() => { measure(); paint(progress()); });
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', () => { measure(); paint(progress()); });
      document.fonts && document.fonts.ready.then(() => { measure(); paint(progress()); });
    }
    card.style.visibility = 'visible';
  }

  /* ---------- 2. Postales del catálogo: se dan la vuelta ---------- */
  $$('[data-turn]').forEach((b) => {
    b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'));
  });

  /* ---------- 3. El buzón ---------- */
  const mail = $('[data-mailcard]');
  const box = $('[data-mailbox]');
  const slotIn = $('[data-mailslot]');
  if (mail && box) {
    const input = $('input', mail), field = $('.field', mail), done = $('.pz-mailcard__done', mail);
    const ok = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    input.addEventListener('input', () => { field.classList.remove('is-error'); done.textContent = ''; });
    const finish = () => {
      mail.classList.add('is-sent');
      done.textContent = 'Recibida. Te escribimos pronto.';
      box.classList.remove('is-bump'); void box.offsetWidth; box.classList.add('is-bump');
    };
    mail.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!ok(input.value.trim())) { field.classList.add('is-error'); done.textContent = 'Revisa el email, porfa.'; input.focus(); return; }
      input.blur();
      if (reduce || !mail.animate) { finish(); return; }
      const r = mail.getBoundingClientRect();
      const w = mail.offsetWidth, h = mail.offsetHeight;
      const fly = mail.cloneNode(true);
      fly.classList.add('pz-flyer'); fly.removeAttribute('data-mailcard'); fly.setAttribute('aria-hidden', 'true');
      $$('input, button', fly).forEach((el) => el.setAttribute('tabindex', '-1'));
      $('input', fly).value = input.value;
      fly.style.width = `${w}px`; fly.style.height = `${h}px`; fly.style.rotate = '0deg';
      document.body.appendChild(fly);
      const sx = scrollX, sy = scrollY;   // el vuelo va en coordenadas de página: si haces scroll, la postal y el buzón se mueven juntos
      const cx = r.left + sx + r.width / 2, cy = r.top + sy + r.height / 2;
      const s0 = { x: cx - w / 2, y: cy - h / 2 };
      const sl = slotIn.getBoundingClientRect();
      const k = (sl.width * 0.86) / w;
      const tx = sl.left + sx + sl.width / 2 - w / 2, ty = sl.top + sy + sl.height / 2 - h * k;
      mail.style.opacity = '0';
      const a1 = fly.animate([
        { transform: `translate(${s0.x}px, ${s0.y}px) rotate(-3deg) scale(1)` },
        { transform: `translate(${tx}px, ${ty - 40}px) rotate(4deg) scale(${(k * 1.15).toFixed(3)})`, offset: 0.7 },
        { transform: `translate(${tx}px, ${ty}px) rotate(0deg) scale(${k.toFixed(3)})` }
      ], { duration: 900, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'forwards' });
      a1.onfinish = () => {
        const a2 = fly.animate([
          { transform: `translate(${tx}px, ${ty}px) scale(${k.toFixed(3)})`, clipPath: 'inset(0 0 0% 0)' },
          { transform: `translate(${tx}px, ${ty + h * k}px) scale(${k.toFixed(3)})`, clipPath: 'inset(0 0 100% 0)' }
        ], { duration: 520, easing: 'cubic-bezier(0.55, 0, 0.75, 0.35)', fill: 'forwards' });
        a2.onfinish = () => {
          fly.remove(); finish();
          mail.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'ease-out', fill: 'forwards' })
            .onfinish = () => { mail.style.opacity = ''; };
        };
      };
    });
  }
})();
