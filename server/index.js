import express from 'express';
import compression from 'compression';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { createApplication, getApplication, updateApplication } from './store.js';
import { canTransition } from './notify/statuses.js';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateApplication } from '../shared/validation.js';
import {
  PRIVACY_VERSION,
  PRIVACY_PATH,
  IMPRESSUM_PATH,
  ABMELDEN_PATH,
  RATGEBER_PATH,
  KOSTEN_PATH,
  FAQ_PATH,
} from '../shared/legal.js';
import { recognizeDocument } from './ocr/recognize.js';
import { warmUpOcr } from './ocr/zb2.js';
import { keepScan, takeScan } from './scans.js';
import { handleUpdate, sendToTelegram, sendPaidNotice, setupWebhook, telegramEnabled, webhookSecret } from './notify/telegram.js';
import { mailEnabled, sendConfirmation, sendPaymentRequest } from './notify/mail.js';
import { mollieEnabled, createPayment, fetchPayment } from './payments/mollie.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT, 'dist');
// Отдельная переменная: общий PORT часто выставляют для dev-сервера фронтенда.
const PORT = Number(process.env.API_PORT) || 3001;
// Тестовый стенд: SITE_AUTH="логин:пароль" закрывает весь сайт Basic-авторизацией,
// NOINDEX=1 просит поисковики не индексировать. На боевом домене обе не задаются.
const SITE_AUTH = process.env.SITE_AUTH || '';
const NOINDEX = process.env.NOINDEX === '1';

// Боевой адрес для canonical / sitemap / OpenGraph (без завершающего слэша).
const SITE_URL = (process.env.PUBLIC_URL || '').replace(/\/+$/, '');

// Мета по маршрутам. Сервер подставляет их в index.html при отдаче, чтобы
// краулеры и соц-сети видели правильные title/description даже без исполнения JS
// (приложение — SPA). noindex:true закрывает страницу от индексации.
const DEFAULT_DESC =
  'Fahrzeug online abmelden – ohne Termin und ohne Wartezimmer. In wenigen Minuten beauftragt: Wir übernehmen die Außerbetriebsetzung bei der Zulassungsbehörde.';
