import { ABMELDEN_PATH, KOSTEN_PATH, FAQ_PATH } from '../../../shared/legal.js';
import { Brand, Footer } from '../components/Chrome.jsx';
import { Arrow, Check } from '../components/Decor.jsx';
import { TrustpilotCta } from '../components/TrustpilotCta.jsx';
import { track } from '../analytics.js';

const STEPS = [
  {
    n: '01',
    t: 'Kennzeichen & FIN eingeben',
    d: 'Kennzeichen, Fahrzeug-Identifizierungsnummer (FIN) und die Sicherheitscodes von Fahrzeugschein und Plaketten – alles direkt online, ganz ohne Foto.',
  },
  {
    n: '02',
    t: 'Wir prüfen Ihre Angaben',
    d: 'Wir kontrollieren die Daten auf Plausibilität und ermitteln die zuständige Zulassungsstelle für Sie.',
  },
  {
    n: '03',
    t: 'Zurücklehnen',
    d: 'Wir übernehmen die Außerbetriebsetzung. Den amtlichen Bescheid erhalten Sie als PDF per E-Mail – bezahlt wird erst nach erfolgreicher Abmeldung.',
  },
];

const BENEFITS = [
  'Amtlicher Bescheid per E-Mail',
  'Rund um die Uhr, ohne Termin',
  'Kein Gang zur Zulassungsstelle',
  'Ohne Personalausweis, ohne eID',
];

// Behörde vs. online — die stärkste Überzeugungs-Tabelle vom Marktführer, angepasst.
const COMPARE = [
  { k: 'Termin', amt: 'Oft Tage im Voraus', online: 'Nicht nötig' },
  { k: 'Wartezeit', amt: '30–120 Minuten', online: 'Keine' },
  { k: 'Erreichbarkeit', amt: 'Nur zu Öffnungszeiten', online: 'Rund um die Uhr' },
  { k: 'Zeitaufwand', amt: 'Ein halber Tag', online: 'Wenige Minuten' },
  { k: 'Anfahrt', amt: 'Hin und zurück', online: 'Entfällt' },
  { k: 'Bezahlung', amt: 'Gebühr sofort vor Ort', online: 'Erst nach erfolgreicher Abmeldung' },
];

// Nur Methoden anzeigen, die wir über Mollie wirklich anbieten.
const PAY_METHODS = ['Visa', 'Mastercard', 'PayPal'];

// ECHTE Kundenbewertungen hier eintragen (keine erfundenen – in DE wettbewerbswidrig).
// Beispiel: { name: 'M. Schröder', city: 'Dortmund', rating: 5, text: '…' }
// Leeres Array = Abschnitt wird nicht angezeigt.
const REVIEWS = [];

function Stars({ n }) {
  const full = Math.max(0, Math.min(5, n));
  return (
    <span className="rev__stars" aria-label={`${full} von 5 Sternen`}>
      <span className="rev__stars-full">{'★★★★★'.slice(0, full)}</span>
      <span className="rev__stars-empty">{'★★★★★'.slice(full)}</span>
    </span>
  );
}

