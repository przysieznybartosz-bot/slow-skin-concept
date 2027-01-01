import { seriesGuide } from "../seriesGuide";
import { acneGuide } from "../acneGuide";
import { retinolGuide } from "../retinolGuide";
import { filamentsGuide, filamentsArticleSchema } from "../filamentsGuide";
import { skinReadinessVariantMeta } from "../components/SkinReadinessVariants";
import {base, therapies, therapyMeta} from "../autorskieMeta";
/**
 * SEO & History API Router for Slow Skin Concept
 * Manages clean canonical URLs, Googlebot crawlability, browser history (pushState/popstate),
 * and dynamic SEO tags (title, description, canonical link, open graph).
 */

import { TREATMENTS, ARTICLES } from "../data";
import { Treatment, MagazineArticle } from "../types";
import { SKIN_INFUZION_SEO } from "../skinInfuzionContent";

export type LegalDocType = "privacy" | "rodo" | "terms" | "cookies";

export const SITE_ORIGIN = "https://slow-skin-concept.pl";

/**
 * Returns the canonical URL path for a given article or article ID.
 */
export function getArticlePath(articleOrId: string | { id: string }): string {
  const rawId = typeof articleOrId === "string" ? articleOrId : articleOrId.id;
  const cleanId = rawId.replace(/^\/+|\/+$/g, "");
  const matched = ARTICLES.find(
    (a) => a.id === cleanId || a.id.replace(/^art-/, "") === cleanId.replace(/^art-/, "")
  );
  return `/artykuly/${matched ? matched.id : cleanId}`;
}

/**
 * Returns the full canonical HTTPS URL for sharing a specific article.
 */
export function getArticleFullUrl(articleOrId: string | { id: string }): string {
  return `${SITE_ORIGIN}${getArticlePath(articleOrId)}`;
}

export interface RouteState {
  tab: "cover" | "journal" | "method" | "clinic" | "diagnose" | "account" | "shop" | "training" | "admin" | "legal" | "skin-infuzion" | "autorskie";
  therapySlug?: string;
  legalDoc?: LegalDocType;
  treatmentSlug?: string | null;
  articleSlug?: string | null;
  diagnoseSubTab?: "analyzer" | "barrierMap" | "plan";
  isBookingOpen?: boolean;
}

/**
 * Parses the current window.location.pathname (and legacy #/journal/ hashes) and returns the corresponding state.
 */
