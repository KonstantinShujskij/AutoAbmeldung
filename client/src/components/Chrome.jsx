import { IMPRESSUM_PATH, PRIVACY_PATH, RATGEBER_PATH, KOSTEN_PATH, FAQ_PATH } from '../../../shared/legal.js';
import { BrandMark } from './Decor.jsx';
import { resetConsent } from '../consent.js';
import { track } from '../analytics.js';

export function Brand({ className = '', href = '/' }) {
  return (
    <a
      className={`brand ${className}`}
      href={href}
      aria-label="AutoAbmeldung – Startseite"
      onClick={() => track('click_logo')}
    >
      <BrandMark className="brand__mark" />
      <span className="brand__name">
        Auto<em>Abmeldung</em>
      </span>
    </a>
  );
}

/** newTab — со страницы формы ссылки открываем в новой вкладке, чтобы не потерять ввод. */
export function Footer({ newTab = false }) {
  const linkProps = newTab ? { target: '_blank', rel: 'noopener' } : {};
  return (
    <footer className="footer">
      <span>AutoAbmeldung ist ein privater Dienst und keine Behörde.</span>
      <nav className="footer__nav" aria-label="Seiten">
        <a href={RATGEBER_PATH} {...linkProps} onClick={() => track('click_ratgeber')}>Ratgeber</a>
        <a href={KOSTEN_PATH} {...linkProps} onClick={() => track('click_kosten')}>Kosten</a>
        <a href={FAQ_PATH} {...linkProps} onClick={() => track('click_FAQ')}>FAQ</a>
        <a href={IMPRESSUM_PATH} {...linkProps} onClick={() => track('click_impressum')}>Impressum</a>
        <a href={PRIVACY_PATH} {...linkProps} onClick={() => track('click_datenschutz')}>Datenschutz</a>
        <button type="button" className="footer__link" onClick={resetConsent}>Cookie-Einstellungen</button>
        <a href="https://autofahrerswelt.de" target="_blank" rel="noopener" onClick={() => track('click_autofahrerswelt')}>autofahrerswelt.de</a>
      </nav>
    </footer>
  );
}
