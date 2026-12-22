import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer} from 'vite';

// Use the same public views and SEO calculation as the browser.
// The generated content is replaced by the existing client entry on hydration.
const routes = [
  [{tab:'clinic'}, 'Zabiegi i terapie dopasowane do biologicznej gotowości skóry'],
  [{tab:'clinic', treatmentSlug:'skin-readiness'}, 'SKIN READINESS — Pierwsza wizyta'],
  [{tab:'clinic', treatmentSlug:'videokonsultacja'}, 'Videokonsultacja Kosmetologiczna Online'],
  [{tab:'clinic', treatmentSlug:'hifu-lifting'}, 'HIFU — Lifting Ultradźwiękowy bez Skalpela'],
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
  // Resolve only the lazy views reached by this public allowlist. The browser
  // keeps using the existing lazy chunks; the static pass needs complete markup.
  const staticViews = {
    TreatmentFAQ: (await server.ssrLoadModule('/src/components/TreatmentFAQ.tsx')).default,
    FacialTreatmentsPage: (await server.ssrLoadModule('/src/components/FacialTreatmentsPage.tsx')).FacialTreatmentsPage,
    MethodPage: (await server.ssrLoadModule('/src/components/MethodPage.tsx')).MethodPage,
  };


  for (const [staticRoute, expectedHeading] of routes) {
    const m = getRouteMetadata(staticRoute);
    const routePath = new URL(m.canonicalUrl).pathname;
    const rendered = renderToStaticMarkup(React.createElement(App,{staticRoute,staticViews}));
    let content = rendered.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0];
    if(!content?.replace(/<[^>]+>/g,'').includes(expectedHeading)||!/<h1\b/.test(content)||/<(?:\/?script|template)\b/.test(content)) throw Error('Public main did not render: '+routePath);
    // Keep the content visible before JS starts; only remove Motion’s exact entrance style.
    content=content.replace(/ style="opacity:0;transform:(?:translateY\(-?[\d.]+px\)|scale\([\d.]+\))(?: scale\([\d.]+\))?"/g,'');
    if(content.includes('style="opacity:0;transform:')) throw Error('Unexpected invisible motion content: '+routePath);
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
