import Landing from '../Landing.jsx';

// Eigenständige Kampagnen-Landingpage #7.
// Route:  /abmeldung7  →  eigenes Formular  /abmeldung7/formular
// Texte unabhängig anpassbar: title / lede / kicker als Props an <Landing /> setzen.
export default function Abmeldung7() {
  return <Landing formPath="/abmeldung7/formular" brandHref="/abmeldung7" />;
}
