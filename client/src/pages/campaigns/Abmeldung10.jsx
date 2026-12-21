import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #10.
// Route:  /abmeldung10  →  eigenes Formular  /abmeldung10/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung10() {
  return <Landing formPath="/abmeldung10/formular" brandHref="/abmeldung10" />;
}
