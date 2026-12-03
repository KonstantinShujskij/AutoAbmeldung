// Einwilligungs-Status (Cookie-Banner).
//
// Umami läuft cookielos und ohne Personenprofil – dafür ist nach § 25 TDDDG
// keine Einwilligung nötig, es lädt also immer. Der Banner verwaltet die
// Einwilligung für Marketing (künftig Google Ads): die wird hier gespeichert
// und von einem späteren Ads-Tag vor dem Laden geprüft.

const KEY = 'aa_consent';
// Version hochzählen, wenn sich die Kategorien/der Text ändern → Banner erscheint erneut.
// v2 (2026-12-03): Google (GTM/GA4/Ads) hinzugekommen — frische Einwilligung einholen.
export const CONSENT_VERSION = 2;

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
// Erst gesetzt, wenn die Statistik-Instanz (Umami) steht: dann hier eintragen
// und neu deployen. Leer = es wird nichts geladen (kein toter Request).
const UMAMI_SRC = 'https://stats.autofahrerswelt.de/script.js';
const UMAMI_WEBSITE_ID = '01ab6040-a11f-4e59-b91d-7347b688f525';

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

/** Wendet eine Einwilligung an: Umami immer (cookielos), Google nur bei Zustimmung. */
export function applyConsent(c) {
  // Umami ist cookielos → ohne Einwilligung erlaubt. Lädt bei jedem Seitenaufruf.
  loadUmami();
  // Google (GTM/GA4/Ads) über Consent Mode v2: volle Zustimmung nur bei c.ads.
  syncGoogleConsent(c);
}

// Spiegelt die Banner-Entscheidung für Google:
//  - localStorage 'cookie_consent' = 'all' | 'essential' — liest der GTM-Snippet
//    im <head> beim Seitenaufbau (vor dem ersten Google-Tag);
//  - gtag('consent','update') — aktualisiert Consent Mode zur Laufzeit, sobald
//    der Besucher im Banner klickt (ohne Reload).
function syncGoogleConsent(c) {
  try {
    localStorage.setItem('cookie_consent', c.ads ? 'all' : 'essential');
  } catch {
    /* privater Modus o. Ä. */
  }
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const v = c.ads ? 'granted' : 'denied';
  window.gtag('consent', 'update', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
}

// Beim Laden anwenden, was schon entschieden wurde (Umami startet so sofort).
if (typeof window !== 'undefined') {
  applyConsent(getConsent() ?? { analytics: false, ads: false });
}
