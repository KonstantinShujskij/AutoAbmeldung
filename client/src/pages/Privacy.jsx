import { IMPRESSUM_PATH, PRIVACY_STAND, PRIVACY_VERSION } from '../../../shared/legal.js';
import { LegalLayout, makeSection } from '../components/LegalLayout.jsx';

/*
 * Datenschutzhinweise nach Art. 13 DSGVO.
 * Данные владельца и подрядчиков заполнены. Перед индексацией дать текст на проверку юристу.
 * При изменении текста — поднять PRIVACY_VERSION (сервер хранит, какую версию подтвердил клиент).
 */

const TOC = [
  ['verantwortlicher', 'Verantwortlicher'],
  ['daten', 'Welche Daten'],
  ['zwecke', 'Zwecke und Rechtsgrundlagen'],
  ['empfaenger', 'Empfänger'],
  ['drittland', 'Drittländer'],
  ['speicherdauer', 'Speicherdauer'],
  ['cookies', 'Cookies und Tracking'],
  ['pflicht', 'Pflicht zur Angabe'],
  ['rechte', 'Ihre Rechte'],
  ['sicherheit', 'Sicherheit'],
  ['aenderungen', 'Änderungen'],
];

const Section = makeSection(TOC);

export default function Privacy() {
  return (
    <LegalLayout
      kicker="Datenschutz"
      title="Ihre Daten,"
      emphasis="klar geregelt."
      toc={TOC}
      meta={`Stand: ${PRIVACY_STAND}`}
      docTitle="Datenschutzhinweise"
      docSub="Informationen nach Art. 13 DSGVO zur Online-Abmeldung über AutoAbmeldung"
      draft={false}
      lede="Wir verarbeiten nur die Angaben, die für die Abmeldung Ihres Fahrzeugs nötig sind – und nur so lange, wie es dafür oder gesetzlich erforderlich ist. Hier steht, welche Daten das sind, wofür wir sie nutzen, an wen sie gehen und welche Rechte Sie haben."
    >
      <Section id="verantwortlicher">
        <p>Verantwortlich für die Datenverarbeitung im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>
        <address className="doc__address">
          Denys Ishkov
          <br />
          X9 – Präzise Lösungen für komplexe Systeme
          <br />
          Bismarckstraße 45
          <br />
          52066 Aachen
          <br />
          E-Mail: denys.ishkov@gmail.com
          <br />
          Telefon: +49 (0) 160 3729656
        </address>
        <p>
          Weitere Angaben zum Anbieter finden Sie im <a href={IMPRESSUM_PATH}>Impressum</a>.
        </p>
      </Section>

      <Section id="daten">
        <ul className="doc__list">
          <li>
            <strong>Kontaktdaten:</strong> Ihre E-Mail-Adresse.
          </li>
          <li>
            <strong>Halterdaten:</strong> Name, Vorname(n) und Anschrift, wie sie in der Zulassungsbescheinigung
            Teil II stehen.
          </li>
          <li>
            <strong>Fahrzeugdaten:</strong> Fahrzeug-Identifizierungsnummer (FIN) und amtliches Kennzeichen.
          </li>
          <li>
            <strong>Sicherheitscodes:</strong> der Code der Zulassungsbescheinigung Teil I und die Codes der
            Stempelplaketten auf beiden Kennzeichen; bei Verschrottung zusätzlich der Code der Zulassungsbescheinigung
            Teil II.
          </li>
          <li>
            <strong>Verbleib des Fahrzeugs:</strong> ob das Fahrzeug nur abgemeldet oder verschrottet wurde, bei
            Verschrottung Datum und Staat der Verwertung sowie die Betriebsnummer des
            Demontagebetriebs.
          </li>
          <li>
            <strong>Foto der Zulassungsbescheinigung Teil II</strong> – nur wenn Sie die Fotofunktion nutzen. Daraus
            lesen wir FIN, Halterdaten und Kennzeichen aus. Auf dem Foto können weitere Angaben sichtbar sein, etwa
            frühere Halter oder technische Fahrzeugdaten; diese verwenden wir nicht.
          </li>
          <li>
            <strong>Vorgangsdaten:</strong> Vorgangsnummer, Zeitpunkt und Status des Antrags, der Bescheid der
            Zulassungsbehörde, die Rechnung sowie Ihre Bestätigung, dass Sie diese Hinweise erhalten haben (mit
            Zeitpunkt und Fassung).
          </li>
          <li>
            <strong>Zahlungsdaten:</strong> Zahlungsstatus und Transaktionsreferenz. Karten- oder Kontodaten
            verarbeitet ausschließlich der Zahlungsdienstleister.
          </li>
          <li>
            <strong>Zugriffsdaten:</strong> Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technisch
            notwendige Daten – IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browser und
            Betriebssystem.
          </li>
          <li>
            <strong>Nutzungsdaten bei Einwilligung:</strong> Nur wenn Sie den Google-Diensten im Cookie-Banner
            zustimmen – Informationen zu Ihrer Nutzung der Website (aufgerufene Seiten, Klicks, ungefährer Standort aus
            der IP-Adresse, Geräte- und Browserdaten) sowie von Google gesetzte Cookie- und Werbe-Kennungen.
          </li>
        </ul>
      </Section>

      <Section id="zwecke">
        <dl className="basis">
          <div>
            <dt>
              Durchführung der Abmeldung: Prüfung Ihrer Angaben, Ermittlung der zuständigen Zulassungsbehörde,
              Antrag im i-Kfz-Portal der Behörde, Zahlung der Gebühr, Zustellung des Bescheids und Kommunikation mit
              Ihnen
            </dt>
            <dd>Art. 6 Abs. 1 lit. b DSGVO – Vertrag und vorvertragliche Maßnahmen</dd>
          </div>
          <div>
            <dt>
              Auslesen des Fotos der Zulassungsbescheinigung Teil II, damit Sie die Angaben nicht abtippen müssen
              (freiwillig – alle Felder lassen sich auch von Hand ausfüllen)
            </dt>
            <dd>Art. 6 Abs. 1 lit. b DSGVO – vorvertragliche Maßnahme auf Ihre Anfrage</dd>
          </div>
          <div>
            <dt>Rechnungsstellung und Aufbewahrung von Buchungsbelegen</dt>
            <dd>Art. 6 Abs. 1 lit. c DSGVO i. V. m. § 147 AO, § 257 HGB</dd>
          </div>
          <div>
            <dt>
              Anonyme, cookielose Reichweitenmessung (Umami, auf unserem eigenen Server) – ohne Cookies und ohne
              Zugriff auf Ihr Endgerät, daher ohne Einwilligung
            </dt>
            <dd>
              Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an statistischer Reichweitenmessung; § 25 Abs. 2
              Nr. 2 TDDDG (kein Zugriff aufs Endgerät). Sie können jederzeit widersprechen.
            </dd>
          </div>
          <div>
            <dt>
              Reichweiten- und Werbemessung mit Google-Diensten (Google Analytics, Google Ads) – nur bei Ihrer
              Einwilligung im Cookie-Banner
            </dt>
            <dd>Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG – Einwilligung, jederzeit widerruflich</dd>
          </div>
          <div>
            <dt>Nachweis, dass Sie diese Hinweise erhalten haben</dt>
            <dd>Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an der Nachweisbarkeit</dd>
          </div>
          <div>
            <dt>Sicherer und stabiler Betrieb der Website (Zugriffsdaten)</dt>
            <dd>Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an Fehleranalyse und Abwehr von Angriffen</dd>
          </div>
        </dl>
        <p className="doc__notice">
          <strong>Keine Einwilligung nötig.</strong> Die Verarbeitung ist erforderlich, um Ihren Auftrag
          auszuführen. Mit dem Häkchen im Formular bestätigen Sie nur, dass Sie diese Hinweise erhalten haben.
        </p>
      </Section>

      <Section id="empfaenger">
        <ul className="doc__list">
          <li>
            <strong>Zuständige Zulassungsbehörde:</strong> Über ihr i-Kfz-Portal übermitteln wir in Ihrem Auftrag
            Kennzeichen, FIN, Sicherheitscodes und die weiteren Angaben, die das Portal für die Außerbetriebsetzung
            verlangt.
          </li>
          <li>
            <strong>Zahlungsdienstleister Mollie:</strong> Für die Zahlung unseres Servicepreises nutzen wir Mollie
            B.V., Keizersgracht 126, 1015 CW Amsterdam, Niederlande. Wenn Sie „Jetzt bezahlen“ wählen, werden Sie auf
            die Bezahlseite von Mollie geleitet; Ihre Zahlungs-, Karten- und Kontodaten geben Sie dort direkt bei
            Mollie ein, sie werden allein von Mollie verarbeitet. Wir erhalten nur den Zahlungsstatus und eine
            Transaktionsreferenz. Die Gebühr der Behörde zahlen wir über deren Bezahlverfahren. Rechtsgrundlage ist
            Art. 6 Abs. 1 lit. b DSGVO.
          </li>
          <li>
            <strong>Technische Dienstleister</strong> als Auftragsverarbeiter nach Art. 28 DSGVO, an unsere Weisungen
            gebunden: Hosting Contabo GmbH, München, Deutschland; E-Mail-Versand Brevo (Sendinblue SAS, Paris,
            Frankreich). Die anonyme Reichweitenmessung (Umami) läuft auf unserem eigenen Server; dabei werden keine
            Daten an Dritte weitergegeben.
          </li>
          <li>
            <strong>OpenAI</strong> (OpenAI Ireland Ltd., Dublin, Irland; Verarbeitung auch durch OpenAI, L.L.C., USA)
            als Auftragsverarbeiter – nur wenn Sie die Fotofunktion nutzen: Das Foto wird zum Auslesen der Felder an
            die OpenAI-API übermittelt. OpenAI verwendet über die API übermittelte Daten nicht zum Training seiner
            Modelle und speichert sie höchstens 30 Tage zur Missbrauchserkennung.
          </li>
          <li>
            <strong>Telegram</strong> (Telegram FZ-LLC, Dubai, VAE) – für die interne Benachrichtigung unseres
            Bearbeitungsteams: Ihre Auftragsdaten und ggf. das Foto der Zulassungsbescheinigung werden an eine
            geschlossene Gruppe unseres Teams übermittelt. Telegram hat seinen Sitz in einem Drittland ohne
            Angemessenheitsbeschluss (VAE); die Übermittlung erfolgt, weil sie für die Durchführung Ihres Auftrags
            erforderlich ist (Art. 49 Abs. 1 lit. b DSGVO).
          </li>
          <li>
            <strong>Google</strong> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland;
            Verarbeitung auch durch Google LLC, USA) – nur mit Ihrer Einwilligung: Über den Google Tag Manager binden
            wir Google Analytics 4 und Google Ads für Reichweiten-, Statistik- und Werbemessung ein. Ohne Einwilligung
            werden keine Cookies gesetzt; es werden nur cookielose, aggregierte Signale übertragen (Consent Mode).
            Erst mit Ihrer Einwilligung setzen diese Dienste Cookies und übermitteln Nutzungsdaten an Google.
            Einzelheiten unter „Cookies und Tracking“.
          </li>
          <li>
            <strong>Behörden</strong>, soweit wir gesetzlich dazu verpflichtet sind, etwa Finanzbehörden.
          </li>
        </ul>
        <p>
          Wir verkaufen Ihre Daten nicht. Zu Werbezwecken geben wir Daten nur weiter, wenn Sie in die Google-Dienste
          eingewilligt haben.
        </p>
      </Section>

      <Section id="drittland">
        <p>
          Hosting (Deutschland) und E-Mail-Versand (Frankreich) verarbeiten Ihre Daten in der Europäischen Union.
        </p>
        <p>
          <strong>Ausnahme Fotofunktion:</strong> Wenn Sie ein Foto der Zulassungsbescheinigung hochladen, kann es
          bei OpenAI auch in den USA verarbeitet werden. Grundlage ist der Angemessenheitsbeschluss der
          EU-Kommission zum EU-US Data Privacy Framework (Art. 45 DSGVO), unter dem OpenAI zertifiziert ist, sowie
          ergänzend die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Wenn Sie das nicht möchten,
          füllen Sie das Formular einfach von Hand aus.
        </p>
        <p>
          <strong>Ausnahme interne Benachrichtigung:</strong> Die Übermittlung an unser Team über Telegram (VAE)
          stützt sich auf Art. 49 Abs. 1 lit. b DSGVO (Erforderlichkeit für die Durchführung Ihres Auftrags).
        </p>
        <p>
          <strong>Ausnahme Google (nur bei Einwilligung):</strong> Wenn Sie in die Google-Dienste einwilligen, können
          Ihre Daten auch durch Google LLC in den USA verarbeitet werden. Grundlage ist der Angemessenheitsbeschluss
          der EU-Kommission zum EU-US Data Privacy Framework (Art. 45 DSGVO), unter dem Google zertifiziert ist,
          ergänzend die EU-Standardvertragsklauseln (Art. 46 DSGVO) sowie Ihre Einwilligung (Art. 49 Abs. 1 lit. a
          DSGVO). Die Zahlung über Mollie wird innerhalb der EU (Niederlande) verarbeitet.
        </p>
      </Section>

      <Section id="speicherdauer">
        <ul className="doc__list">
          <li>
            <strong>Sicherheitscodes</strong> löschen wir, sobald die Abmeldung abgeschlossen ist oder endgültig
            nicht durchgeführt werden kann, spätestens nach 30 Tagen. Nach der Abmeldung sind die Codes
            ohnehin verbraucht.
          </li>
          <li>
            <strong>Fotos der Zulassungsbescheinigung</strong> legen wir nicht in unserer Datenbank ab: Sie bleiben
            höchstens zwei Stunden im Arbeitsspeicher, bis Sie den Auftrag absenden, und werden dann an unser
            Bearbeitungsteam übermittelt (siehe Empfänger). Bei OpenAI höchstens 30 Tage.
          </li>
          <li>
            <strong>Halter-, Fahrzeug- und Vorgangsdaten</strong> speichern wir bis zum Abschluss des Vorgangs und
            danach bis zum Ablauf der Verjährung möglicher Ansprüche aus dem Auftrag (regelmäßig drei Jahre,
            § 195 BGB).
          </li>
          <li>
            <strong>Rechnungen und andere Buchungsbelege</strong> bewahren wir nach den gesetzlichen Fristen auf
            (§ 147 AO, § 257 HGB) – derzeit acht Jahre.
          </li>
          <li>
            <strong>Zugriffsdaten</strong> werden nach 7 Tagen gelöscht, sofern sie nicht zur Aufklärung
            eines Sicherheitsvorfalls benötigt werden.
          </li>
          <li>
            <strong>Google-Cookies und -Nutzungsdaten</strong> (nur bei Einwilligung) speichert Google nach eigenen
            Fristen; die Cookies haben je nach Zweck Laufzeiten von der Sitzung bis zu 24 Monaten. Sie können die
            Einwilligung jederzeit über „Cookie-Einstellungen“ widerrufen und die Cookies in Ihrem Browser löschen.
          </li>
        </ul>
      </Section>

      <Section id="cookies">
        <p>
          <strong>Technisch notwendige Speicherung.</strong> Zwei Dinge speichern wir lokal in Ihrem Browser (Local
          Storage), nicht auf unseren Servern: Ihre Formular-Eingaben, damit sie beim versehentlichen Schließen nicht
          verloren gehen (die Sicherheitscodes speichern wir dabei nicht), und Ihre Cookie-Entscheidung. Das ist für
          den von Ihnen gewünschten Dienst erforderlich und bedarf keiner Einwilligung (§ 25 Abs. 2 TDDDG).
        </p>
        <p>
          <strong>Reichweitenmessung (cookielos, ohne Einwilligung).</strong> Wir messen anonym und cookielos, wie
          unsere Seiten genutzt werden – mit der selbst gehosteten Software Umami auf unserem eigenen Server. Dabei
          werden keine Cookies gesetzt, keine Informationen auf Ihrem Endgerät gespeichert oder ausgelesen, keine
          geräteübergreifenden Profile gebildet und keine Daten an Dritte weitergegeben; IP-Adressen dienen nur der
          Ableitung anonymer Kennzahlen und werden nicht gespeichert. Weil dabei nicht auf Ihr Endgerät zugegriffen
          wird, ist hierfür keine Einwilligung erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG); Rechtsgrundlage der
          Verarbeitung ist unser berechtigtes Interesse an einer statistischen Reichweitenmessung (Art. 6 Abs. 1
          lit. f DSGVO). Sie können dieser Messung jederzeit widersprechen (siehe „Ihre Rechte“).
        </p>
        <p>
          <strong>Google-Dienste (nur mit Einwilligung).</strong> Für Statistik- und Werbemessung binden wir über den
          Google Tag Manager die Dienste Google Analytics 4 und Google Ads ein (Anbieter: Google Ireland Limited,
          Dublin). Wir nutzen den Google Consent Mode v2 mit dem Standard „verweigert“. Ohne Ihre Zustimmung wird der
          Google Tag Manager gar nicht erst geladen – es werden keine Cookies gesetzt, keine Kennungen gespeichert und
          keine Daten an Google übertragen. Erst wenn Sie im Cookie-Banner „Alle akzeptieren“ wählen, werden diese
          Dienste geladen, setzen Cookies (z.&nbsp;B. _ga, _ga_… sowie Cookies von Google Ads), erfassen Ihre Nutzung
          der Website und erstellen daraus
          Statistiken sowie Werbe- und Conversion-Messungen; dabei können Daten an Google übermittelt und auch in den
          USA verarbeitet werden (siehe Drittländer). Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a
          DSGVO, § 25 Abs. 1 TDDDG). Sie können Ihre Einwilligung jederzeit über „Cookie-Einstellungen“ im Seitenfuß
          widerrufen; die bis zum Widerruf erfolgte Verarbeitung bleibt rechtmäßig.
        </p>
        <p>
          Schriftarten und alle übrigen Inhalte laden wir von unserem eigenen Server – es entsteht keine Verbindung zu
          Anbietern wie Google Fonts. Ihre Eingaben im Formular werden erst an uns übertragen, wenn Sie das Formular
          absenden.
        </p>
      </Section>

      <Section id="pflicht">
        <p>
          Die Angaben im Formular sind für die Abmeldung erforderlich. Ohne sie können wir den Auftrag nicht
          ausführen; eine gesetzliche Pflicht zur Angabe besteht nicht.
        </p>
        <p>
          Eine automatisierte Entscheidung im Einzelfall einschließlich Profiling (Art. 22 DSGVO) findet nicht
          statt. Über die Außerbetriebsetzung entscheidet die Zulassungsbehörde.
        </p>
      </Section>

      <Section id="rechte">
        <p>Sie haben jederzeit das Recht auf</p>
        <ul className="doc__list doc__list--rights">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
          <li>Löschung, soweit keine Aufbewahrungspflicht entgegensteht (Art. 17 DSGVO),</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
          <li>
            Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO), etwa in dem Bundesland, in dem Sie
            wohnen, oder bei der für uns zuständigen Behörde: Landesbeauftragte für Datenschutz und
            Informationsfreiheit Nordrhein-Westfalen (LDI NRW).
          </li>
        </ul>
        <p>
          Eine formlose Nachricht an denys.ishkov@gmail.com genügt.
        </p>

        <div className="doc__objection" role="note">
          <h4>Widerspruchsrecht nach Art. 21 DSGVO</h4>
          <p>
            Soweit wir Daten auf Grundlage berechtigter Interessen verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), können
            Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir
            verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe
            nachweisen, die Ihre Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung
            oder Verteidigung von Rechtsansprüchen.
          </p>
        </div>
      </Section>

      <Section id="sicherheit">
        <p>
          Die Verbindung zu dieser Website ist TLS-verschlüsselt. Zugriff auf Ihre Angaben haben nur Personen, die
          sie für die Bearbeitung Ihres Auftrags benötigen.
        </p>
      </Section>

      <Section id="aenderungen">
        <p>
          Wir passen diese Hinweise an, wenn sich unser Angebot oder die Rechtslage ändert. Es gilt die jeweils hier
          veröffentlichte Fassung.
        </p>
        <p className="doc__stand">
          Stand: {PRIVACY_STAND} · Fassung {PRIVACY_VERSION}
        </p>
      </Section>
    </LegalLayout>
  );
}
