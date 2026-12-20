import fs from "node:fs";
import { ARTICLES, TREATMENTS } from "../src/data";
import { getSeo, SITE_ORIGIN, type RouteState } from "../src/utils/router";

const routes: RouteState[] = [
  {tab:"cover"}, {tab:"clinic"}, {tab:"method"}, {tab:"diagnose"},
  {tab:"diagnose", diagnoseSubTab:"barrierMap"}, {tab:"journal"},
  {tab:"training"}, {tab:"shop"},
  ...TREATMENTS.map(t => ({tab:"clinic" as const, treatmentSlug:t.id})),
  ...ARTICLES.map(a => ({tab:"journal" as const, articleSlug:a.id})),
];
const pages = routes.map(state => {
  const seo = getSeo(state);
  const treatment = TREATMENTS.find(t => t.id === state.treatmentSlug);
  const article = ARTICLES.find(a => a.id === state.articleSlug);
  const title = treatment?.title || article?.title || seo.pageTitle.split(" | ")[0];
  const paragraphs = article ? [article.lead, ...article.content,
    ...(article.sections || []).flatMap(s => [s.heading, ...s.paragraphs])]
    : [treatment?.description || seo.pageDesc];
  return { ...seo, title, paragraphs, path: new URL(seo.canonicalUrl).pathname };
});
const escape = (s:string) => s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const base = fs.readFileSync("dist/index.html","utf8");
fs.mkdirSync("dist/zabiegi",{recursive:true});
for (const p of pages) {
  // The article generator renders the dedicated first-visit comparison.
  if (p.path === "/zabiegi/skin-readiness") continue;
  const file = p.path === "/" ? "dist/index.html" : "dist"+p.path+".html";
  // Preserve the article generator's image metadata.
  let html = p.path.startsWith("/artykuly/") ? fs.readFileSync(file,"utf8") : base;
  const links = pages.filter(q => q !== p && (q.path.split("/").length === 2 ||
    q.path.startsWith(p.path+"/"))).map(q => '<li><a href="'+q.path+'">'+escape(q.title)+'</a></li>');
  const body = '<main style="max-width:48rem;margin:auto;padding:2rem;color:#04251f;line-height:1.55"><h1>'+escape(p.title)+'</h1>'+
    p.paragraphs.filter(Boolean).map(s => "<p>"+escape(s.replace(/<[^>]+>/g,""))+"</p>").join("")+
    '<nav aria-label="Slow Skin Concept"><ul>'+links.join("")+'</ul></nav></main>';
  html = html.replace(/<title>.*?<\/title>/,()=>"<title>"+escape(p.pageTitle)+"</title>")
    .replace(/(<link rel="canonical" id="canonical-url" href=")[^"]+/,(_,prefix)=>prefix+p.canonicalUrl)
    .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]*/g,(tag,prefix,key)=>{
      const values:Record<string,string> = {description:p.pageDesc, "og:title":p.pageTitle,
        "og:description":p.pageDesc,"og:url":p.canonicalUrl,"twitter:url":p.canonicalUrl,
        "twitter:title":p.pageTitle,"twitter:description":p.pageDesc};
      return Object.hasOwn(values,key) ? prefix+escape(values[key]) : tag;
    }).replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>');
  if (!html.includes(body) || !html.includes('id="canonical-url" href="'+p.canonicalUrl+'"')) throw Error(file);
  fs.writeFileSync(file,html);
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  pages.map(p => "  <url><loc>"+SITE_ORIGIN+p.path+"</loc></url>").join("\n")+"\n</urlset>\n";
fs.writeFileSync("dist/sitemap.xml", sitemap);
console.log("Static pages:",pages.length);
