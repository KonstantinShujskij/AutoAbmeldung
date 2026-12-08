import { ABMELDEN_PATH, KOSTEN_PATH, FAQ_PATH } from '../../../shared/legal.js';
import { Brand, Footer } from '../components/Chrome.jsx';
import { Arrow, Check } from '../components/Decor.jsx';
import { track } from '../analytics.js';

const STEPS = [
  {
    n: '01',
    t: 'Fahrzeugschein fotografieren',
    d: 'Laden Sie ein Foto der Zulassungsbescheinigung hoch – FIN und Kennzeichen lesen wir automatisch aus.',
  },
  {
    n: '02',
    t: 'Angaben bestätigen',
    d: 'Prüfen Sie Halter, FIN und Kennzeichen und tragen Sie die Sicherheitscodes der Dokumente ein.',
  },
  {
    n: '03',
    t: 'Zurücklehnen',
    d: 'Wir übernehmen die Außerbetriebsetzung bei der zuständigen Zulassungsstelle. Den Bescheid erhalten Sie als PDF.',
  },
];

export default function Landing() {
  const start = () => track('click_jetzt_starten');

  return (
    <div className="app app--landing">
      <header className="lp-top">
        <div className="lp-top__inner">
          <Brand />
          <a className="lp-btn lp-btn--sm" href={ABMELDEN_PATH} onClick={start}>
            Abmeldung starten
          </a>
        </div>
      </header>

      <main className="lp">
        {/* ───────── Hero ───────── */}
        <section className="lp-hero">
          <p className="kicker">Kfz-Abmeldung online</p>
          <h1 className="lp-hero__title">
            Melden Sie Ihr Auto in <em>5&nbsp;Minuten</em> ab.
          </h1>
          <p className="lp-hero__lede">
            Online, ohne Termin und ohne Behördengang. Foto vom Fahrzeugschein hochladen, FIN&nbsp;bestätigen – den
            Rest übernehmen wir.
          </p>

          <div className="lp-hero__cta">
            <a className="lp-btn" href={ABMELDEN_PATH} onClick={start}>
              Jetzt starten
              <Arrow className="lp-btn__arrow" />
            </a>
            <div className="lp-price">
              <span className="lp-price__num">29,99&nbsp;€</span>
              <span className="lp-price__label">
                Festpreis
                <br />
                inkl. amtlicher Gebühr
              </span>
            </div>
          </div>

          <ul className="lp-ticks">
            <li>
              <Check className="lp-tick" /> Keine Wartezeit, kein Amt
            </li>
            <li>
              <Check className="lp-tick" /> Sicher bezahlen über Mollie
            </li>
            <li>
              <Check className="lp-tick" /> Amtlicher Bescheid als PDF
            </li>
          </ul>

          {/* Google-/рекламная критичная плашка: мы частная компания, не ведомство */}
          <p className="lp-disclaimer">
            <strong>AutoAbmeldung ist ein unabhängiger privater Dienstleister und keine Behörde.</strong> Wir
            übernehmen die Außerbetriebsetzung für Sie bei der zuständigen Zulassungsstelle – gegen das oben genannte
            Serviceentgelt.
          </p>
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
          <div className="lp-steps__cta">
            <a className="lp-btn" href={ABMELDEN_PATH} onClick={start}>
              Jetzt starten
              <Arrow className="lp-btn__arrow" />
            </a>
            <span className="lp-steps__links">
              <a href={KOSTEN_PATH}>Was kostet das?</a>
              <a href={FAQ_PATH}>Häufige Fragen</a>
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
