import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #5.
// Route:  /abmeldung5  →  eigenes Formular  /abmeldung5/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung5() {
  return <Landing formPath="/abmeldung5/formular" brandHref="/abmeldung5" />;
}
