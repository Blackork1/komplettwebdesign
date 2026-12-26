import { buildLlmsText, buildLlmsFullText, buildPricingMarkdown } from './helpers/llmsText.js';
import { loadLlmsListings } from './services/llmsListingsService.js';
import pricingService from './services/pricingService.js';
import { contentImage } from './helpers/contentImage.js';
import { buildOrganizationSchema, buildPersonSchema } from './helpers/entitySchema.js';
import { SITE_FACTS } from './helpers/siteFacts.js';
import zinnenwachtRoutes from './routes/zinnenwacht.js';
import { publicSeoMiddleware, shouldNoindexPublicPath, canonicalPublicPath, isLocalRequestPath } from './middleware/publicSeo.js';
import { webcrypto } from 'crypto';
if (!global.crypto) {
  global.crypto = webcrypto;
}
import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';
import connectPg from 'connect-pg-simple';
import compression from 'compression';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cron from 'node-cron';

import pool from './util/db.js';
import cloudinary from './util/cloudinary.js';

import {
  createCssAssetResolver,
  createPublicAssetResolver,
  getAvailableCssFiles,
  getCssClasses,
  loadCssAssetManifest,
  validateCssAssetManifest
} from './helpers/cssHelper.js';
import { FIELD_CONFIG } from './helpers/componentConfig.js';
import { navbarMiddleware } from './helpers/navHelper.js';
// import sessionMiddleware                          from './middleware/session.js';
import consentMiddleware from './middleware/consentMiddleware.js';
import { accessLog } from './middleware/accessLog.js';
import { attachCsrfToken } from './middleware/csrf.js';
import { mailUnreadBadge } from './controllers/adminInboxController.js';
import { ensureMailInboxSchema } from './services/mailInbox/schema.js';
import { startMailSync } from './services/mailInbox/mailSyncService.js';
import pricingLocalsMiddleware from './middleware/pricingLocals.js';
import { ensureAutoSlots } from './services/autoAppointmentService.js';
import {
  deleteExpiredUnbooked,
  deleteExpiredWebsiteTesterPendingLeads
} from './services/cleanupService.js';
import { runTesterDripOnce } from './services/testerDripService.js';


import mainRoutes from './routes/main.js';
import pricingRoutes from './routes/pricing.js';
import checkoutRoutes from './routes/checkout.js';
import webhookRoutes from './routes/webhook.js';
import * as errorController from './controllers/errorController.js';
import adminPageRoutes from './routes/adminPages.js';
import adminComponentRoutes from './routes/adminComponents.js';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import slugRoutes from './routes/slug.js';
import widgetApiRoutes from './routes/widgetApiRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import adminBlogRoutes from './routes/adminBlogRoutes.js';
import adminContentAgentRoutes from './routes/adminContentAgentRoutes.js';
import { createPostalDispatchRouter } from './routes/adminPostalDispatchRoutes.js';
import { archiveExpiredPostalDispatches, ensurePostalDispatchSchema } from './services/postalDispatchService.js';
import adminPricingRoutes from './routes/adminPricingRoutes.js';
import newsletterRoutes from './routes/newsletter.js';
import starticPagesRoutes from './routes/staticPages.js';
import packageRoutes from './routes/packages.js';
import faqRoutes from './routes/faq.js';
import contactRoutes from "./routes/contactRoutes.js";
import seoLandingRoutes from './routes/seoLandingRoutes.js';
import referenceRoutes from './routes/referenceRoutes.js';
import adminGalleryRoutes from './routes/adminGalleryRoutes.js';
import consentRoutes from './routes/consent.js';
import shopRoutes from './routes/shopRoutes.js';
import districtRoutes from "./routes/districtRoutes.js";
import sitemapRoutes from "./routes/sitemapRoutes.js";
import adminLogs from './routes/adminLogs.js';
import industriesRoutes from './routes/industries.js';
import adminIndustriesRoutes from './routes/adminIndustries.js';
import ratgeberRoutes from './routes/ratgeberRoutes.js';
import adminRatgeberRoutes from './routes/adminRatgeberRoutes.js';
import testRouter from './routes/testRouter.js';
import adminLeistungenRoutes from './routes/adminLeistungenRoutes.js';
import leistungenRoutes from './routes/leistungenRoutes.js';
import {
  createSwipeAndCookAccountDeletionRouter
} from './routes/swipeAndCookAccountDeletionRoutes.js';
import {
  createSwipeAndCookInviteRouter,
  loadSwipeAndCookInvitePageConfig
} from './routes/swipeAndCookInviteRoutes.js';
import { footerNavigation, headerCta, headerNavigation } from './data/siteNavigation.js';
import { trackingPageContextForPath } from './data/trackingEvents.js';
import { createContentArticlePerformanceRepository } from './repositories/contentArticlePerformanceRepository.js';
import { createContentAttributionService } from './services/contentAgent/contentAttributionService.js';
import {
  createSwipeAndCookAccountDeletionGateway
} from './services/swipeAndCookAccountDeletionGateway.js';
import {
  loadSwipeAndCookAssociationConfig
} from './services/swipeAndCookAppAssociationService.js';
import { createContentTrackingRouter } from './routes/contentTrackingRoutes.js';
import {
  escapeHtml,
  escapeJsonForHtml,
  safeComponentTag,
  safeFormMethod,
  safeInputType,
  safeUrl,
  sanitizeHtml
} from './util/security.js';


