import { CODE_RULES } from '../../../shared/validation.js';
import { Stamp, Check } from './Decor.jsx';
import { PlateView } from './Plate.jsx';
import { TrustpilotCta } from './TrustpilotCta.jsx';
import { track } from '../analytics.js';

const dateFmt = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

export function Confirmation({ result, onReset }) {
  const v = result.values;
  const codesTotal = Object.keys(CODE_RULES).length;
  const codesGiven = Object.keys(CODE_RULES).filter((k) => v[k]).length;
  const amount = result.amount ? result.amount.replace('.', ',') : null;
  const amountLabel = amount ? `${amount} €` : null;

  return (
    <section className="receipt" aria-labelledby="receipt-title">
      <Stamp className="receipt__stamp" date={dateFmt.format(new Date(result.createdAt))} />

      <p className="kicker">Eingangsbestätigung</p>
      <h2 id="receipt-title" className="receipt__title">
        Danke. Ihre Angaben sind <em>eingegangen.</em>
      </h2>
      <p className="receipt__lede">
        Vorgangsnummer <code className="receipt__id">{result.id}</code>
        <br />
        Eine Kopie geht an <strong>{v.email}</strong>.
      </p>

      {/* Zusicherung: nichts weiter zu tun, Zahlung später möglich */}
      <div className="receipt__assure">
        <Check className="receipt__assure-ic" />
        <p>
          <strong>Sie müssen jetzt nichts weiter tun.</strong> Ihr Auftrag liegt bei uns – wir kümmern uns um die
          Abmeldung bei der Zulassungsstelle. Bezahlen können Sie bequem jetzt oder später über den Link in Ihrer
          E-Mail.
        </p>
      </div>

      {/* So geht es weiter */}
      <div className="receipt__next">
        <h3>So geht es weiter</h3>
        <ol>
          <li>Ihr Antrag ist eingegangen – wir prüfen Ihre Angaben und ermitteln die zuständige Zulassungsstelle.</li>
          <li>Wir setzen Ihr Fahrzeug außer Betrieb und erledigen den Behördengang für Sie.</li>
          <li>Den amtlichen Bescheid erhalten Sie als PDF per E-Mail.</li>
          <li>
            Die Zahlung{amountLabel ? ` (${amountLabel})` : ''} erledigen Sie bequem per Link – jetzt unten oder später
            aus Ihrer E-Mail.
          </li>
        </ol>
      </div>

      {/* Angaben */}
      <dl className="receipt__list">
        <div>
          <dt>Halter</dt>
          <dd>
            {v.firstName} {v.lastName}
          </dd>
        </div>
        <div>
          <dt>Anschrift</dt>
          <dd>
            {v.street}, {v.zip} {v.city}
          </dd>
        </div>
        <div>
          <dt>FIN</dt>
          <dd className="mono">{v.vin}</dd>
        </div>
        <div>
          <dt>Kennzeichen</dt>
          <dd>
            <PlateView district={v.plateDistrict} letters={v.plateLetters} number={v.plateNumber} size="sm" />
          </dd>
        </div>
        <div>
          <dt>Sicherheitscodes</dt>
          <dd>
            {codesGiven} von {codesTotal} erfasst
          </dd>
        </div>
      </dl>

      {/* Kostenübersicht */}
      {amountLabel && (
        <div className="receipt__cost">
          <h3>Kostenübersicht</h3>
          <dl className="cost">
            <div>
              <dt>Serviceentgelt (inkl. Behördengebühr &amp; Bearbeitung)</dt>
              <dd>{amountLabel}</dd>
            </div>
            <div>
              <dt>Amtlicher Bescheid per E-Mail</dt>
              <dd>inklusive</dd>
            </div>
            <div>
              <dt>Weitere Kosten</dt>
              <dd>keine</dd>
            </div>
            <div className="cost__total">
              <dt>Gesamt</dt>
              <dd>{amountLabel}</dd>
            </div>
          </dl>
          <p className="cost__note">Inkl. MwSt. Keine versteckten Kosten, kein Abo.</p>
        </div>
      )}

      {/* Zahlung – bewusst unten, nachdem alles erklärt ist */}
      {result.checkoutUrl && (
        <div className="receipt__pay">
          <a className="btn-pay" href={result.checkoutUrl} onClick={() => track('click_jetzt_bezahlen')}>
            Jetzt bezahlen{amountLabel ? ` · ${amountLabel}` : ''}
          </a>
          <p className="receipt__pay-note">
            Sichere Zahlung über Mollie. Lieber später? Den Zahlungslink finden Sie auch in Ihrer E-Mail.
          </p>
        </div>
      )}

      {/* Bewertung abgeben — echte Reviews bei Trustpilot sammeln */}
      <div className="receipt__review">
        <TrustpilotCta note="Zufrieden? Nach erfolgreicher Abmeldung freuen wir uns sehr über Ihre ehrliche Bewertung auf Trustpilot." />
      </div>

      <button
        type="button"
        className="btn-ghost"
        onClick={() => {
          track('click_weiteres_fahrzeug_abmelden');
          onReset();
        }}
      >
        Weiteres Fahrzeug abmelden
      </button>
    </section>
  );
}
