import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #9.
// Route:  /abmeldung9  →  eigenes Formular  /abmeldung9/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung9() {
  return <Landing formPath="/abmeldung9/formular" brandHref="/abmeldung9" />;
}
