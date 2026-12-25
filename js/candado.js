/* =========================================================================
   Candado provisional: una contraseña para entrar a la web mientras la
   preparamos. Es solo para que no curiosee cualquiera; no es seguridad de
   verdad (el contenido sigue en el código de la página).

   - Cada página lleva en el <head> tres líneas que comprueban si este
     navegador ya entró. Si no, ocultan la página (clase pw-lock en <html>).
   - Este archivo pinta la pantalla de la contraseña (minimal: el wordmark
     pequeño y el campo) y, si es la buena, la recuerda en este navegador
     (localStorage) y enseña la página.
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
.pw__in { display: grid; justify-items: center; gap: 36px; width: min(100%, 240px); text-align: center; }
.pw__mark { display: block; width: 92px; height: auto; color: inherit; }
.pw__mark--txt { margin: 0; font-weight: 700; font-size: 32px; line-height: 0.8; letter-spacing: -0.05em; }
.pw form { width: 100%; }
.pw .field { border-color: rgb(250 243 235 / 0.45); transition: border-color 0.2s linear; }
.pw .field:focus-within { border-color: var(--beige, #faf3eb); box-shadow: none; }
.pw .field input { height: 40px; color: inherit; font-size: 16px; text-align: left; }
.pw .field input::placeholder { opacity: 0.55; }
.pw .field__send { width: 40px; height: 40px; margin-right: -10px; color: inherit; }
.pw .field__send svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.pw .field__msg { width: 100%; top: calc(100% + 10px); font-size: 12px; text-align: center; opacity: 0.8; }
.pw .field.is-error { animation: pw-shake 0.42s var(--ease-out, ease); }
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
        <p class="sr-only" id="pw-txt">Todavía estamos preparando la web. Si tienes la contraseña, adelante.</p>
        <form class="field field--dark" novalidate>
          <label class="sr-only" for="pw-input">Contraseña</label>
          <input id="pw-input" name="password" type="password" autocomplete="current-password" placeholder="Contraseña" required>
          <button type="submit" class="field__send" aria-label="Entrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H21M14 5L21 12L14 19"/></svg></button>
          <p class="field__msg" role="status" aria-live="polite"></p>
        </form>
      </div>`;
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