const SEO_ROUTES = {
  // Startseite führt jetzt direkt zum Formular (Landing temporär entfernt – weniger
  // Reibung für Werbe-Traffic). Indexierte Hauptseite bleibt der Ratgeber
  // /auto-online-abmelden; '/' bleibt noindex und damit aus der sitemap heraus.
  '/': {
    title: 'Fahrzeug abmelden – Ihre Angaben · AutoAbmeldung',
    desc: DEFAULT_DESC,
    noindex: true,
  },
  [ABMELDEN_PATH]: {
    title: 'Fahrzeug abmelden – Ihre Angaben · AutoAbmeldung',
    desc: 'Fahrzeug online abmelden: Halter, FIN und Kennzeichen eingeben, Sicherheitscodes erfassen – wir übernehmen die Außerbetriebsetzung bei der Zulassungsbehörde.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  // Indexierte Hauptseite (statt der Startseite '/').
  [RATGEBER_PATH]: {
    title: 'Auto online abmelden – Anleitung · AutoAbmeldung',
    desc: 'Auto online abmelden: Schritt-für-Schritt-Anleitung, welche Unterlagen Sie brauchen und wie die Außerbetriebsetzung abläuft.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  [KOSTEN_PATH]: {
    title: 'Was kostet die Online-Abmeldung? · AutoAbmeldung',
    desc: 'Was kostet die Online-Abmeldung Ihres Fahrzeugs? Transparenter Festpreis und welche Behördengebühren zusätzlich anfallen.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  [FAQ_PATH]: {
    title: 'Häufige Fragen zur Auto-Abmeldung · AutoAbmeldung',
    desc: 'Häufige Fragen zur Auto-Abmeldung: Ablauf, benötigte Unterlagen, Dauer und Kosten der Online-Außerbetriebsetzung.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  [IMPRESSUM_PATH]: {
    title: 'Impressum · AutoAbmeldung',
    desc: 'Impressum und Anbieterangaben von AutoAbmeldung.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  [PRIVACY_PATH]: {
    title: 'Datenschutzhinweise · AutoAbmeldung',
    desc: 'Datenschutzhinweise nach Art. 13 DSGVO zur Online-Abmeldung über AutoAbmeldung.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  '/danke': { title: 'Vielen Dank · AutoAbmeldung', desc: 'Vielen Dank für Ihren Auftrag.', noindex: true },
};

const htmlEscape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Подставляет per-page title/description/canonical/OpenGraph/robots в готовый index.html.
function renderIndexHtml(indexHtml, reqPath, base) {
  const clean = reqPath.replace(/\/+$/, '') || '/';
  const seo = SEO_ROUTES[clean];
  const title = seo?.title || SEO_ROUTES['/'].title;
  const desc = seo?.desc || DEFAULT_DESC;
  // Неизвестные пути SPA отдаёт на тот же index.html — закрываем их от индексации.
  const noindex = seo ? Boolean(seo.noindex) : true;
  const canonical = base ? base + (clean === '/' ? '/' : clean) : '';
  const ogImage = (base || '') + '/brand/avatar-512.png';

  const tags = [];
  if (canonical) tags.push(`<link rel="canonical" href="${htmlEscape(canonical)}" />`);
  tags.push(
    noindex
      ? '<meta name="robots" content="noindex, nofollow" />'
      : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
  );
  tags.push('<meta property="og:type" content="website" />');
  tags.push('<meta property="og:site_name" content="AutoAbmeldung" />');
  tags.push('<meta property="og:locale" content="de_DE" />');
  tags.push(`<meta property="og:title" content="${htmlEscape(title)}" />`);
  tags.push(`<meta property="og:description" content="${htmlEscape(desc)}" />`);
  if (canonical) tags.push(`<meta property="og:url" content="${htmlEscape(canonical)}" />`);
  tags.push(`<meta property="og:image" content="${htmlEscape(ogImage)}" />`);
  tags.push('<meta name="twitter:card" content="summary" />');
  tags.push(`<meta name="twitter:title" content="${htmlEscape(title)}" />`);
  tags.push(`<meta name="twitter:description" content="${htmlEscape(desc)}" />`);
  tags.push(`<meta name="twitter:image" content="${htmlEscape(ogImage)}" />`);
  const block = tags.map((t) => '    ' + t).join('\n') + '\n  ';

  return indexHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${htmlEscape(title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, `<meta name="description" content="${htmlEscape(desc)}" />`)
    .replace('</head>', block + '</head>');
}

// Номер заявки без похожих символов (0/O, 1/I/L), чтобы его можно было продиктовать.
const ID_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
function makeId() {
  const bytes = randomBytes(6);
  const tail = Array.from(bytes, (b) => ID_ALPHABET[b % ID_ALPHABET.length]).join('');
  return `AF-${new Date().getFullYear()}-${tail}`;
}

function basicAuth(credentials) {
  const expected = Buffer.from(credentials, 'utf8');
  return (req, res, next) => {
    const [scheme, encoded] = (req.headers.authorization || '').split(' ');
    const given = scheme === 'Basic' && encoded ? Buffer.from(encoded, 'base64') : Buffer.alloc(0);
    if (given.length === expected.length && timingSafeEqual(given, expected)) return next();
    res.set('WWW-Authenticate', 'Basic realm="AutoAbmeldung Test", charset="UTF-8"');
    res.status(401).type('text/plain').send('Testumgebung – Zugang nur mit Passwort.');
  };
}

// Распознавание грузит процессор и тратит деньги на OpenAI — ограничиваем частоту с одного адреса.
function rateLimit({ max, windowMs }) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.headers['cf-connecting-ip'] || req.ip;
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) {
      return res.status(429).json({ error: 'Zu viele Versuche. Bitte in ein paar Minuten erneut.' });
    }
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    next();
  };
}

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const app = express();
app.disable('x-powered-by');
// Gzip для ответов (JS/CSS/JSON отдаются статикой несжатыми) — заметно для бандла
// и для справочника городов (~400 КБ → ~130 КБ).
app.use(compression());

