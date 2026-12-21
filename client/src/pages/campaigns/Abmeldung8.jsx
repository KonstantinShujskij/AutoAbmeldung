import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #8.
// Route:  /abmeldung8  →  eigenes Formular  /abmeldung8/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung8() {
  return <Landing formPath="/abmeldung8/formular" brandHref="/abmeldung8" />;
}
