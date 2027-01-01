import { seriesGuide } from "../src/seriesGuide";
import { acneGuide } from "../src/acneGuide";
import { retinolGuide } from "../src/retinolGuide";
import { filamentsGuide, filamentsArticleSchema } from "../src/filamentsGuide";
import { SkinReadinessVariants, skinReadinessVariantMeta } from "../src/components/SkinReadinessVariants";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Autorskie from "../src/components/Autorskie";
import { therapies, therapyMeta } from "../src/autorskieMeta";
import fs from "fs";
import path from "path";
import { ARTICLES, TREATMENTS } from "../src/data";
import { SKIN_INFUZION_ARTICLE, SKIN_INFUZION_SEO } from "../src/skinInfuzionContent";

const SITE_ORIGIN = "https://slow-skin-concept.pl";

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getJpegDimensions(filePath: string): { width: number; height: number } | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const buf = fs.readFileSync(filePath);
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
    let offset = 2;
    while (offset + 4 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      offset += 2;
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        continue;
      }
      if (offset + 2 > buf.length) break;
      const segLength = buf.readUInt16BE(offset);
      if (
        marker === 0xc0 ||
        marker === 0xc1 ||
        marker === 0xc2 ||
        marker === 0xc3 ||
        marker === 0xc5 ||
        marker === 0xc6 ||
        marker === 0xc7 ||
        marker === 0xc9 ||
        marker === 0xca ||
        marker === 0xcb ||
        marker === 0xcd ||
        marker === 0xce ||
        marker === 0xcf
      ) {
        if (offset + 7 <= buf.length) {
          const height = buf.readUInt16BE(offset + 3);
          const width = buf.readUInt16BE(offset + 5);
          return { width, height };
        }
      }
      offset += segLength;
    }
  } catch {
    return null;
  }
  return null;
}

