// Entry point for custom theme assets
// importing the CSS file ensures VitePress bundles it
import './index.css'

// Extend the default VitePress theme rather than replace it with an empty
// object. Exporting an empty object resulted in missing layout components,
// causing the "Invalid vnode type" warnings during rendering.
import DefaultTheme from 'vitepress/theme'

// simple client-side password protection; once the correct password is
// entered during a session, subsequent navigation is allowed without
// repeating the prompt. You can change PASSWORD to whatever you like or
// later pull it from site config.  (using a stronger example below)
const PASSWORD = 'P@ssw0rd123!'

// 🛡️ the string above is a stronger example; whatever you set it to should
// be sufficiently complex to discourage casual guessing.

export default {
  ...DefaultTheme,
  enhanceApp({ router, app }) {
    // preserve existing theme behavior
    if (DefaultTheme.enhanceApp) {
      DefaultTheme.enhanceApp({ router, app })
    }

    // only run client‑side
    if (typeof window !== 'undefined') {
      // show a simple modal overlay if not yet authenticated
      if (sessionStorage.getItem('authenticated') !== 'true') {
        document.body.classList.add('locked')
        showPasswordModal()
      }

      // override brand colours at runtime in case the default CSS later
      // redefines them (built CSS resets --vp-c-brand to green). doing this
      // via JS guarantees the values stick after all stylesheets have loaded.
      const root = document.documentElement;
      // mid-blue between original and sky-blue
      root.style.setProperty('--vp-c-brand', '#3399ee');
      root.style.setProperty('--vp-c-brand-light', '#6ab6f4');
      root.style.setProperty('--vp-c-brand-lighter', '#a4d4fa');
      root.style.setProperty('--vp-c-brand-dark', '#2680cc');
      root.style.setProperty('--vp-c-brand-darker', '#1e5aa0');
    }
  }
}

// helper to insert an HTML/CSS modal at runtime
function showPasswordModal() {
  const overlay = document.createElement('div')
  overlay.id = 'password-overlay'
  overlay.innerHTML = `
    <div class="modal">
      <div>Please enter the password to continue</div>
      <input type="password" id="pw-input" autocomplete="off" />
      <button id="pw-submit">Submit</button>
      <div id="pw-error">Incorrect password</div>
    </div>`
  document.body.appendChild(overlay)
  const input = overlay.querySelector('#pw-input')
  const btn = overlay.querySelector('#pw-submit')
  const err = overlay.querySelector('#pw-error')
  btn.addEventListener('click', () => {
    if (input.value === PASSWORD) {
      sessionStorage.setItem('authenticated', 'true')
      document.body.removeChild(overlay)
      document.body.classList.remove('locked')
    } else {
      err.style.display = 'block'
    }
  })
}