import Stripe from 'stripe';

// Umgebungsvariablen laden
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Cookie-Parser für Cookie-Zustimmung
const app = express();
Object.assign(app.locals, {
  siteFacts: SITE_FACTS,
  contentImage,
  escapeHtml,
  escapeJsonForHtml,
  safeComponentTag,
  safeFormMethod,
  safeInputType,
  safeUrl,
  sanitizeHtml,
  footerNavigation,
  headerCta,
  headerNavigation
});
// Healthcheck (für Docker/Monitoring)
app.get('/health', (_req, res) => {
  res.status(200).send('ok');
});

const isProd = process.env.NODE_ENV === 'production';
const postalSyncToken = process.env.KWD_POSTAL_SYNC_TOKEN;
let postalSchema;
const postalReady = () => postalSchema ??= ensurePostalDispatchSchema(pool).catch((error) => {
  postalSchema = undefined;
  throw error;
});
const publicDir = path.join(__dirname, 'public');
const assetAliases = {
  'assets/js/axios.min.js': path.join(__dirname, 'node_modules/axios/dist/axios.min.js')
};
app.set('trust proxy', isProd ? 1 : false);
app.locals.assetVersion = process.env.ASSET_VERSION || '1';
const cssAssetManifest = loadCssAssetManifest(path.join(publicDir, 'css-asset-manifest.json'));
validateCssAssetManifest(cssAssetManifest, [
  'about.css',
  'admin-appointments.css',
  'admin-logs.css',
  'admin-newsletter.css',
  'admin.css',
  'blog.css',
  'booking-widget.css',
  'branchen.css',
  'carousel.css',
  'cost-pages.css',
  'css/bootstrap-site.css',
  'css/main.css',
  'district-berlin.css',
  'extra.css',
  'faq.css',
  'footer.css',
  'home.css',
  'interaction-polish.css',
  'kontakt.css',
  'kontakt-noscript.css',
  'leistungen.css',
  'website-budget.css',
  'pricing.css',
  'references.css',
  'seo-landing.css',
  'shop.css',
  'styles.css',
  'swipeandcook-invite.css',
  'unified-hero.css',
  'webdesign-berlin.css',
  'website-tester.css'
]);
app.locals.asset = createPublicAssetResolver({
  publicDir,
  extraFiles: assetAliases,
  fallbackVersion: app.locals.assetVersion
});
app.locals.jsAsset = app.locals.asset;
app.locals.cssAsset = createCssAssetResolver(cssAssetManifest, {
  publicDir,
  preferSource: !isProd,
  fallbackVersion: app.locals.assetVersion
});

