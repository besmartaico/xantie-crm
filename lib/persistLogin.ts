// @ts-nocheck
// Keeps the sign-in alive across launches of the Android app.
//
// The site stores the signed-in user in sessionStorage, which Android clears
// whenever the app process ends, so the app asked for a login on every launch.
// Inside the app (user agent carries XantieCRM-App, set in mobile/capacitor.config.json)
// we also keep a copy in localStorage and restore it before React runs
// (see the inline script in app/layout.tsx). Desktop browsers are unchanged.

export const APP_UA = 'XantieCRM-App'
const KEYS = ['xantie_auth', 'xantie_user']

export function isNativeApp() {
  return typeof navigator !== 'undefined' && navigator.userAgent.includes(APP_UA)
}

// Call after sessionStorage has been set on sign-in.
export function rememberLogin() {
  if (!isNativeApp()) return
  try { KEYS.forEach(k => { const v = sessionStorage.getItem(k); if (v) localStorage.setItem('persist_' + k, v) }) } catch {}
}

// Call on sign-out so the next launch asks for a login again.
export function forgetLogin() {
  try { KEYS.forEach(k => localStorage.removeItem('persist_' + k)) } catch {}
}

// Inline, runs in <head> before hydration so every page sees the restored user.
export const RESTORE_LOGIN_SCRIPT = `(function(){try{if(navigator.userAgent.indexOf('${APP_UA}')<0)return;if(sessionStorage.getItem('xantie_user'))return;var u=localStorage.getItem('persist_xantie_user'),a=localStorage.getItem('persist_xantie_auth');if(u&&a){sessionStorage.setItem('xantie_user',u);sessionStorage.setItem('xantie_auth',a);}}catch(e){}})();`
