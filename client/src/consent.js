// Einwilligungs-Status (Cookie-Banner).
//
// Grundsatz:
//  - Die anonyme, cookielose Reichweitenmessung (Umami, eigener Server) läuft IMMER –
//    ohne Cookies und ohne Zugriff aufs Endgerät, daher ohne Einwilligung (§ 25 Abs. 2 TDDDG).
//  - Google-Dienste (Tag Manager, Analytics 4, Ads) laden NUR nach Einwilligung.
// Der Banner erhebt zwei Kategorien, die beide ausschließlich Google betreffen:
//  - analytics: Google Analytics, - ads: Google Ads / Werbemessung.

const KEY = 'aa_consent';
// Version hochzählen, wenn sich die Kategorien/der Text ändern → Banner erscheint erneut.
// v2 (2026-12-03): Google (GTM/GA4/Ads) hinzugekommen — frische Einwilligung einholen.
// v3 (2026-12-11): Auch Umami lädt jetzt nur mit Einwilligung; „Nur notwendige“ lädt nichts.
export const CONSENT_VERSION = 3;

/** @returns {{necessary:true, analytics:boolean, ads:boolean, at:string, v:number}|null} */
export function getConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!c || c.v !== CONSENT_VERSION) return null; // nie gefragt oder veraltet
    return c;
  } catch {
    return null;
  }
}

/** Entscheidung speichern. `analytics`/`ads` sind Booleans. */
export function saveConsent({ analytics = false, ads = false }) {
  const c = { necessary: true, analytics, ads, at: new Date().toISOString(), v: CONSENT_VERSION };
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    /* privater Modus o. Ä. – dann gilt die Wahl nur für diesen Besuch */
  }
  window.dispatchEvent(new CustomEvent('aa:consent', { detail: c }));
  applyConsent(c);
  return c;
}

/** Banner erneut zeigen (Link „Cookie-Einstellungen“ im Footer). */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('aa:consent-reset'));
}

// ─── Tags laden ──────────────────────────────────────────────────────────────
// Umami (cookielos) lädt immer beim Seitenaufruf – ohne Einwilligung. Der Google
// Tag Manager lädt erst, wenn der Besucher im Banner Statistik oder Werbung erlaubt.
const UMAMI_SRC = 'https://stats.autofahrerswelt.de/script.js';
const UMAMI_WEBSITE_ID = '01ab6040-a11f-4e59-b91d-7347b688f525';
const GTM_ID = 'GTM-PFPJLFVW';

let umamiLoaded = false;
function loadUmami() {
  if (umamiLoaded || !UMAMI_SRC || !UMAMI_WEBSITE_ID) return;
  umamiLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = UMAMI_SRC;
  s.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
  // Keine automatische Verfolgung über Unterseiten hinweg ohne Bedarf: Standard reicht.
  document.head.appendChild(s);
}

let gtmLoaded = false;
function loadGtm() {
  if (gtmLoaded || !GTM_ID) return;
  gtmLoaded = true;
  // Standard-GTM-Loader – bewusst NICHT im <head>, sondern erst nach Einwilligung.
  // Der Consent-Mode-Default (denied) und die gtag()-Funktion stehen im <head>.
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const f = d.getElementsByTagName(s)[0];
    const j = d.createElement(s);
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i;
    f.parentNode.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', GTM_ID);
}

/** Wendet eine Einwilligung für die Google-Dienste an (Umami läuft davon unabhängig). */
export function applyConsent(c) {
  // Consent-Mode-Status spiegeln (wird in dataLayer gepuffert, bis GTM lädt).
  syncGoogleConsent(c);
  // Google Tag Manager erst laden, wenn der Besucher Statistik oder Werbung erlaubt.
  if (c.analytics || c.ads) loadGtm();
}

// Spiegelt die Banner-Entscheidung für Google:
//  - localStorage 'cookie_consent' = 'all' | 'essential' — liest das Consent-Mode-
//    Snippet im <head> beim nächsten Seitenaufbau (setzt den Default-Status);
//  - gtag('consent','update') — aktualisiert Consent Mode zur Laufzeit, sobald
//    der Besucher im Banner klickt (wird gepuffert, bis GTM geladen ist).
function syncGoogleConsent(c) {
  try {
    localStorage.setItem('cookie_consent', c.ads ? 'all' : 'essential');
  } catch {
    /* privater Modus o. Ä. */
  }
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const ad = c.ads ? 'granted' : 'denied';
  window.gtag('consent', 'update', {
    ad_storage: ad,
    ad_user_data: ad,
    ad_personalization: ad,
    analytics_storage: c.analytics ? 'granted' : 'denied',
  });
}

// Beim Laden: cookielose Reichweitenmessung (Umami) immer starten – ohne Cookies,
// daher ohne Einwilligung. Google-Dienste nur, wenn bereits eingewilligt wurde.
if (typeof window !== 'undefined') {
  loadUmami();
  const stored = getConsent();
  if (stored) applyConsent(stored);
}