export function parseCurrentRoute(): RouteState {
  if (typeof window === "undefined") {
    return { tab: "cover" };
  }

  // Normalize path: lowercase and remove trailing slash
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const searchParams = new URLSearchParams(window.location.search);
  const bookingParam = searchParams.get("rezerwacja") || searchParams.get("booking");

  // 0. Dedicated Isolated Administrator / Staff Panel (Hidden from public navigation)
  if (
    path === "/admin" ||
    path === "/panel-administratora" ||
    path === "/panel-gabinetu" ||
    path === "/gabinet-admin" ||
    searchParams.get("admin") === "true" ||
    searchParams.get("panel") === "gabinet" ||
    (typeof window !== "undefined" && (window.location.hash.toLowerCase() === "#admin" || window.location.hash.toLowerCase() === "#panel-gabinetu"))
  ) {
    return { tab: "admin" };
  }

  // 0.1 Dedicated Standalone Legal & Policy Pages (Clean URLs for Facebook, Meta Ads, RODO, Terms)
  if (
    path === "/polityka-prywatnosci" ||
    path === "/prywatnosc" ||
    path === "/privacy" ||
    path === "/polityka-prywatnosci-i-rodo" ||
    path === "/polityka_prywatnosci"
  ) {
    return { tab: "legal", legalDoc: "privacy" };
  }
  if (
    path === "/rodo" ||
    path === "/klauzula-rodo" ||
    path === "/ochrona-danych" ||
    path === "/klauzula-informacyjna"
  ) {
    return { tab: "legal", legalDoc: "rodo" };
  }
  if (
    path === "/regulamin" ||
    path === "/regulamin-gabinetu" ||
    path === "/regulamin-i-bezpieczenstwo" ||
    path === "/terms" ||
    path === "/regulaminy"
  ) {
    return { tab: "legal", legalDoc: "terms" };
  }
  if (
    path === "/polityka-cookies" ||
    path === "/cookies" ||
    path === "/ciasteczka" ||
    path === "/cookie-policy"
  ) {
    return { tab: "legal", legalDoc: "cookies" };
  }

  // 0.2 Legacy hash article links (e.g. #/journal/art-slow-skin-philosophy)
  const rawHash = (window.location.hash || "").toLowerCase();
  if (
    rawHash.startsWith("#/journal/") ||
    rawHash.startsWith("#/artykuly/") ||
    rawHash.startsWith("#/artykul/")
  ) {
    const hashSlug = rawHash.replace(/^#\/(journal|artykuly|artykul)\//, "").replace(/\/+$/, "").trim();
    const matchedFromHash = ARTICLES.find(
      (a) => a.id === hashSlug || a.id.replace(/^art-/, "") === hashSlug.replace(/^art-/, "")
    );
    if (matchedFromHash) {
      return { tab: "journal", articleSlug: matchedFromHash.id };
    }
    return { tab: "journal" };
  }

  // 1. Root / Cover
  if (path === "/" || path === "/okladka" || path === "/home") {
    return { tab: "cover", isBookingOpen: bookingParam === "true" };
  }

  // 2. Specialized Knowledge Base & Educational Articles URLs (from Google Search Console / Baza Wiedzy)
  if (
    path === "/baza-wiedzy/jak-odbudowac-bariere-hydrolipidowa" ||
    path.includes("jak-odbudowac-bariere-hydrolipidowa")
  ) {
    return { tab: "journal", articleSlug: "art-hydrolipid-barrier" };
  }
  if (
    path === "/baza-wiedzy/skora-wrazliwa-reaktywna" ||
    path.includes("skora-wrazliwa-reaktywna")
  ) {
    return { tab: "journal", articleSlug: "art-slow-skin-philosophy" };
  }
  if (
    path === "/baza-wiedzy/neurolifting-dla-kogo" ||
    path.includes("neurolifting-dla-kogo")
  ) {
    return { tab: "journal", articleSlug: "art-neurobiology-skin" };
  }
  if (
    path === "/baza-wiedzy/jak-przygotowac-sie-do-wizyty" ||
    path.includes("jak-przygotowac-sie-do-wizyty") ||
    path === "/pierwsza-wizyta-diagnostyka-skory" ||
    path === "/pierwsza-wizyta"
  ) {
    return { tab: "clinic", treatmentSlug: "skin-readiness" };
  }
  if (path === "/baza-wiedzy" || path === "/edukacja") {
    return { tab: "journal" };
  }

  // 3. Treatments (Menu Zabiegowe, Monografie i kategorie problemowe)
  if (
    path === "/zabiegi" ||
    path === "/menu-zabiegowe" ||
    path === "/klinika" ||
    path === "/oferta" ||
    path === "/zabiegi-na-twarz"
  ) {
    return { tab: "clinic", isBookingOpen: bookingParam === "true" };
  }

  // Direct problem/therapy routes mapping to key treatments
  if (path === "/zabiegi-slow-aging" || path === "/slow-aging") {
    return { tab: "clinic", treatmentSlug: "lift-firm-therapy" };
  }
  if (path === "/odbudowa-bariery-hydrolipidowej") {
    return { tab: "clinic", treatmentSlug: "rosacea-calm-therapy" };
  }
  if (path === "/terapia-skory-wrazliwej-i-reaktywnej") {
    return { tab: "clinic", treatmentSlug: "couperose-therapy" };
  }
  if (path === "/cera-naczynkowa-rumien") {
    return { tab: "clinic", treatmentSlug: "couperose-therapy" };
  }
  if (path === "/neurolifting") {
    return { tab: "clinic", treatmentSlug: "neurolifting-nogier" };
  }
  if (path === "/meso-remodeling") {
    return { tab: "clinic", treatmentSlug: "skin-remodeling-therapy" };
  }
  if (path === "/hifu-lifting" || path === "/hifu") {
    return { tab: "clinic", treatmentSlug: "hifu-lifting" };
  }
  if (path === "/rf-microneedling") {
    return { tab: "clinic", treatmentSlug: "rf-microneedling" };
  }
  if (path === "/hydrogen-purification") {
    return { tab: "clinic", treatmentSlug: "hydrogen-purification" };
  }
  if (path === "/ceragem") {
    return { tab: "clinic", treatmentSlug: "ceragem-thermal-massage" };
  }
  if (path === "/pst") {
    return { tab: "clinic", treatmentSlug: "pst-signal-therapy" };
  }

  // Treatment Slugs: /zabiegi/[slug] or /zabieg/[slug]
  if (path.startsWith("/zabiegi/") || path.startsWith("/zabieg/")) {
    const slug = path.replace(/^\/(zabiegi|zabieg)\//, "").trim();
    return {
      tab: "clinic",
      treatmentSlug: slug,
      isBookingOpen: bookingParam === "true"
    };
  }

  // Direct match to treatment IDs (e.g. /acne-balance-therapy)
  const directTreatment = TREATMENTS.find(
    (t) => t.id === path.replace(/^\//, "")
  );
  if (directTreatment) {
    return {
      tab: "clinic",
      treatmentSlug: directTreatment.id,
      isBookingOpen: bookingParam === "true"
    };
  }

  // 4. Methodology & Philosophy
  if (
    path === "/metoda" ||
    path === "/metodologia" ||
    path === "/filozofia" ||
    path === "/o-nas" ||
    path === "/katarzyna-brzezinska" ||
    path === "/o-mnie"
  ) {
    return { tab: "method" };
  }

  // 5. Articles / Journal / Knowledge
  if (
    path === "/artykuly" ||
    path === "/magazyn" ||
    path === "/journal" ||
    path === "/wiedza"
  ) {
    return { tab: "journal" };
  }
  if (
    path.startsWith("/artykuly/") ||
    path.startsWith("/artykul/") ||
    path.startsWith("/magazyn/") ||
    path.startsWith("/baza-wiedzy/")
  ) {
    const slug = path.replace(/^\/(artykuly|artykul|magazyn|baza-wiedzy)\//, "").trim();
    // Try matching article by slug or prefix
    const article = ARTICLES.find(
      (a) => a.id === slug || a.id.replace(/^art-/, "") === slug.replace(/^art-/, "")
    );
    return {
      tab: "journal",
      articleSlug: article ? article.id : slug
    };
  }

  // Direct match to article IDs
  const directArticle = ARTICLES.find(
    (a) => a.id === path.replace(/^\//, "")
  );
  if (directArticle) {
    return {
      tab: "journal",
      articleSlug: directArticle.id
    };
  }

  // 6. Diagnostics
  if (path === "/diagnoza" || path === "/analizator" || path === "/diagnostyka") {
    return { tab: "diagnose", diagnoseSubTab: "analyzer" };
  }
  if (path === "/paszport-skory" || path === "/paszport" || path === "/mapa-bariery") {
    return { tab: "diagnose", diagnoseSubTab: "barrierMap" };
  }

  // 7. Shop & SKIN INFUZION™ Editorial Page
  if (path === base) return {tab:"autorskie"};
  const therapy = therapies.find(t=>path===base+"/"+t.slug);
  if (therapy) return {tab:"autorskie", therapySlug:therapy.slug};
  if (path === "/skin-infuzion") {
    return { tab: "skin-infuzion" };
  }
  if (path === "/sklep" || path === "/produkty" || path === "/kosmetyki") {
    return { tab: "shop" };
  }

  // 8. Training / Academy
  if (path === "/szkolenia" || path === "/akademia" || path === "/kursy") {
    return { tab: "training" };
  }

  // 9. Patient Account
  if (path === "/konto" || path === "/profil" || path === "/panel-pacjenta") {
    return { tab: "account" };
  }

  // 10. Direct Booking route
  if (path === "/rezerwacja" || path === "/umow-wizyte") {
    const zabieg = searchParams.get("zabieg");
    return {
      tab: zabieg ? "clinic" : "cover",
      treatmentSlug: zabieg,
      isBookingOpen: true
    };
  }

  // 11. Social Proof & Contact
  if (path === "/opinie" || path === "/rekomendacje") {
    return { tab: "cover" };
  }
  if (path === "/kontakt") {
    return { tab: "cover" };
  }

  // Default fallback
  return { tab: "cover" };
}

/**
 * Returns the canonical URL path for a given app state.
 */
export function getPathForRoute(state: RouteState): string {
  if (state.treatmentSlug) {
    return `/zabiegi/${state.treatmentSlug}`;
  }
  if (state.articleSlug) {
    return `/artykuly/${state.articleSlug}`;
  }
  if (state.tab === "clinic") {
    return "/zabiegi";
  }
  if (state.tab === "method") {
    return "/metodologia";
  }
  if (state.tab === "journal") {
    return "/artykuly";
  }
  if (state.tab === "diagnose") {
    return state.diagnoseSubTab === "barrierMap" ? "/paszport-skory" : "/diagnoza";
  }
  if (state.tab === "autorskie") return therapyMeta(state.therapySlug).path;
  if (state.tab === "skin-infuzion") {
    return SKIN_INFUZION_SEO.path;
  }
  if (state.tab === "shop") {
    return "/sklep";
  }
  if (state.tab === "training") {
    return "/szkolenia";
  }
  if (state.tab === "account") {
    return "/konto";
  }
  if (state.tab === "legal") {
    if (state.legalDoc === "rodo") return "/rodo";
    if (state.legalDoc === "terms") return "/regulamin";
    if (state.legalDoc === "cookies") return "/polityka-cookies";
    return "/polityka-prywatnosci";
  }
  if (state.tab === "admin") {
    return "/admin";
  }
  return "/";
}

/**
 * Updates browser history and SEO metadata.
 */
export function syncRoute(
  state: RouteState,
  options?: {
    replace?: boolean;
    title?: string;
    description?: string;
    image?: string;
  }
) {
  if (typeof window === "undefined") return;

  const targetPath = getPathForRoute(state);
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const hasLegacyJournalHash =
    window.location.hash.toLowerCase().startsWith("#/journal") ||
    window.location.hash.toLowerCase().startsWith("#/artykul");

  // Only push or replace if path is different (normalized) or stale hash needs removal
  if (targetPath !== currentPath || hasLegacyJournalHash) {
    if (options?.replace || hasLegacyJournalHash) {
      window.history.replaceState({ ...state }, "", targetPath);
    } else {
      window.history.pushState({ ...state }, "", targetPath);
    }
  }

  // Dynamic SEO meta tags update
  updateSeoTags(state, options);
}

/**
 * Dynamically updates document title, meta description, canonical link, and OpenGraph tags
 */
export function getRouteMetadata(
  state: RouteState,
  custom?: { title?: string; description?: string; image?: string }
) {
  let pageTitle = "Instytut Zdrowej Skóry Slow Skin Concept — Biologiczna Terapia Skóry Jelcz-Laskowice";
  let pageDesc = "Instytut Zdrowej Skóry Slow Skin Concept w Jelczu-Laskowicach (k. Wrocławia). Biologiczna terapia skóry, odbudowa bariery hydrolipidowej i autorski Neurolifting.";
  let ogImage = `${SITE_ORIGIN}/og-termolifting-rf-1200x630.jpg`;
  let ogType = "website";
  let ogImageAlt = "Termolifting mikroigłowy RF — Instytut Zdrowej Skóry Slow Skin Concept";
  const canonicalUrl = `${SITE_ORIGIN}${getPathForRoute(state)}`;

  // Find details if treatment or article
  if (state.treatmentSlug) {
    const t = TREATMENTS.find((item) => item.id === state.treatmentSlug);
    if (t) {
      pageTitle = `${t.title} — Monografia Zabiegu | Slow Skin Concept Jelcz-Laskowice`;
      pageDesc = `${t.title} (${t.subtitle || "Terapia Bionomiczna"}). ${t.focus || t.description.slice(0, 150)}... Czas: ${t.duration}, Cena: ${t.price}.`;
      if (t.id === "skin-readiness") pageDesc = skinReadinessVariantMeta;
      ogImageAlt = `${t.title} — Instytut Zdrowej Skóry Slow Skin Concept`;
      if (t.image) {
        ogImage = t.image.startsWith("http") ? t.image : `${SITE_ORIGIN}${t.image}`;
      }
    }
  } else if (state.articleSlug) {
    const a = ARTICLES.find((item) => item.id === state.articleSlug);
    if (a) {
      ogType = "article";
      pageTitle = `${a.title} | Magazyn Wiedzy o Skórze Slow Skin Concept`;
      pageDesc = `${a.lead || a.title}. Artykuł autorstwa ${a.author}.`;
      if (a.id === seriesGuide.id) { pageTitle = seriesGuide.title; pageDesc = seriesGuide.description; }
      if (a.id === acneGuide.id) { pageTitle = acneGuide.title; pageDesc = acneGuide.description; }
      if (a.id === retinolGuide.id) { pageTitle = retinolGuide.title; pageDesc = retinolGuide.description; }
      if (a.id === filamentsGuide.id) { pageTitle = filamentsGuide.title; pageDesc = filamentsGuide.description; }
      ogImageAlt = a.title;
      if (a.image) {
        ogImage = a.image.startsWith("http") ? a.image : `${SITE_ORIGIN}${a.image}`;
      }
    }
  } else {
    switch (state.tab) {
      case "admin":
        pageTitle = "Panel Administracyjny Gabinetu | Slow Skin Concept";
        pageDesc = "System zarządzania kartami klientów Slow Skin Concept.";
        break;
      case "clinic":
        pageTitle = "Katalog Zabiegów i Pielęgnacji Skóry | Slow Skin Concept Jelcz-Laskowice";
        pageDesc = "Kompleksowe menu zabiegowe: Acne Balance, Meso Remodeling, PST, Ceragem, Neurolifting, Sonaris Pro, Karboksyterapia i Peelingi Węglowe.";
        break;
      case "method":
        pageTitle = "Autorska Metoda Pracy i Filozofia Slow Skin | Instytut Jelcz-Laskowice";
        pageDesc = "Filozofia łagodnej odbudowy skóry bez agresywnych uszkodzeń. Świadoma pielęgnacja, wsparcie bariery naskórkowej i równowaga.";
        break;
      case "journal":
        pageTitle = "Magazyn Wiedzy i Artykuły o Skórze | Slow Skin Concept";
        pageDesc = "Praktyczne artykuły i poradniki o pielęgnacji skóry, wpływie stresu na cerę, barierze hydrolipidowej i codziennych rytuałach.";
        break;
      case "diagnose":
        pageTitle = "Analiza Potrzeb Skóry i Paszport Skóry | Slow Skin Concept";
        pageDesc = "Interaktywny analizator potrzeb skóry, mapa kondycji bariery hydrolipidowej oraz indywidualny plan pielęgnacji.";
        break;
      case "autorskie": {
        const meta = therapyMeta(state.therapySlug);
        pageTitle = meta.title;
        pageDesc = meta.description;
        ogImage = SITE_ORIGIN + meta.image;
        ogImageAlt = meta.title;
        break;
      }
      case "skin-infuzion":
        ogType = "article";
        pageTitle = SKIN_INFUZION_SEO.title;
        pageDesc = SKIN_INFUZION_SEO.description;
        ogImage = `${SITE_ORIGIN}${SKIN_INFUZION_SEO.image}`;
        ogImageAlt = SKIN_INFUZION_SEO.imageAlt;
        break;
      case "shop":
        pageTitle = "Sklep Kosmetologiczny Slow Skin Concept";
        pageDesc = "Wyselekcjonowane kosmetyki pielęgnacyjne wolne od substancji drażniących, syntetycznych zapachów i parabenów.";
        break;
      case "training":
        pageTitle = "Akademia i Szkolenia Kosmetologiczne | Slow Skin Concept";
        pageDesc = "Praktyczne programy i warsztaty dla kosmetologów oraz specjalistów pielęgnacji skóry.";
        break;
      case "account":
        pageTitle = "Panel Klienta i Paszport Skóry | Slow Skin Concept";
        pageDesc = "Zarządzaj swoimi wizytami, historią zabiegów i indywidualnym planem pielęgnacji domowej.";
        break;
      case "legal":
        if (state.legalDoc === "rodo") {
          pageTitle = "Klauzula Informacyjna RODO i Prawa Klienta | Slow Skin Concept Jelcz-Laskowice";
          pageDesc = "Szczegółowa klauzula informacyjna RODO (art. 13 i 14) dla klientów Slow Skin Concept w Jelczu-Laskowicach.";
        } else if (state.legalDoc === "terms") {
          pageTitle = "Regulamin Świadczenia Usług i Bezpieczeństwo | Slow Skin Concept";
          pageDesc = "Regulamin rezerwacji terminów, konsultacji przedzabiegowych oraz standardy opieki Slow Skin Concept.";
        } else if (state.legalDoc === "cookies") {
          pageTitle = "Polityka Plików Cookies i Podobnych Technologii | Slow Skin Concept";
          pageDesc = "Informacje o wykorzystaniu plików cookies oraz technologii analitycznych i reklamowych Meta Pixel w serwisie Slow Skin Concept.";
        } else {
          pageTitle = "Polityka Prywatności i Ochrona Danych Osobowych | Slow Skin Concept Jelcz-Laskowice";
          pageDesc = "Oficjalna polityka prywatności i ochrony danych osobowych Instytutu Slow Skin Concept, zgodna z RODO i wytycznymi reklamowymi Meta Platforms.";
        }
        break;
      default:
        break;
    }
  }

  // Override if custom passed
  if (custom?.title) pageTitle = custom.title;
  if (custom?.description) pageDesc = custom.description;
  if (custom?.image) ogImage = custom.image;

  return { pageTitle, pageDesc, ogImage, ogType, ogImageAlt, canonicalUrl };
}

export function updateSeoTags(
  state: RouteState,
  custom?: { title?: string; description?: string; image?: string }
) {
  if (typeof document === "undefined") return;
  const { pageTitle, pageDesc, ogImage, ogType, ogImageAlt, canonicalUrl } = getRouteMetadata(state, custom);

  // Set robots meta tag - ensure admin is NEVER indexed
  let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
  if (!robotsMeta) {
    robotsMeta = document.createElement("meta");
    robotsMeta.name = "robots";
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.content = state.tab === "admin" ? "noindex, nofollow, noarchive" : "index, follow, max-image-preview:large";

  // Set document title
  document.title = pageTitle;

  // Keep the new editorial article distinct from the site-wide author metadata.
  const authorMeta = document.querySelector('meta[name="author"]');
  if (state.articleSlug === retinolGuide.id || state.articleSlug === filamentsGuide.id) {
    authorMeta?.setAttribute("content", "Redakcja Slow Skin Concept");
  } else if (authorMeta?.getAttribute("content") === "Redakcja Slow Skin Concept") {
    authorMeta.setAttribute("content", "Katarzyna Brzezińska — Instytut Zdrowej Skóry Slow Skin Concept");
  }

  // Article schema belongs to this editorial article only.
  let articleSchema = document.getElementById("filaments-article-schema");
  if (state.articleSlug === filamentsGuide.id) {
    if (!articleSchema) { articleSchema = document.createElement("script"); articleSchema.id="filaments-article-schema"; articleSchema.setAttribute("type","application/ld+json"); document.head.appendChild(articleSchema); }
    articleSchema.textContent = JSON.stringify(filamentsArticleSchema);
  } else { articleSchema?.remove(); }

  // Set meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.setAttribute("name", "description");
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute("content", pageDesc);

  // Set canonical URL
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);

  // Set OpenGraph & Twitter tags
  const setMeta = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("property", property);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta("og:type", ogType);
  setMeta("og:title", pageTitle);
  setMeta("og:description", pageDesc);
  setMeta("og:url", canonicalUrl);
  setMeta("og:image", ogImage);
  setMeta("og:image:secure_url", ogImage);
  setMeta("og:image:alt", ogImageAlt);
  setMeta("twitter:url", canonicalUrl);
  setMeta("twitter:title", pageTitle);
  setMeta("twitter:description", pageDesc);
  setMeta("twitter:image", ogImage);
}