// Для проверки живости (Docker healthcheck, деплой) — без пароля и без данных.
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Нажатия кнопок в Telegram. Доступ — только с секретным заголовком, который знает Telegram.
app.post('/api/telegram/webhook', express.json({ limit: '64kb' }), (req, res) => {
  if (!telegramEnabled() || req.get('x-telegram-bot-api-secret-token') !== webhookSecret()) {
    return res.sendStatus(401);
  }
  res.sendStatus(200); // отвечаем сразу, работу делаем после
  handleUpdate(req.body, { onTransition: handleTransition }).catch((err) => console.error('[telegram]', err.message));
});

// Mollie сообщает об изменении статуса платежа (в теле только id — сам статус берём из API).
app.post('/api/mollie/webhook', express.urlencoded({ extended: false, limit: '16kb' }), (req, res) => {
  res.sendStatus(200); // отвечаем сразу, работу делаем после
  if (mollieEnabled() && req.body?.id) {
    handleMolliePaid(req.body.id).catch((err) => console.error('[mollie] webhook:', err.message));
  }
});

// Тестовый стенд (NOINDEX=1): просим поисковики ничего не индексировать.
if (NOINDEX) {
  app.use((req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    next();
  });
}

app.get('/robots.txt', (req, res) => {
  if (NOINDEX) {
    return res.type('text/plain').send('User-agent: *\nDisallow: /\n');
  }
  const base = SITE_URL || `${req.protocol}://${req.get('host')}`;
  res
    .type('text/plain')
    .send(['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /danke', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n'));
});

if (!NOINDEX) {
  app.get('/sitemap.xml', (req, res) => {
    const base = SITE_URL || `${req.protocol}://${req.get('host')}`;
    const urls = Object.entries(SEO_ROUTES)
      .filter(([, v]) => !v.noindex)
      .map(([p, v]) => {
        const loc = base + (p === '/' ? '/' : p);
        return (
          '  <url>\n' +
          `    <loc>${htmlEscape(loc)}</loc>\n` +
          (v.changefreq ? `    <changefreq>${v.changefreq}</changefreq>\n` : '') +
          (v.priority ? `    <priority>${v.priority}</priority>\n` : '') +
          '  </url>'
        );
      })
      .join('\n');
    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  });
}

if (SITE_AUTH) app.use(basicAuth(SITE_AUTH));

app.use(express.json({ limit: '32kb' }));

// Фото ZB II → FIN и данные владельца. Фото обрабатывается в памяти и не сохраняется.
app.post(
  '/api/recognize',
  rateLimit({ max: 15, windowMs: 10 * 60_000 }),
  express.raw({ type: IMAGE_TYPES, limit: '15mb' }),
  async (req, res, next) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
      return res.status(415).json({ error: 'Bitte ein Foto (JPEG, PNG oder WebP) senden.' });
    }
    try {
      const { jpeg, ...result } = await recognizeDocument(req.body);
      // Фото держим в памяти до отправки заявки, чтобы приложить его в Telegram.
      const scanId = keepScan(jpeg, { vin: result.vin.value, vinStatus: result.vin.status });
      res.json({ ...result, scanId });
    } catch (err) {
      if (/Input buffer|unsupported image format|bad seek|corrupt/i.test(err.message)) {
        return res.status(422).json({ error: 'Das Foto konnte nicht gelesen werden. Bitte ein anderes versuchen.' });
      }
      next(err);
    }
  },
);

