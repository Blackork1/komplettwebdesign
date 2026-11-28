import { shouldNoindexPublicPath, canonicalPublicPath } from '../middleware/publicSeo.js';
// controllers/sitemapController.js
import pool from "../util/db.js";
import { DISTRICTS } from "../models/districtModel.js";
import { getDistrictUpdatedIso } from "../data/districtPages.js";
import { createModifiedDateResolver } from "../helpers/contentDates.js";
import { SEO_GUIDE_CLUSTER } from "../data/seoGuideCluster.js";
import { SEO_RECOVERY_REDIRECTS } from "../data/seoIntentRegistry.js";
import { UNLISTED_BLOG_SLUGS, canonicalBlogSlug } from "../data/blogRedirects.js";
import { getNichePage } from "../services/nichePageViewModel.js";
import { HANDWERKER_CONTENT_UPDATED_ISO } from "../data/handwerkerPage.js";
import pricingService from "../services/pricingService.js";
import { canonicalLeistungPath, REDIRECTED_LEISTUNG_SLUGS } from "../helpers/leistungPageRouting.js";
import {
  INDEXABLE_STATIC_ROUTES,
  normalizeIndustrySlug,
  shouldIncludeDistrictInSitemap,
  shouldIncludeIndustryInSitemap
} from "../helpers/seoPagePolicy.js";

/** Absoluten Host ermitteln (funktioniert mit reverse proxy) */
function resolveBaseUrl(req) {
  const configuredBase = (process.env.CANONICAL_BASE_URL || process.env.BASE_URL || "").trim().replace(/\/$/, "");
  if (configuredBase) return configuredBase;

  const proto = String(req.headers["x-forwarded-proto"] || req.protocol || "https").split(",")[0].trim();
  const host = req.headers["x-forwarded-host"] || req.get("host");
  const normalizedHost = String(host || "").trim();
  if (!normalizedHost) return "https://www.komplettwebdesign.de";

  return `${proto}://${normalizedHost}`;
}

