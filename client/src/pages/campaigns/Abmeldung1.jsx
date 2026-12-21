import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #1.
// Route:  /abmeldung1  →  eigenes Formular  /abmeldung1/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung1() {
  return <Landing formPath="/abmeldung1/formular" brandHref="/abmeldung1" />;
}