function replaceMetaProperty(html: string, property: string, newContent: string): string {
  const safe = escapeHtmlAttr(newContent);
  const regex = new RegExp(`(<meta\\s+property="${property}"\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(regex, `$1${safe}$2`);
}

function replaceMetaName(html: string, name: string, newContent: string): string {
  const safe = escapeHtmlAttr(newContent);
  const regex = new RegExp(`(<meta\\s+name="${name}"\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(regex, `$1${safe}$2`);
}

function main() {
  const distDir = path.join(process.cwd(), "dist");
  const baseIndexPath = path.join(distDir, "index.html");

  if (!fs.existsSync(baseIndexPath)) {
    throw new Error(`Missing ${baseIndexPath}. Run vite build first.`);
  }

  const baseHtml = fs.readFileSync(baseIndexPath, "utf-8");
  const outDir = path.join(distDir, "artykuly");
  fs.mkdirSync(outDir, { recursive: true });

  
  function putTreatmentPage(route: string, title: string, desc: string, body: string) {
    const canonical = SITE_ORIGIN + route;
    let html = baseHtml.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i,"$1");
    html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>"+escapeHtmlText(title)+"</title>")
      .replace(/(<link\s+rel="canonical"\s+id="canonical-url"\s+href=")[^"]*"/i, '$1'+canonical+'"')
      .replace('<div id="root"></div>',()=>'<div id="root"><main class="mx-auto max-w-5xl space-y-5 px-4 py-8">'+body+'</main></div>');
    html=replaceMetaName(html,"description",desc);
    for(const [key,value] of Object.entries({title,description:desc,url:canonical})) {
      html=replaceMetaProperty(html,"og:"+key,value);
      html=replaceMetaName(html,"twitter:"+key,value);
    }
    const filename=path.join(distDir,route.slice(1)+".html");
    fs.mkdirSync(path.dirname(filename),{recursive:true});
    fs.writeFileSync(filename,html,"utf8");
  }
  putTreatmentPage("/zabiegi","Katalog Zabiegów i Pielęgnacji Skóry | Slow Skin Concept Jelcz-Laskowice",
    "Kompleksowe menu zabiegowe: Acne Balance, Meso Remodeling, PST, Ceragem, Neurolifting, Sonaris Pro, Karboksyterapia i Peelingi Węglowe.",
    '<h1 class="font-serif text-4xl">Katalog zabiegów i pielęgnacji skóry</h1><p>Instytut Zdrowej Skóry Slow Skin Concept, Jelcz-Laskowice.</p><ul class="grid gap-3 md:grid-cols-2">'+
      TREATMENTS.map(t=>'<li class="border border-luxury-sand p-3"><a class="underline" href="/zabiegi/'+encodeURIComponent(t.id)+'">'+escapeHtmlText(t.title)+'</a></li>').join("")+'</ul>');
  const readiness = TREATMENTS.find(t=>t.id==="skin-readiness");
  if(!readiness) throw new Error("Missing Skin Readiness treatment");
  putTreatmentPage("/zabiegi/skin-readiness",readiness.title+" — Monografia Zabiegu | Slow Skin Concept Jelcz-Laskowice",skinReadinessVariantMeta,
    '<h1 class="font-serif text-4xl">'+escapeHtmlText(readiness.title)+'</h1><p>'+escapeHtmlText(readiness.description)+'</p>'+
    renderToStaticMarkup(React.createElement(SkinReadinessVariants))+'<p><a class="underline" href="/zabiegi">Zobacz pozostałe zabiegi</a></p>');

  for (const article of ARTICLES) {
    const canonicalUrl = `${SITE_ORIGIN}/artykuly/${article.id}`;
    const pageTitle = article.id === filamentsGuide.id ? filamentsGuide.title : article.id === retinolGuide.id ? retinolGuide.title : article.id === acneGuide.id ? acneGuide.title : article.id === seriesGuide.id ? seriesGuide.title : `${article.title} | Magazyn Wiedzy Bionomicznej Slow Skin Concept`;
    const rawDesc = `${article.lead || article.title} — ${article.author}, Instytut Zdrowej Skóry Slow Skin Concept.`;
    const pageDesc = article.id === filamentsGuide.id ? filamentsGuide.description : article.id === retinolGuide.id ? retinolGuide.description : article.id === acneGuide.id ? acneGuide.description : article.id === seriesGuide.id ? seriesGuide.description : rawDesc.length > 260 ? `${rawDesc.slice(0, 257).trim()}...` : rawDesc;

    let imageRel = article.image || "/og-termolifting-rf-1200x630.jpg";
    if (imageRel.endsWith(".webp")) {
      const jpgCandidate = imageRel.replace(/\.webp$/i, ".jpg");
      if (fs.existsSync(path.join(process.cwd(), jpgCandidate.replace(/^\//, "")))) {
        imageRel = jpgCandidate;
      }
    }
    const ogImage = imageRel.startsWith("http") ? imageRel : `${SITE_ORIGIN}${imageRel}`;
    const localImgPath = path.join(process.cwd(), imageRel.replace(/^\//, ""));
    const dims = getJpegDimensions(localImgPath);
    const width = dims ? String(dims.width) : "1376";
    const height = dims ? String(dims.height) : "768";
    const imageType = imageRel.endsWith(".png")
      ? "image/png"
      : imageRel.endsWith(".webp")
        ? "image/webp"
        : "image/jpeg";

    let html = baseHtml;

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(pageTitle)}</title>`);
    html = replaceMetaName(html, "description", pageDesc);
    if (article.id === retinolGuide.id || article.id === filamentsGuide.id) html = replaceMetaName(html, "author", article.author);
    if (article.id === filamentsGuide.id) html = html.replace("</head>",()=>`<script id="filaments-article-schema" type="application/ld+json">${JSON.stringify(filamentsArticleSchema)}</script></head>`);
    html = html.replace(
      /(<link\s+rel="canonical"\s+id="canonical-url"\s+href=")[^"]*("\s*\/?>)/i,
      `$1${escapeHtmlAttr(canonicalUrl)}$2`
    );

    html = replaceMetaProperty(html, "og:type", "article");
    html = replaceMetaProperty(html, "og:url", canonicalUrl);
    html = replaceMetaProperty(html, "og:title", pageTitle);
    html = replaceMetaProperty(html, "og:description", pageDesc);
    html = replaceMetaProperty(html, "og:image", ogImage);
    html = replaceMetaProperty(html, "og:image:secure_url", ogImage);
    html = replaceMetaProperty(html, "og:image:type", imageType);
    html = replaceMetaProperty(html, "og:image:width", width);
    html = replaceMetaProperty(html, "og:image:height", height);
    html = replaceMetaProperty(html, "og:image:alt", article.title);

    html = replaceMetaName(html, "twitter:url", canonicalUrl);
    html = replaceMetaName(html, "twitter:title", pageTitle);
    html = replaceMetaName(html, "twitter:description", pageDesc);
    html = replaceMetaName(html, "twitter:image", ogImage);

    if(article.id===seriesGuide.id){
      html=html.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i,"$1")
        .replace('<div id="root"></div>',()=>'<div id="root"><main class="mx-auto max-w-4xl px-4 py-8"><article class="space-y-5"><h1 class="font-serif text-4xl">'+escapeHtmlText(seriesGuide.heading)+'</h1><p class="ai-editorial-note">Materiał opracowany przy wsparciu AI.</p>'+seriesGuide.body+'</article></main></div>');
    }
    const outPath = path.join(outDir, `${article.id}.html`);
    fs.writeFileSync(outPath, html, "utf-8");
  }

  console.log(`[generate-article-pages] Generated ${ARTICLES.length} static article HTML pages in dist/artykuly/`);

  fs.mkdirSync(path.join(distDir, "autorskie-zabiegi"), {recursive:true});
  for (const slug of [undefined, ...therapies.map(t=>t.slug)]) {
    const meta = therapyMeta(slug);
    const canonical = SITE_ORIGIN + meta.path;
    const body = renderToStaticMarkup(React.createElement(Autorskie,{slug}));
    let html = baseHtml.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i, "$1")
      .replace(/<title>[\s\S]*?<\/title>/i, "<title>"+escapeHtmlText(meta.title)+"</title>")
      .replace(/(<link\s+rel="canonical"\s+id="canonical-url"\s+href=")[^"]*"/i, '$1'+canonical+'"')
      .replace('<div id="root"></div>',()=>'<div id="root"><main class="max-w-7xl mx-auto px-4 py-10">'+body+'</main></div>');
    html=replaceMetaName(html,"description",meta.description);
    for(const [key,value] of Object.entries({title:meta.title,description:meta.description,url:canonical,image:SITE_ORIGIN+meta.image})){
      html=replaceMetaProperty(html,"og:"+key,value);
      html=replaceMetaName(html,"twitter:"+key,value);
    }
    html=replaceMetaProperty(html,"og:image:alt",meta.title);
    fs.writeFileSync(path.join(distDir,meta.path.slice(1)+".html"),html,"utf8");
  }

  // Prerender canonical /skin-infuzion page with full readable initial HTML and exact SEO metadata
  const ogSkinInfuzionImage = `${SITE_ORIGIN}${SKIN_INFUZION_SEO.image}`;
  let skinHtml = baseHtml.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i, "$1");
  skinHtml = skinHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(SKIN_INFUZION_SEO.title)}</title>`);
  skinHtml = replaceMetaName(skinHtml, "description", SKIN_INFUZION_SEO.description);
  skinHtml = skinHtml.replace(
    /(<link\s+rel="canonical"\s+id="canonical-url"\s+href=")[^"]*("\s*\/?>)/i,
    `$1${escapeHtmlAttr(SKIN_INFUZION_SEO.canonicalUrl)}$2`
  );
  skinHtml = replaceMetaProperty(skinHtml, "og:type", "article");
  skinHtml = replaceMetaProperty(skinHtml, "og:url", SKIN_INFUZION_SEO.canonicalUrl);
  skinHtml = replaceMetaProperty(skinHtml, "og:title", SKIN_INFUZION_SEO.title);
  skinHtml = replaceMetaProperty(skinHtml, "og:description", SKIN_INFUZION_SEO.description);
  skinHtml = replaceMetaProperty(skinHtml, "og:image", ogSkinInfuzionImage);
  skinHtml = replaceMetaProperty(skinHtml, "og:image:secure_url", ogSkinInfuzionImage);
  skinHtml = replaceMetaProperty(skinHtml, "og:image:type", "image/webp");
  skinHtml = replaceMetaProperty(skinHtml, "og:image:width", String(SKIN_INFUZION_SEO.imageWidth));
  skinHtml = replaceMetaProperty(skinHtml, "og:image:height", String(SKIN_INFUZION_SEO.imageHeight));
  skinHtml = replaceMetaProperty(skinHtml, "og:image:alt", SKIN_INFUZION_SEO.imageAlt);
  skinHtml = replaceMetaName(skinHtml, "twitter:url", SKIN_INFUZION_SEO.canonicalUrl);
  skinHtml = replaceMetaName(skinHtml, "twitter:title", SKIN_INFUZION_SEO.title);
  skinHtml = replaceMetaName(skinHtml, "twitter:description", SKIN_INFUZION_SEO.description);
  skinHtml = replaceMetaName(skinHtml, "twitter:image", ogSkinInfuzionImage);

  const initialArticleHtml = [
    `<main style="max-width:64rem;margin:0 auto;padding:2rem 1rem;color:#04251f;background:#fbfaf6">`,
    `<article id="skin-infuzion-article">`,
    `<h1>${escapeHtmlText(SKIN_INFUZION_ARTICLE.h1)}</h1>`,
    `<p>${escapeHtmlText(SKIN_INFUZION_ARTICLE.lead)}</p>`,
    ...SKIN_INFUZION_ARTICLE.introParagraphs.map((p) => `<p>${escapeHtmlText(p)}</p>`),
    `<h2>${escapeHtmlText(SKIN_INFUZION_ARTICLE.experienceHeading)}</h2>`,
    ...SKIN_INFUZION_ARTICLE.experienceParagraphs.map((p) => `<p>${escapeHtmlText(p)}</p>`),
    `<h2>${escapeHtmlText(SKIN_INFUZION_ARTICLE.duetHeading)}</h2>`,
    ...SKIN_INFUZION_ARTICLE.products.map(
      (p) => `<h3>${escapeHtmlText(p.name)}</h3><p>${escapeHtmlText(p.description)}</p>`
    ),
    `<p>${escapeHtmlText(SKIN_INFUZION_ARTICLE.duetSummary)}</p>`,
    `<h2>${escapeHtmlText(SKIN_INFUZION_ARTICLE.regulationHeading)}</h2>`,
    ...SKIN_INFUZION_ARTICLE.regulationParagraphs.map((p) => `<p>${escapeHtmlText(p)}</p>`),
    `<p>${escapeHtmlText(SKIN_INFUZION_ARTICLE.closingLine)}</p>`,
    `<footer><p>${escapeHtmlText(SKIN_INFUZION_ARTICLE.authorName)}</p><p>${escapeHtmlText(SKIN_INFUZION_ARTICLE.authorBio)}</p></footer>`,
    `</article>`,
    `<aside aria-label="Wyniki badań i źródła"><p>W ankiecie dotyczącej RESET FOAM 15 osób oceniało oczyszczanie i komfort stosowania pianki. W osobnym badaniu BALANCE CREAM 21 osób przez 14 dni stosowało krem i oceniało m.in. odczuwane nawilżenie oraz komfort skóry. Są to samooceny uczestników, a nie wyniki pomiarów klinicznych. Wyniki każdego badania dotyczą wyłącznie ocenianego produktu. Wyniki badań, składy oraz oceny użytkowników obu produktów znajdziesz na stronie <a href="https://slow-skin.shop/zrodla-i-badania" target="_blank" rel="noopener noreferrer">slow-skin.shop/zrodla-i-badania</a>.</p></aside>`,
    `</main>`,
  ].join("\n");

  skinHtml = skinHtml.replace('<div id="root"></div>', `<div id="root">${initialArticleHtml}</div>`);
  fs.writeFileSync(path.join(distDir, "skin-infuzion.html"), skinHtml, "utf-8");
  console.log("[generate-article-pages] Generated static /skin-infuzion HTML page at dist/skin-infuzion.html");
}

main();
