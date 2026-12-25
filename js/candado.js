/* =========================================================================
   Candado provisional: una contraseña para entrar a la web mientras la
   preparamos. Es solo para que no curiosee cualquiera; no es seguridad de
   verdad (el contenido sigue en el código de la página).

   - Cada página lleva en el <head> tres líneas que comprueban si este
     navegador ya entró. Si no, ocultan la página (clase pw-lock en <html>).
   - Este archivo pinta la pantalla de la contraseña y, si es la buena, la
     recuerda en este navegador (localStorage) y enseña la página.
   - La contraseña no está escrita: se compara su huella SHA-256. No
     distingue mayúsculas y minúsculas.
   - ?cerrar en cualquier dirección olvida la contraseña en ese navegador.
   - Para quitar el candado: borrar las tres líneas del <head> de cada
     página (las que empiezan por «Candado provisional») y este archivo.
   ========================================================================= */
(() => {
  'use strict';
  const KEY = 'fondo-pase';
  const HASH = 'b6778c7a9d953c58879d82e471747abd7c58ba9228b193d6f492b7cb52fed537';
  const html = document.documentElement;

  if (/[?&]cerrar\b/.test(location.search)) {
    try { localStorage.removeItem(KEY); } catch (e) {}
    html.classList.add('pw-lock');
  }
  if (!html.classList.contains('pw-lock')) return;

  const sha256 = async (txt) => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  const css = `
.pw { position: fixed; inset: 0; z-index: 2147483000; display: grid; place-items: center; padding: 24px var(--pad-x, 24px);
  background: var(--azul, #1e57b1); color: var(--beige, #faf3eb); transition: opacity 0.6s var(--ease-out, ease), visibility 0s linear 0.6s; }
.pw.is-out { opacity: 0; visibility: hidden; }
.pw__in { display: grid; justify-items: center; gap: clamp(28px, 5svh, 44px); width: min(100%, 400px); text-align: center; }
.pw__mark { display: block; width: min(62vw, 300px); height: auto; color: inherit; }
.pw__mark--txt { font-weight: 700; font-size: clamp(64px, 18vw, 112px); line-height: 0.8; letter-spacing: -0.05em; }
.pw__txt { margin: 0; font-size: max(16px, calc(18 * var(--zu, 1px))); line-height: 1.4; }
.pw__txt span { display: block; opacity: 0.75; }
.pw form { width: 100%; }
.pw .field { border-color: var(--beige, #faf3eb); }
.pw .field input { color: inherit; font-size: max(16px, calc(16 * var(--zu, 1px))); text-align: left; }
.pw .field__send { color: inherit; }
.pw .field__send svg { width: max(22px, calc(24 * var(--zu, 1px))); height: max(22px, calc(24 * var(--zu, 1px))); fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.pw .field__msg { width: 100%; text-align: left; }
.pw .field.is-error { animation: pw-shake 0.42s var(--ease-out, ease); }
.pw__tag { position: absolute; left: 0; right: 0; text-align: center; bottom: max(20px, env(safe-area-inset-bottom)); margin: 0; font-family: var(--font-mono, monospace); font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.6; }
@keyframes pw-shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
@media (prefers-reduced-motion: reduce) { .pw, .pw .field.is-error { transition: none; animation: none; } }
`;

  const build = () => {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const mark = document.getElementById('wordmark')
      ? '<svg class="pw__mark" viewBox="0 0 1376 436" role="img" aria-label="Fondo"><use href="#wordmark"/></svg>'
      : '<p class="pw__mark pw__mark--txt" aria-label="Fondo">fondo</p>';

    const pw = document.createElement('div');
    pw.className = 'pw';
    pw.setAttribute('role', 'dialog');
    pw.setAttribute('aria-modal', 'true');
    pw.setAttribute('aria-labelledby', 'pw-txt');
    pw.innerHTML = `
      <div class="pw__in">
        ${mark}
        <p class="pw__txt" id="pw-txt">Todavía estamos preparando la web.<span>Si tienes la contraseña, adelante.</span></p>
        <form class="field field--dark" novalidate>
          <label class="sr-only" for="pw-input">Contraseña</label>
          <input id="pw-input" name="password" type="password" autocomplete="current-password" placeholder="Contraseña" required>
          <button type="submit" class="field__send" aria-label="Entrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H21M14 5L21 12L14 19"/></svg></button>
          <p class="field__msg" role="status" aria-live="polite"></p>
        </form>
      </div>
      <p class="pw__tag">Good things take depth.</p>`;
    document.body.appendChild(pw);

    const form = pw.querySelector('form'), input = pw.querySelector('input'), msg = pw.querySelector('.field__msg');
    setTimeout(() => input.focus({ preventScroll: true }), 50);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) { input.focus(); return; }
      let ok = false;
      try { ok = (await sha256(val)) === HASH; } catch (err) { ok = false; }
      if (!ok) {
        form.classList.remove('is-error'); void form.offsetWidth; form.classList.add('is-error');
        msg.textContent = 'No es esa. Prueba otra vez.';
        input.select();
        return;
      }
      try { localStorage.setItem(KEY, HASH); } catch (err) {}
      msg.textContent = '';
      input.blur();
      html.classList.remove('pw-lock');
      // Lo que se midió con la página oculta se vuelve a medir
      window.dispatchEvent(new Event('resize'));
      pw.classList.add('is-out');
      setTimeout(() => pw.remove(), 700);
    });
    input.addEventListener('input', () => { form.classList.remove('is-error'); msg.textContent = ''; });
  };

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
