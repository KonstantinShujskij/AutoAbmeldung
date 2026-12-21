import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #6.
// Route:  /abmeldung6  →  eigenes Formular  /abmeldung6/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung6() {
  return <Landing formPath="/abmeldung6/formular" brandHref="/abmeldung6" />;
}