/** XML-Escape */
function xmlEscape(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIso(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

async function querySafe(sql, params = [], label = "query") {
  try {
    const { rows } = await pool.query(sql, params);
    return rows;
  } catch (err) {
    console.error(`⚠ sitemap ${label} fehlgeschlagen:`, err.message);
    return [];
  }
}

async function getPackageSitemapRows() {
  try {
    return await pricingService.getVisiblePackages();
  } catch (err) {
    console.error("⚠ sitemap pricing packages fehlgeschlagen:", err.message);
    return [];
  }
}

export async function sitemapXml(req, res, next) {
  try {
    const base = resolveBaseUrl(req);

    // ---- DB: dynamische Inhalte ----
    const posts = await querySafe(
      `SELECT slug,
              COALESCE(updated_at, created_at) AS updated_at,
              COALESCE(published_at, created_at) AS published_at
         FROM posts
        WHERE published = true
          AND slug <> ALL($1::text[])`,
      [UNLISTED_BLOG_SLUGS],
      "posts"
    );

    const pages = await querySafe(
      `SELECT slug,
              created_at AS updated_at
         FROM pages
        WHERE display = true`,
      [],
      "pages"
    );

    // 👉 Neu: Industries für /webdesign-:slug
    const industries = await querySafe(
      `SELECT slug,
              name,
              title,
              description,
              COALESCE(updated_at, created_at) AS updated_at
         FROM industries
        ORDER BY name`,
      [],
      "industries"
    );

    // Leistungen für /leistungen/:slug; die Berliner Preis-Seite behält ihre eigene URL.
    const leistungenPages = await querySafe(
      `SELECT slug,
              COALESCE(updated_at, created_at) AS updated_at
         FROM leistungen_pages
        WHERE is_published = true
          AND slug <> ALL($1::text[])
        ORDER BY created_at DESC`,
      [REDIRECTED_LEISTUNG_SLUGS],
      "leistungen_pages"
    );

    // 👉 NEU: Ratgeber für /ratgeber/:slug
    const guides = await querySafe(
      `SELECT slug,
              COALESCE(updated_at, created_at) AS updated_at
         FROM ratgeber
        WHERE published = true
        ORDER BY created_at DESC`,
      [],
      "ratgeber"
    );

    const pricingPackages = await getPackageSitemapRows();

    // ---- Statische Routen ----
    // Statische Canonicals kommen aus der zentralen SEO-Policy.
    const staticRoutes = INDEXABLE_STATIC_ROUTES
      .filter((route) => !/^\/(?:en\/)?pakete\/[^/]+$/.test(route.path))
      .map((route) => ({
        ...route,
        loc: `${base}${route.path === "/" ? "/" : route.path}`
      }));

    // Bezirke
    const districtRoutesDe = DISTRICTS.filter((d) => shouldIncludeDistrictInSitemap(d.slug)).map(d => ({
      loc: `${base}/webdesign-berlin/${d.slug}`,
      lastmod: getDistrictUpdatedIso(d.slug),
      changefreq: "monthly",
      priority: 0.8
    }));


    // CMS Pages
    const pageRoutes = pages.filter(p => canonicalPublicPath(`/${p.slug}`) === `/${p.slug}` && !shouldNoindexPublicPath(`/${p.slug}`)).map(p => ({
      loc: `${base}/${p.slug}`,
      lastmod: p.slug === "handwerker" ? HANDWERKER_CONTENT_UPDATED_ISO : toIso(p.updated_at),
      changefreq: "weekly",
      priority: 0.8
    }));

    // Blogposts
    // Sammel-Zeitstempel einer Migration sind keine inhaltliche Änderung.
    const resolvePostModified = createModifiedDateResolver(posts);
    const postRoutes = posts.map(p => ({
      loc: `${base}/blog/${canonicalBlogSlug(p.slug)}`,
      lastmod: toIso(resolvePostModified(p)),
      changefreq: "weekly",
      priority: 0.8
    }));

    // Industries
    // Reinigung und Blumenladen haben eigene Seiten im Code: deren Stand zählt, wenn er neuer ist.
    const industryModified = (r) => {
      const niche = getNichePage(r.slug);
      if (!niche) return r.updated_at;
      const stored = r.updated_at ? new Date(r.updated_at) : null;
      const code = new Date(`${niche.updatedIso}T00:00:00Z`);
      return stored && stored > code ? stored : code;
    };
    const industryRoutes = industries.filter(shouldIncludeIndustryInSitemap).map(r => ({
      loc: `${base}/branchen/webdesign-${normalizeIndustrySlug(r.slug)}`,
      lastmod: toIso(industryModified(r)),
      changefreq: "weekly",
      priority: 0.85
    }));

    const serviceRoutes = leistungenPages.map(s => ({
      loc: `${base}${canonicalLeistungPath(s.slug)}`,
      lastmod: toIso(s.updated_at),
      changefreq: "weekly",
      priority: 0.8
    }));

    // 👉 NEU: Ratgeber-Detailseiten
    const isRedirectedGuide = (g) => Boolean(SEO_RECOVERY_REDIRECTS[`/ratgeber/${g.slug}`]);
    const guideRoutes = guides.filter(g => !isRedirectedGuide(g)).map(g => ({
      loc: `${base}/ratgeber/${g.slug}`,
      lastmod: toIso(g.updated_at),
      changefreq: "weekly",
      priority: 0.8
    }));

    const staticGuideRoutes = SEO_GUIDE_CLUSTER.filter(g => !isRedirectedGuide(g)).map(g => ({
      loc: `${base}/ratgeber/${g.slug}`,
      lastmod: toIso(g.updated_at),
      changefreq: "monthly",
      priority: g.featured ? 0.8 : 0.7
    }));

    const packageRoutes = pricingPackages
      .filter((pkg) => pkg?.allowDetailPage && pkg?.canonicalPath)
      .map((pkg) => ({
        loc: `${base}${pkg.canonicalPath}`,
        lastmod: toIso(pkg.updatedAt || pkg.createdAt),
        changefreq: "monthly",
        priority: pkg.packageKey === "individuell" ? 0.6 : 0.7
      }));

    const allUrlsRaw = [
      ...staticRoutes,
      ...packageRoutes,
      ...districtRoutesDe,
      ...pageRoutes,
      ...postRoutes,
      ...industryRoutes,
      ...serviceRoutes,
      ...guideRoutes, // DB-Inhalte haben wie im Ratgeber-Controller Vorrang.
      ...staticGuideRoutes
    ];

    const uniqueUrls = new Map();
    allUrlsRaw.forEach((u) => {
      if (!u?.loc) return;
      if (!uniqueUrls.has(u.loc)) uniqueUrls.set(u.loc, u);
    });
    const allUrls = Array.from(uniqueUrls.values());

    // ---- XML bauen ----
    const urlset = allUrls.map(u => {
      const parts = [
        "  <url>",
        `    <loc>${xmlEscape(u.loc)}</loc>`
      ];
      const lastmod = toIso(u.lastmod);
      if (lastmod) parts.push(`    <lastmod>${xmlEscape(lastmod)}</lastmod>`);
      if (u.changefreq) parts.push(`    <changefreq>${u.changefreq}</changefreq>`);
      if (u.priority != null) parts.push(`    <priority>${Number(u.priority).toFixed(1)}</priority>`);
      parts.push("  </url>");
      return parts.join("\n");
    }).join("\n");

    const xml = [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
      urlset,
      `</urlset>`
    ].join("\n");

    res.set("Content-Type", "application/xml; charset=utf-8");
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Cache-Control", "no-cache, max-age=0, must-revalidate");
    return res.status(200).send(xml);
  } catch (err) {
    return next(err);
  }
}