// Eine Landingpage-Komponente – für die Startseite `/` und für die eigenständigen
// Kampagnen-Trichter (/abmeldung1 … /abmeldung10). Pro Seite anpassbar:
//   formPath  – wohin „Jetzt starten“ führt (eigenes Formular der Kampagne)
//   brandHref – wohin das Logo führt (so bleibt der Besucher im eigenen Trichter)
//   kicker/title/lede – Texte; ohne Angabe die Standardtexte der Startseite
export default function Landing({
  formPath = ABMELDEN_PATH,
  brandHref = '/',
  kicker = 'Kfz-Abmeldung online',
  title,
  lede,
}) {
  const start = () => track('click_jetzt_starten');
  const heroTitle = title ?? (
    <>
      Melden Sie Ihr Auto in <em>5&nbsp;Minuten</em> ab.
    </>
  );
  const heroLede = lede ?? (
    <>
      Online, ohne Termin und ohne Behördengang – <strong>ohne Personalausweis und ohne eID</strong>. Kennzeichen und
      FIN&nbsp;eingeben, den Rest übernehmen wir.
    </>
  );

  return (
    <div className="app app--landing">
      <header className="lp-top">
        <div className="lp-top__inner">
          <Brand href={brandHref} />
          <a className="lp-btn lp-btn--sm" href={formPath} onClick={start}>
            Abmeldung starten
          </a>
        </div>
      </header>

      <main className="lp">
        {/* ───────── Hero ───────── */}
        <section className="lp-hero">
          <p className="kicker">{kicker}</p>
          <h1 className="lp-hero__title">{heroTitle}</h1>
          <p className="lp-hero__lede">{heroLede}</p>

          <div className="lp-hero__cta">
            <a className="lp-btn" href={formPath} onClick={start}>
              Jetzt starten
              <Arrow className="lp-btn__arrow" />
            </a>
            <span className="lp-hero__price">Festpreis 4,99&nbsp;€ · inkl. aller Gebühren</span>
          </div>

          <ul className="lp-ticks">
            {BENEFITS.map((b) => (
              <li key={b}>
                <Check className="lp-tick" /> {b}
              </li>
            ))}
          </ul>

          <div className="lp-usps">
            <span className="lp-usp">
              <Check className="lp-usp__ic" /> Zahlung erst nach erfolgreicher Abmeldung
            </span>
            <span className="lp-usp">
              <Check className="lp-usp__ic" /> Geld-zurück-Garantie
            </span>
          </div>

          {/* Google-/рекламная критичная плашка: мы частная компания, не ведомство */}
          <p className="lp-disclaimer">
            <strong>AutoAbmeldung ist ein unabhängiger privater Dienstleister und keine Behörde.</strong> Wir
            übernehmen die Außerbetriebsetzung für Sie bei der zuständigen Zulassungsstelle – gegen ein Serviceentgelt
            von 4,99&nbsp;€.
          </p>
        </section>

        {/* ───────── Vertrauensleiste ───────── */}
        <section className="lp-trust" aria-label="Sicherheit und Datenschutz">
          <span className="lp-trust__item">SSL-verschlüsselt</span>
          <span className="lp-trust__sep" aria-hidden="true">·</span>
          <span className="lp-trust__item">Daten in Deutschland</span>
          <span className="lp-trust__sep" aria-hidden="true">·</span>
          <span className="lp-trust__item">DSGVO-konform</span>
          <span className="lp-trust__sep" aria-hidden="true">·</span>
          <span className="lp-trust__item">Sichere Zahlung über Mollie</span>
        </section>

        {/* ───────── Ablauf ───────── */}
        <section className="lp-steps" aria-labelledby="lp-steps-h">
          <h2 id="lp-steps-h" className="lp-steps__title">
            In drei Schritten erledigt
          </h2>
          <div className="lp-steps__grid">
            {STEPS.map((s) => (
              <article className="lp-step" key={s.n}>
                <span className="lp-step__num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ───────── Lifestyle / Vertrauen ───────── */}
        <section className="lp-life">
          <div className="lp-life__media">
            <img
              src="/brand/kunde-stadt.jpg"
              alt="Zufriedener Autohalter unterwegs in der Stadt"
              loading="lazy"
              width="1200"
              height="800"
            />
          </div>
          <div className="lp-life__text">
            <p className="kicker">Entspannt erledigt</p>
            <h2>Weniger Behörde, mehr Alltag.</h2>
            <p>
              Statt Wartenummer und Öffnungszeiten: Angaben online eingeben, zurücklehnen – den Behördengang übernehmen
              wir. Und bezahlt wird erst, wenn Ihr Fahrzeug erfolgreich abgemeldet ist.
            </p>
            <a className="lp-btn" href={formPath} onClick={start}>
              Jetzt starten
              <Arrow className="lp-btn__arrow" />
            </a>
          </div>
        </section>

        {/* ───────── Behörde oder online? ───────── */}
        <section className="lp-compare" aria-labelledby="lp-compare-h">
          <h2 id="lp-compare-h" className="lp-compare__title">
            Zulassungsstelle oder Wohnzimmer?
          </h2>
          <p className="lp-compare__lede">
            Rechtlich derselbe Vorgang – nur ohne Anfahrt, Wartenummer und Öffnungszeiten.
          </p>
          <div className="lp-compare__table">
            <div className="lp-compare__row lp-compare__row--head">
              <span className="lp-compare__k" />
              <span className="lp-compare__amt">Vor Ort im Amt</span>
              <span className="lp-compare__online">Online mit uns</span>
            </div>
            {COMPARE.map((r) => (
              <div className="lp-compare__row" key={r.k}>
                <span className="lp-compare__k">{r.k}</span>
                <span className="lp-compare__amt">{r.amt}</span>
                <span className="lp-compare__online">
                  <Check className="lp-compare__ic" /> {r.online}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ───────── Bewertungen (nur echte) ───────── */}
        {REVIEWS.length > 0 && (
          <section className="lp-reviews" aria-labelledby="lp-reviews-h">
            <h2 id="lp-reviews-h" className="lp-reviews__title">
              Das sagen unsere Kunden
            </h2>
            <div className="lp-reviews__grid">
              {REVIEWS.map((r, i) => (
                <article className="rev" key={i}>
                  <Stars n={r.rating} />
                  <p className="rev__text">„{r.text}“</p>
                  <p className="rev__who">
                    {r.name}
                    {r.city ? `, ${r.city}` : ''}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ───────── Versprechen ───────── */}
        <section className="lp-promise" aria-labelledby="lp-promise-h">
          <h2 id="lp-promise-h" className="lp-promise__title">
            Ohne Risiko für Sie
          </h2>
          <div className="lp-promise__grid">
            <article className="lp-promise__card">
              <h3>Zahlung erst nach Erfolg</h3>
              <p>Sie zahlen erst, wenn die Abmeldung bei der Zulassungsstelle erfolgreich war.</p>
            </article>
            <article className="lp-promise__card">
              <h3>Geld-zurück-Garantie</h3>
              <p>Klappt die Abmeldung nicht, erstatten wir Ihnen den vollen Betrag.</p>
            </article>
            <article className="lp-promise__card">
              <h3>Fester Preis: 4,99&nbsp;€</h3>
              <p>Inklusive aller Gebühren. Keine versteckten Kosten, kein Abo.</p>
            </article>
          </div>

          <div className="lp-pay" aria-label="Zahlungsarten">
            <span className="lp-pay__label">Sicher bezahlen</span>
            <span className="lp-pay__methods">
              {PAY_METHODS.map((m) => (
                <span className="lp-pay__chip" key={m}>
                  {m}
                </span>
              ))}
            </span>
          </div>

          <div className="lp-steps__cta">
            <a className="lp-btn" href={formPath} onClick={start}>
              Jetzt starten
              <Arrow className="lp-btn__arrow" />
            </a>
            <span className="lp-steps__links">
              <a href={KOSTEN_PATH}>Was kostet das?</a>
              <a href={FAQ_PATH}>Häufige Fragen</a>
            </span>
          </div>
        </section>

        {/* ───────── Bewertung abgeben (echte Reviews sammeln) ───────── */}
        <section className="lp-review-cta">
          <TrustpilotCta
            variant="soft"
            note="Schon abgemeldet? Wir freuen uns über Ihre ehrliche Bewertung auf Trustpilot."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
