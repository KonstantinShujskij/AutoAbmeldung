import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #3.
// Route:  /abmeldung3  →  eigenes Formular  /abmeldung3/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung3() {
  return <Landing formPath="/abmeldung3/formular" brandHref="/abmeldung3" />;
}
