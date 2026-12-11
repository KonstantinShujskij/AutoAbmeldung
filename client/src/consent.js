// Einwilligungs-Status (Cookie-Banner).
//
// Grundsatz: Ohne Einwilligung wird KEINE Reichweiten- oder Werbemessung geladen –
// weder Umami noch der Google Tag Manager. Der Banner erhebt zwei Kategorien:
//  - analytics: cookielose Reichweitenmessung (Umami) + Google Analytics,
//  - ads: Google Ads / Werbemessung.
// Erst nach Zustimmung werden die jeweils freigegebenen Dienste nachgeladen.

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
// Nichts davon lädt ohne Einwilligung: weder die cookielose Reichweitenmessung
// (Umami) noch der Google Tag Manager. Erst wenn der Besucher im Banner zustimmt,
// werden die freigegebenen Dienste nachgeladen.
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

/** Wendet eine Einwilligung an. Ohne Zustimmung wird nichts geladen. */
export function applyConsent(c) {
  // Consent-Mode-Status spiegeln (wird in dataLayer gepuffert, bis GTM lädt).
  syncGoogleConsent(c);
  // Cookielose Reichweitenmessung (Umami) – nur mit Einwilligung in „analytics“.
  if (c.analytics) loadUmami();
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

// Beim Laden nur eine BEREITS getroffene Entscheidung anwenden. Ohne gespeicherte
// Einwilligung lädt nichts – der Banner fragt zuerst.
if (typeof window !== 'undefined') {
  const stored = getConsent();
  if (stored) applyConsent(stored);
}
