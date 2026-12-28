// Версия Datenschutzhinweise. При изменении текста страницы — поднять версию:
// сервер сохраняет, какую именно версию клиент подтвердил.
export const PRIVACY_VERSION = '2026-12-27';
export const PRIVACY_STAND = 'Dezember 2026';
export const PRIVACY_PATH = '/datenschutz';

export const IMPRESSUM_PATH = '/impressum';

// Страница с формой (заявка на абмельдунг). Главная «/» — это лендинг,
// кнопки на нём ведут сюда.
export const ABMELDEN_PATH = '/abmelden';

// Информационные (SEO) страницы — отдельно от формы, чтобы её не загромождать.
export const RATGEBER_PATH = '/auto-online-abmelden';
export const KOSTEN_PATH = '/kosten';
export const FAQ_PATH = '/faq';

// Trustpilot: ссылка на форму «написать отзыв» (по домену). Это ПРОСТО внешняя ссылка —
// без виджет-скрипта, без куки/трекера, поэтому без согласия/DSGVO-проблем.
// Если в кабинете Trustpilot («Поделитесь и представьте») точная ссылка иная — заменить здесь.
export const TRUSTPILOT_REVIEW_URL = 'https://de.trustpilot.com/evaluate/abmeldung.autofahrerswelt.de';