app.post('/api/applications', rateLimit({ max: 12, windowMs: 10 * 60_000 }), async (req, res, next) => {
  try {
    // Приманка для ботов: скрытое поле hp_website. Заполнено — бот. Отвечаем мнимым успехом,
    // чтобы он не повторял, но заявку не сохраняем и не уведомляем.
    if (req.body?.hp_website) {
      const at = new Date().toISOString();
      return res.status(201).json({ id: makeId(), status: 'eingegangen', createdAt: at });
    }
    const { values, errors } = validateApplication(req.body ?? {});
    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ errors });
    }

    const createdAt = new Date().toISOString();
    const { privacyAccepted, ...data } = values;
    const id = makeId();

    // Платёж Mollie создаём до сохранения, чтобы отдать клиенту ссылку на оплату сразу.
    // Сбой оплаты не ломает приём заявки — заявка сохранится без ссылки, счёт можно выслать позже.
    let payment = null;
    if (mollieEnabled()) {
      try {
        payment = await createPayment({ id });
      } catch (err) {
        console.error('[mollie] Zahlung konnte nicht erstellt werden:', err.message);
      }
    }

    const record = createApplication({
      id,
      status: 'eingegangen',
      createdAt,
      data,
      // Подтверждение Datenschutzhinweise: когда и какую версию текста клиент видел.
      privacy: { acknowledged: privacyAccepted, at: createdAt, version: PRIVACY_VERSION },
      payment,
    });

    res.status(201).json({
      id: record.id,
      status: record.status,
      createdAt: record.createdAt,
      checkoutUrl: payment?.checkoutUrl ?? null,
      amount: payment?.amount ?? null,
    });
    // Уведомления — после ответа клиенту: их сбой не должен ломать отправку заявки.
    notifyNewApplication(record, req.body?.scanId);
  } catch (err) {
    next(err);
  }
});

// Zahlungsstatus für die Danke-Seite. Mollie leitet bei JEDEM Ausgang dorthin,
// darum feuert der Client purchase_success nur, wenn hier 'paid' zurückkommt.
// Nur lesend — den Statuswechsel der Bestellung macht der Mollie-Webhook.
app.get('/api/orders/:id/payment', rateLimit({ max: 30, windowMs: 10 * 60_000 }), async (req, res) => {
  const rec = getApplication(req.params.id);
  if (!rec) return res.json({ status: 'unknown' });
  if (PAID_LOCKED.has(rec.status)) {
    return res.json({ status: 'paid', amount: rec.payment?.amount ?? null, currency: rec.payment?.currency ?? null });
  }
  if (mollieEnabled() && rec.payment?.id) {
    try {
      const p = await fetchPayment(rec.payment.id);
      return res.json({ status: p.status, amount: p.amount ?? null, currency: p.currency ?? null });
    } catch (err) {
      console.error('[mollie] status:', err.message);
      return res.json({ status: rec.payment?.status ?? 'unknown' });
    }
  }
  return res.json({ status: rec.payment?.status ?? 'none' });
});

// Кнопки статуса в Telegram: оператор ведёт заявку по жизненному циклу.
// Переход в «счёт отправлен» дополнительно шлёт клиенту письмо с оплатой.
const transitionInFlight = new Set();
async function handleTransition(id, target, operator) {
  const rec = getApplication(id);
  if (!rec) return { ok: false, message: `заявка ${id} не найдена` };
  if (rec.status === target) return { ok: true, status: target }; // двойной клик — просто перерисовать
  if (!canTransition(rec.status, target)) return { ok: false, message: 'этот переход сейчас недоступен' };
  if (transitionInFlight.has(id)) return { ok: false, message: 'идёт обработка, подождите' };
  transitionInFlight.add(id);
  try {
    if (target === 'zahlung_angefordert') {
      if (!mailEnabled()) return { ok: false, message: 'почта (SMTP) ещё не настроена' };
      await sendPaymentRequest(rec);
      const payment = { ...(rec.payment ?? {}), requestedAt: new Date().toISOString(), requestedBy: operator };
      updateApplication(id, { status: target, payment, by: operator });
      console.log(`[payment] ${id} Zahlungsaufforderung gesendet (${operator})`);
    } else {
      updateApplication(id, { status: target, by: operator });
      console.log(`[status] ${id} → ${target} (${operator})`);
    }
    return { ok: true, status: target };
  } finally {
    transitionInFlight.delete(id);
  }
}

