import { useEffect, useState } from 'react';
import { PRIVACY_PATH } from '../../../shared/legal.js';
import { getConsent, saveConsent } from '../consent.js';

// Cookie-/Einwilligungs-Banner. Erscheint beim ersten Besuch und wenn die
// Einwilligungs-Version sich geändert hat. Die cookielose Reichweitenmessung
// (Umami) läuft immer – dafür ist keine Zustimmung nötig. Der Banner betrifft nur
// die Google-Dienste: „Nur notwendige“ lädt kein Google, „Alle akzeptieren“
// erlaubt Google-Statistik und -Werbung.

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('aa:consent-reset', reopen);
    return () => window.removeEventListener('aa:consent-reset', reopen);
  }, []);

  if (!open) return null;

  const decide = (choice) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <div className="cookie__card">
        <div className="cookie__body">
          <h2 id="cookie-title" className="cookie__title">Cookies &amp; Statistik</h2>
          <p className="cookie__text">
            Für eine anonyme, cookielose Reichweitenmessung (Umami, auf unserem eigenen
            Server) setzen wir keine Cookies und brauchen keine Einwilligung. Für Statistik
            &amp; Werbung mit Google-Diensten (Google Analytics, Google Ads) bitten wir um Ihre
            Einwilligung – ohne sie wird davon nichts geladen. Mehr dazu in den{' '}
            <a href={PRIVACY_PATH}>Datenschutzhinweisen</a>.
          </p>
        </div>
        <div className="cookie__actions">
          <button
            type="button"
            className="cookie__btn cookie__btn--ghost"
            onClick={() => decide({ analytics: false, ads: false })}
          >
            Nur notwendige
          </button>
          <button
            type="button"
            className="cookie__btn cookie__btn--primary"
            onClick={() => decide({ analytics: true, ads: true })}
          >
            Alle akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}
