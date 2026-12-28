import { TRUSTPILOT_REVIEW_URL } from '../../../shared/legal.js';
import { track } from '../analytics.js';

// Grüner Trustpilot-Stern (eigenes SVG, kein externes Skript).
function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="#00b67a"
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      />
    </svg>
  );
}

/**
 * Button „Auf Trustpilot bewerten“ — führt zum echten Bewertungs-Formular bei Trustpilot.
 * Nur ein Link (öffnet neuen Tab); kein Widget-Skript, kein Cookie, kein Tracker auf unserer Seite.
 *   variant – 'default' | 'soft' (dezenter, für Landing)
 *   label   – Buttontext
 *   note    – kleiner Hinweistext unter dem Button
 */
export function TrustpilotCta({ variant = 'default', label = 'Auf Trustpilot bewerten', note }) {
  return (
    <div className={`tp-cta tp-cta--${variant}`}>
      <a
        className="tp-cta__btn"
        href={TRUSTPILOT_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('click_trustpilot_bewerten')}
      >
        <Star className="tp-cta__star" />
        {label}
      </a>
      {note && <p className="tp-cta__note">{note}</p>}
    </div>
  );
}
