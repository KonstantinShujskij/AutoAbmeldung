import { useEffect, useRef } from 'react';
import { ABMELDEN_PATH } from '../../../shared/legal.js';
import { Brand, Footer } from '../components/Chrome.jsx';
import { Rosette } from '../components/Decor.jsx';
import { TrustpilotCta } from '../components/TrustpilotCta.jsx';

// Rückkehr-Seite nach dem Mollie-Checkout. Mollie leitet hierher bei JEDEM Ausgang
// (bezahlt, abgebrochen, fehlgeschlagen) — die Wahrheit kommt per Webhook. Darum neutral.

export default function Danke() {
  // purchase_success (GTM) nur bei tatsächlich bezahlter Bestellung feuern.
  // Der Status wird serverseitig geprüft (Webhook kann dem Redirect hinterherhinken,
  // daher ein paar Versuche). transaction_id erlaubt dem Tag das Entdoppeln.
  const fired = useRef(false);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) return;
    let cancelled = false;
    let tries = 0;
    let timer;

    const poll = async () => {
      tries += 1;
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(id)}/payment`);
        const data = await res.json();
        if (cancelled) return;
        if (data.status === 'paid') {
          if (!fired.current) {
            fired.current = true;
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'purchase_success',
              transaction_id: id,
              value: data.amount != null ? Number(data.amount) : undefined,
              currency: data.currency || 'EUR',
            });
          }
          return;
        }
        // Endgültig nicht bezahlt → nicht weiter pollen.
        if (['failed', 'canceled', 'expired', 'unknown', 'none'].includes(data.status)) return;
      } catch {
        /* Netzwerkfehler → noch ein Versuch */
      }
      if (!cancelled && tries < 6) timer = setTimeout(poll, 2500); // ~15 s für offene/ausstehende Zahlungen
    };
    poll();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="app app--legal">
      <header className="mbar">
        <div className="mbar__inner">
          <Brand />
          <a className="backlink" href={ABMELDEN_PATH}>← Zum Formular</a>
        </div>
      </header>

      <main className="thanks">
        <section className="thanks__card">
          <Rosette className="thanks__rosette" />
          <p className="kicker">Zahlung</p>
          <h1 className="thanks__title">
            Vielen <em>Dank.</em>
          </h1>
          <p className="thanks__lede">
            Wir bestätigen Ihre Zahlung. Sobald sie eingegangen ist, bereiten wir die Abmeldung bei der
            Zulassungsbehörde vor und senden Ihnen den amtlichen Bescheid per E-Mail.
          </p>
          <p className="thanks__note">
            Hat die Zahlung nicht geklappt? In Ihrer Bestätigungs-E-Mail finden Sie den Zahlungslink, um es erneut
            zu versuchen.
          </p>
          <div className="thanks__review">
            <TrustpilotCta note="Zufrieden mit uns? Wir freuen uns über Ihre ehrliche Bewertung auf Trustpilot." />
          </div>
          <a className="btn-ghost" href="/">Zur Startseite</a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