// Платёж Mollie сменил статус. На 'paid' переводим заявку в «оплачено» и шлём уведомление в группу.
const PAID_LOCKED = new Set(['bezahlt', 'in_bearbeitung', 'abgeschlossen']);
async function handleMolliePaid(paymentId) {
  const p = await fetchPayment(paymentId);
  if (!p.orderId) return;
  const rec = getApplication(p.orderId);
  if (!rec) return;
  const payment = { ...(rec.payment ?? {}), id: p.id, status: p.status, amount: p.amount, currency: p.currency };
  if (p.status === 'paid' && !PAID_LOCKED.has(rec.status)) {
    payment.paidAt = new Date().toISOString();
    const updated = updateApplication(p.orderId, { status: 'bezahlt', payment, by: 'Mollie' });
    console.log(`[mollie] ${p.orderId} bezahlt (${p.amount} ${p.currency})`);
    if (telegramEnabled()) sendPaidNotice(updated).catch((err) => console.error('[mollie] Telegram:', err.message));
  } else {
    updateApplication(p.orderId, { payment });
  }
}

async function notifyNewApplication(record, scanId) {
  const scan = takeScan(scanId);
  const vinFromScan = scan && scan.meta.vin === record.data.vin ? scan.meta.vinStatus : undefined;
  const jobs = [];
  if (telegramEnabled()) jobs.push(['telegram', sendToTelegram(record, { jpeg: scan?.jpeg, vinFromScan })]);
  if (mailEnabled()) jobs.push(['mail', sendConfirmation(record)]);
  const results = await Promise.allSettled(jobs.map(([, p]) => p));
  const summary = jobs.map(([name], i) => `${name}=${results[i].status === 'fulfilled' ? 'ok' : 'FEHLER'}`);
  console.log(`[notify] ${record.id} ${summary.join(' ') || 'keine Kanäle konfiguriert'}${scan ? ' +foto' : ''}`);
  results.forEach((r, i) => r.status === 'rejected' && console.error(`[notify] ${jobs[i][0]}:`, r.reason?.message ?? r.reason));
}

// Продакшен: отдаём собранный фронтенд.
if (existsSync(DIST_DIR)) {
  const indexPath = path.join(DIST_DIR, 'index.html');
  const indexHtml = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : '';
  // index:false — чтобы запрос "/" тоже прошёл через подстановку мета, а не отдавался статикой напрямую.
  app.use(express.static(DIST_DIR, { index: false }));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    if (!indexHtml) return res.sendFile(indexPath);
    const base = SITE_URL || `${req.protocol}://${req.get('host')}`;
    res.type('html').send(renderIndexHtml(indexHtml, req.path, base));
  });
}

app.use((err, req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Ungültige Anfrage.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Die Datei ist zu groß.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Interner Fehler. Bitte später erneut versuchen.' });
});

app.listen(PORT, () => {
  const flags = [
    SITE_AUTH && 'Passwortschutz',
    NOINDEX && 'noindex',
    process.env.OPENAI_API_KEY ? `OCR+${process.env.OPENAI_MODEL || 'gpt-5.4-mini'}` : 'OCR lokal',
    telegramEnabled() ? 'Telegram' : 'ohne Telegram',
    mailEnabled() ? 'E-Mail' : 'ohne E-Mail',
  ].filter(Boolean);
  console.log(`AutoAbmeldung API läuft auf http://localhost:${PORT}${flags.length ? ` (${flags.join(', ')})` : ''}`);
  // Модель OCR грузится ~1–2 с — заранее, чтобы первый клиент не ждал.
  // Нажатия кнопок Telegram приходят на публичный адрес — регистрируем его при старте.
  if (telegramEnabled() && process.env.PUBLIC_URL) {
    setupWebhook(process.env.PUBLIC_URL)
      .then(() => console.log('[telegram] Webhook aktiv'))
      .catch((err) => console.error('[telegram] Webhook:', err.message));
  }
  warmUpOcr()
    .then(() => {
      // OpenCV (внутри OCR) вешает process.on('unhandledRejection', abort) — любая забытая
      // ошибка где угодно убила бы весь сервер. Заменяем на запись в лог.
      process.removeAllListeners('unhandledRejection');
      process.on('unhandledRejection', (err) => console.error('[unhandledRejection]', err));
    })
    .catch((err) => console.error('[ocr] Modell konnte nicht geladen werden:', err.message));
});
