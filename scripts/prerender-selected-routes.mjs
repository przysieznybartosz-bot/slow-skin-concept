import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer} from 'vite';

// Use the same public views and SEO calculation as the browser.
// The generated content is replaced by the existing client entry on hydration.
const routes = [
  [{tab:'clinic'}, 'Zabiegi i terapie dopasowane do biologicznej gotowości skóry'],
  [{tab:'method'}, 'Slow Skin Concept'],
  [{tab:'journal'}, 'Ekspercki Magazyn Slow Skin'],
];

const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base = await fs.readFile('dist/index.html','utf8');
if (!base.includes('<div id="root"></div>')) throw Error('Static route root placeholder missing');
const originalFetch = globalThis.fetch;
globalThis.fetch = async () => { throw Error('The build-time public view must not make network requests'); };
const server = await createServer({appType:'custom',server:{middlewareMode:true,watch:null,ws:false}});
try {
  const {default: App} = await server.ssrLoadModule('/src/App.tsx');
  const {getRouteMetadata} = await server.ssrLoadModule('/src/utils/router.ts');
  const {TREATMENTS,ARTICLES} = await server.ssrLoadModule('/src/data.ts');
  const {seriesGuide} = await server.ssrLoadModule('/src/seriesGuide.ts');
  const {acneGuide} = await server.ssrLoadModule('/src/acneGuide.ts');
  const {retinolGuide} = await server.ssrLoadModule('/src/retinolGuide.ts');
  const {filamentsGuide} = await server.ssrLoadModule('/src/filamentsGuide.ts');
  const sitemap = await fs.readFile('public/sitemap.xml','utf8');
  const sitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/slow-skin-concept\.pl(\/zabiegi\/[^<]+)<\/loc>/g)].map(([,route])=>route);
  const {rewrites} = JSON.parse(await fs.readFile('vercel.json','utf8'));
  const detailRoutes = TREATMENTS.map(t => [ {tab:'clinic',treatmentSlug:t.id}, t.title ]);
  const expectedPaths = detailRoutes.map(([state]) => new URL(getRouteMetadata(state).canonicalUrl).pathname);
  if (new Set(expectedPaths).size !== expectedPaths.length || new Set(sitemapRoutes).size !== sitemapRoutes.length ||
      expectedPaths.length !== sitemapRoutes.length ||
      expectedPaths.some(route => !sitemapRoutes.includes(route) ||
        rewrites.filter(rule => rule.source === route && rule.destination === route+'.html').length !== 1)) {
    throw Error('Public clinic catalogue, sitemap and exact static rewrites must match');
  }
  // The eight legacy article pages already have article-specific metadata from
  // generate-article-pages. Add their full public reader markup without replacing
  // those metadata tags or the previously prerendered series article.
  const articleRoutes = ARTICLES.filter(a => a.id !== seriesGuide.id).map(a => [{tab:'journal',articleSlug:a.id},a.title]);
  const articleSitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/slow-skin-concept\.pl(\/artykuly\/[^<]+)<\/loc>/g)].map(([,route])=>route)
      .filter(route=>route !== '/artykuly/'+seriesGuide.id);
  const articlePaths = articleRoutes.map(([state]) => new URL(getRouteMetadata(state).canonicalUrl).pathname);
  if (articlePaths.length !== 11 || new Set(articlePaths).size !== articlePaths.length ||
      articleSitemapRoutes.length !== articlePaths.length || new Set(articleSitemapRoutes).size !== articleSitemapRoutes.length ||
      articlePaths.some(route => !articleSitemapRoutes.includes(route) ||
        rewrites.filter(rule => rule.source === route && rule.destination === route+'.html').length !== 1)) {
    throw Error('Legacy articles, sitemap and canonical static rewrites must match');
  }
  // Resolve only the lazy views reached by this public allowlist. The browser
  // keeps using the existing lazy chunks; the static pass needs complete markup.
  const staticViews = {
    TreatmentFAQ: (await server.ssrLoadModule('/src/components/TreatmentFAQ.tsx')).default,
    FacialTreatmentsPage: (await server.ssrLoadModule('/src/components/FacialTreatmentsPage.tsx')).FacialTreatmentsPage,
    MethodPage: (await server.ssrLoadModule('/src/components/MethodPage.tsx')).MethodPage,
  };


  for (const [staticRoute, expectedHeading] of [...routes,...detailRoutes,...articleRoutes]) {
    const m = getRouteMetadata(staticRoute);
    const routePath = new URL(m.canonicalUrl).pathname;
    const rendered = renderToStaticMarkup(React.createElement(App,{staticRoute,staticViews}));
    let content = rendered.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0];
    const heading = content?.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").trim();
    if(heading!==expectedHeading||!/<h1\b/.test(content)||/<(?:\/?script|template)\b/.test(content)) throw Error('Public main did not render: '+routePath);
    // Keep the content visible before JS starts; only remove Motion’s exact entrance style.
    content=content.replace(/ style="opacity:0;transform:(?:translateY\(-?[\d.]+px\)|scale\([\d.]+\))(?: scale\([\d.]+\))?"/g,'');
    if(content.includes('style="opacity:0;transform:')) throw Error('Unexpected invisible motion content: '+routePath);
    if(staticRoute.articleSlug) {
      // The exact source article must be present in raw HTML, with one H1 and
      // actionable, canonical links rather than legacy relative placeholders.
      if ((content.match(/<h1\b/g)||[]).length!==1 || !content.includes('id="article-reader-pane"') ||
          (staticRoute.articleSlug===filamentsGuide.id
            ? (!content.includes('href="https://slow-skin-concept.pl/zabiegi/skin-readiness"') || !content.includes('id="roznica"') || !content.includes('id="faq"') || !content.includes('<table') || !content.includes(filamentsGuide.notice))
            : staticRoute.articleSlug===retinolGuide.id
            ? (!content.includes('href="https://slow-skin-concept.pl/zabiegi/skin-readiness"') ||
               !content.includes('href="#lista-przed-wizyta"') || !content.includes('id="lista-przed-wizyta"') ||
               !content.includes('id="pierwsza-wizyta"') || !content.includes('Leków przepisanych przez lekarza nie odstawiaj samodzielnie.'))
            : staticRoute.articleSlug===acneGuide.id
            ? (!content.includes('href="https://slow-skin-concept.pl/zabiegi/skin-readiness"') ||
               !content.includes('href="#trzy-rodzaje-sladow"') || !content.includes('id="trzy-rodzaje-sladow"'))
            : (!content.includes('href="/diagnoza"') || !content.includes('href="/zabiegi/skin-readiness"'))) ||
          content.includes('href="rezerwacja-online"') || content.includes('href="ai-analiza"')) {
        throw Error('Legacy article reader incomplete: '+routePath);
      }
      const filename=path.join('dist',routePath.slice(1)+'.html');
      const articleBase=await fs.readFile(filename,'utf8');
      if(!articleBase.includes('<div id="root"></div>') ||
          !articleBase.includes('rel="canonical" id="canonical-url" href="'+m.canonicalUrl+'"')) {
        throw Error('Existing article template missing expected root or canonical: '+routePath);
      }
      const articleHtml=articleBase.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i,'$1')
        .replace('<div id="root"></div>',()=>'<div id="root">'+content+'</div>');
      if(!articleHtml.includes(content)||/<body\b[^>]*>[\s\S]*?<noscript>/i.test(articleHtml)) throw Error('Article root or fallback incorrect: '+routePath);
      await fs.writeFile(filename,articleHtml,'utf8');
      console.log('[prerender-selected-routes]',routePath,content.length);
      continue;
    }
    const tags={description:m.pageDesc,'og:type':m.ogType,'og:title':m.pageTitle,'og:description':m.pageDesc,'og:url':m.canonicalUrl,'og:image':m.ogImage,'og:image:secure_url':m.ogImage,'og:image:alt':m.ogImageAlt,'twitter:title':m.pageTitle,'twitter:description':m.pageDesc,'twitter:url':m.canonicalUrl,'twitter:image':m.ogImage};
    const html=base.replace(/(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/i,'$1')
      .replace(/<title>[\s\S]*?<\/title>/i,()=>'<title>'+escape(m.pageTitle)+'</title>')
      .replace(/(<link rel="canonical" id="canonical-url" href=")[^"]+/i,(_,prefix)=>prefix+escape(m.canonicalUrl))
      .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]*/g,(whole,prefix,key)=>Object.hasOwn(tags,key)?prefix+escape(tags[key]):whole)
      .replace('<div id="root"></div>',()=>'<div id="root">'+content+'</div>');
    if(!html.includes('rel="canonical" id="canonical-url" href="'+m.canonicalUrl+'"')||!html.includes(content)) throw Error('Canonical or main missing: '+routePath);
    const filename=path.join('dist',routePath.slice(1)+'.html');
    await fs.mkdir(path.dirname(filename),{recursive:true});
    await fs.writeFile(filename,html,'utf8');
    console.log('[prerender-selected-routes]',routePath,content.length);
  }
} finally {
  globalThis.fetch=originalFetch;
  await server.close();
}
