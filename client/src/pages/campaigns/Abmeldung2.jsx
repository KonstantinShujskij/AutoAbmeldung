import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #2.
// Route:  /abmeldung2  →  eigenes Formular  /abmeldung2/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung2() {
  return <Landing formPath="/abmeldung2/formular" brandHref="/abmeldung2" />;
}