const configuredCanonicalBase = (process.env.CANONICAL_BASE_URL || (isProd ? 'https://www.komplettwebdesign.de' : '')).replace(/\/$/, '');
const configuredCanonicalHost = (process.env.CANON_HOST || '').trim().replace(/:\d+$/, '').toLowerCase();
const noIndexPrefixes = [
  '/admin',
  '/auth',
  '/api',
  '/webhook',
  '/login',
  '/logout',
  '/test',
  '/create-checkout-session'
];

function resolveRequestBaseUrl(req) {
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'https').toString().split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.get('host') || '').toString().split(',')[0].trim();
  if (!host) return configuredCanonicalBase || 'https://komplettwebdesign.de';
  return `${proto}://${host}`.replace(/\/$/, '');
}

app.disable('x-powered-by');      
app.use((req, res, next) => {
  // Security headers for browser hardening and external security checks.
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://checkout.stripe.com"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const forwardedProto = (req.get('x-forwarded-proto') || req.protocol || '')
    .toString()
    .split(',')[0]
    .trim()
    .toLowerCase();
  const isHttpsRequest = forwardedProto === 'https';

  // HSTS only when HTTPS is in use (mainly production behind proxy/CDN).
  if (isProd && isHttpsRequest) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }

  next();
});

// Header unterdrücken
// 2) nur in Production aktivieren
if (isProd) {
  const IGNORED_HOSTS = ['localhost', '127.0.0.1', '::1', '0.0.0.0'];
  const isPrivateLan = (h) =>
    /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(h);

  app.use((req, res, next) => {
    const hostHeader = req.headers.host || '';             // z.B. "komplettwebdesign.de:3000"
    const hostname = hostHeader.replace(/:\d+$/, '');    // Port rauswerfen
    const protoHdr = (req.get('x-forwarded-proto') || req.protocol).toLowerCase();

    // 1) Ausnahmen: Localhost, inneres Docker-Netz, …
    if (IGNORED_HOSTS.includes(hostname) || isPrivateLan(hostname)) {
      return next();
    }

    // 2) HTTPS erzwingen; Host nur erzwingen, wenn CANON_HOST gesetzt ist.
    const needsHttps = protoHdr !== 'https';
    const needsCanonicalHost = configuredCanonicalHost && hostname.toLowerCase() !== configuredCanonicalHost;

    if (needsHttps || needsCanonicalHost) {
      // Pfad + Query aus req.originalUrl (inkl. "/kontakt" oder "?foo=bar")
      const original = req.originalUrl || '/';
      const queryStart = original.indexOf('?');
      const requestPath = queryStart < 0 ? original : original.slice(0, queryStart);
      if (!isLocalRequestPath(requestPath)) return next();
      const suffix = canonicalPublicPath(requestPath) + (queryStart < 0 ? '' : original.slice(queryStart));
      const targetHost = needsCanonicalHost ? configuredCanonicalHost : hostname;
      const redirectTo = `https://${targetHost}${suffix}`;
      return res.redirect(301, redirectTo);
    }

    next();
  });
}

app.use(publicSeoMiddleware);

app.use(compression());
app.use('/zinnenwacht', zinnenwachtRoutes);


app.use((req, res, next) => {
  const pathOnly = ((req.originalUrl || req.url || '/').split('?')[0] || '/').trim() || '/';
  const queryString = (() => {
    const raw = req.originalUrl || req.url || '';
    const idx = raw.indexOf('?');
    return idx >= 0 ? raw.slice(idx) : '';
  })();
  const base = configuredCanonicalBase || resolveRequestBaseUrl(req);
  const normalizedPath = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const canonicalUrl = `${base}${normalizedPath === '/' ? '/' : normalizedPath}`;
  const shouldNoindex = shouldNoindexPublicPath(normalizedPath) || noIndexPrefixes.some((prefix) => req.path === prefix || req.path.startsWith(prefix));

  res.locals.assetVersion = app.locals.assetVersion;
  res.locals.asset = app.locals.asset;
  res.locals.jsAsset = app.locals.jsAsset;
  res.locals.cssAsset = app.locals.cssAsset;
  res.locals.canonicalBaseUrl = base;
  res.locals.organizationSchema = buildOrganizationSchema(base);
  res.locals.personSchema = buildPersonSchema(base);
  res.locals.canonicalUrl = canonicalUrl;
  res.locals.currentPathname = normalizedPath;
  res.locals.currentSearch = queryString;
  res.locals.trackingContext = trackingPageContextForPath(req.path);
  res.locals.robots = shouldNoindex
    ? 'noindex,nofollow'
    : 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1';

  next();
});

