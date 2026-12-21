import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #4.
// Route:  /abmeldung4  →  eigenes Formular  /abmeldung4/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung4() {
  return <Landing formPath="/abmeldung4/formular" brandHref="/abmeldung4" />;
}