// EJS konfigurieren
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static und Body-Parser
const staticOpts = isProd
  ? { immutable: true, maxAge: '365d' }
  : { maxAge: 0 };
// Crawl-Regeln können sich kurzfristig ändern. Der Jahrescache gilt für versionierte Assets.
app.get('/robots.txt', (_req, res) => {
  res.sendFile(path.join(publicDir, 'robots.txt'), { maxAge: isProd ? '5m' : 0 });
});
app.get('/demo/cq-compare', async (_req, res, next) => {
  try {
    const html = await fs.readFile(path.join(publicDir, 'demo', 'cq-compare', 'index.html'), 'utf8');
    res.status(200).type('html').send(html);
  } catch (error) {
    next(error);
  }
});
app.get(['/llms.txt', '/llms-full.txt', '/pricing.md'], async (req, res, next) => {
  try {
    const packages = await pricingService.getVisiblePackages();
    let body;
    if (req.path === '/pricing.md') body = buildPricingMarkdown(packages);
    else {
      const listings = await loadLlmsListings();
      body = req.path === '/llms-full.txt' ? buildLlmsFullText(packages, listings) : buildLlmsText(packages, listings);
    }
    res.type('text/plain').set('Cache-Control', 'public, max-age=300').send(body);
  } catch (error) { next(error); }
});
app.use(express.static(publicDir, staticOpts));
app.get('/assets/js/axios.min.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules/axios/dist/axios.min.js'));
});
app.use(createSwipeAndCookInviteRouter({
  associationConfig: loadSwipeAndCookAssociationConfig(process.env),
  invitePageConfig: loadSwipeAndCookInvitePageConfig(process.env)
}));
app.use(sitemapRoutes);
app.use('/webhook', webhookRoutes);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Session
const PgSession = connectPg(session);
app.use(session({
  store: new PgSession({ pool, createTableIfMissing: true }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: isProd, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 7 } // 7 Tage
}));

app.use(attachCsrfToken);
app.use(mailUnreadBadge);
app.use(consentMiddleware);               // setzt req/session/locals


app.use(accessLog({
  pool,
  getConsent: (req) => ({ analytics: !!req.session?.cookieConsent?.analytics }),
  useMaxMind: false,              // auf true stellen, wenn du City/Region willst
  // maxmindCityPath: '/data/GeoLite2-City.mmdb',
  excludePrivate: true,           // ::1 / 127.0.0.1 etc. nicht speichern
  respectDNT: true                // falls du DNT respektieren willst
}));

// DB, Cloudinary & Stripe auf app setzen
app.set('db', pool);
app.set('cloudinary', cloudinary);
const contentAttributionService = createContentAttributionService({
  repository: createContentArticlePerformanceRepository(pool),
  secret: process.env.SESSION_SECRET
});
app.set('contentAttributionService', contentAttributionService);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
app.set('stripe', stripe);
const swipeAndCookAccountDeletionGateway =
  createSwipeAndCookAccountDeletionGateway({
    apiBaseUrl: process.env.SWIPEANDCOOK_API_BASE_URL
  });
const swipeAndCookAccountDeletionRoutes =
  createSwipeAndCookAccountDeletionRouter({
    gateway: swipeAndCookAccountDeletionGateway
  });

// CSS-Klassen & Feldkonfiguration
app.set('cssClasses', getCssClasses());
app.set('fieldConfig', FIELD_CONFIG);

// Verfügbare CSS-Dateien aus public/css global bereitstellen
// (damit z.B. page_edit.ejs und alle anderen Views darauf zugreifen können)
const availableCssFiles = getAvailableCssFiles();
app.locals.availableCssFiles = availableCssFiles;
app.use(navbarMiddleware(pool));
app.use(pricingLocalsMiddleware);

// ganz am Anfang von index.js
process.on('unhandledRejection', err => {
  console.error('❌ Unhandled Rejection:', err);
});
process.on('uncaughtException', err => {
  console.error('❌ Uncaught Exception:', err);
});

/* Beim Start einmal auffüllen + einmal aufräumen */
// ensureAutoSlots().catch(console.error);
// if (isProd) {
//   deleteExpiredUnbooked().catch(console.error);
// }

/* Täglich 02:00 Uhr neue Auto-Slots bis X Wochen */
// cron.schedule('0 2 * * *', () => {
//   ensureAutoSlots().catch(console.error);
// }, { timezone: 'Europe/Berlin' });

/* Alle 1 Minuten abgelaufene freie Slots aufräumen */
if (isProd) {
  if (postalSyncToken) {
    const archivePostalOnce = async () => {
      try {
        await postalReady();
        await archiveExpiredPostalDispatches(pool);
      } catch (error) {
        console.error('[briefversand] Monatsarchiv konnte nicht aktualisiert werden.', error.code);
      }
    };
    void archivePostalOnce();
    cron.schedule('*/5 * * * *', archivePostalOnce, { noOverlap: true });
  }

  cron.schedule('*/5 * * * *', async () => {
    try {
      await ensureAutoSlots();
      await deleteExpiredUnbooked();
      await deleteExpiredWebsiteTesterPendingLeads(14);
    } catch (err) {
      console.error('Cron Fehler:', err);
    }
  });

  /* Tester-Drip (+48h / +7d) stündlich verarbeiten */
  cron.schedule('7 * * * *', async () => {
    try {
      const summary = await runTesterDripOnce({ batch48h: 50, batch7d: 50 });
      if (summary.processed48h || summary.processed7d || summary.errors.length) {
        console.log('[tester-drip]', JSON.stringify(summary));
      }
    } catch (err) {
      console.error('Tester-Drip Cron Fehler:', err);
    }
  });
}
// Routen einbinden
app.use('/', mainRoutes);
app.use('/pricing', pricingRoutes);
app.use('/create-checkout-session', checkoutRoutes);
app.use('/admin/pages', adminPageRoutes);
app.use(adminComponentRoutes);
app.use(referenceRoutes);
app.use(seoLandingRoutes);
app.use(adminPricingRoutes);
app.use(slugRoutes);
app.use(authRoutes);
app.use(bookingRoutes);
app.use(adminRoutes);
app.use(createPostalDispatchRouter({ db: pool, ready: postalReady, token: postalSyncToken }));
app.use(widgetApiRoutes);
app.use(newsletterRoutes);
app.use(createContentTrackingRouter({ attributionService: contentAttributionService }));
app.use(blogRoutes);
app.use(adminBlogRoutes);
app.use(adminContentAgentRoutes);
app.use('/', starticPagesRoutes);
app.use(swipeAndCookAccountDeletionRoutes);
app.use(packageRoutes);
app.use('/en', packageRoutes);
app.use(faqRoutes);
app.use("/kontakt", contactRoutes);
app.use("/en/kontakt", contactRoutes);
app.use(adminGalleryRoutes);
app.use('/api/consent', consentRoutes);
app.use(shopRoutes);
app.use("/webdesign-berlin", districtRoutes);
app.use("/en/webdesign-berlin", districtRoutes);
app.use(adminLogs);
app.use(industriesRoutes);
app.use('/admin', adminIndustriesRoutes);
app.use(ratgeberRoutes);
app.use(adminRatgeberRoutes);
app.use(testRouter);
app.use(adminLeistungenRoutes);
app.use(leistungenRoutes);

// 404-Handler
app.use(errorController.get404);
// 500-Handler
app.use(errorController.get500);

// Server starten
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server läuft auf Port ${PORT}`);
  // Mailverlauf: Tabellen legen sich selbst an, danach Postfach regelmäßig abrufen (nur wenn aktiviert).
  ensureMailInboxSchema()
    .then(() => startMailSync())
    .catch((err) => console.error('Mailverlauf konnte nicht eingerichtet werden:', err?.message || err));
});
