import DemodexMedia, { mediaId, mediaTitle } from "./DemodexMedia";
import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowLeft } from "lucide-react";
import items from "../autorskie.json";
import { base, intro } from "../autorskieMeta";

type Item = typeof items[number];
const filters = [
  ["Wszystkie", items.map(t=>t.slug)],
  ["Nawilżenie i bariera", ["barrier-repair","hydro-balance","meno-balance","atopic-balance","sensitive-balance"]],
  ["Rumień i wrażliwość", ["neuro-balance","rosacea-balance","sensitive-balance","demodex-balance","atopic-balance"]],
  ["Trądzik i łojotok", ["sebo-balance","young-balance","adult-balance","seboderm-balance","rosacea-balance"]],
  ["Rewitalizacja", ["healthy-aging","zloty-lifting","meno-balance"]]
] as const;

function Art({item}:{item:Item}) {
  return item.image ? <figure className="az-media-disclosure"><img src={item.image} alt={item.title} width="600" height="600" className="az-image" /><figcaption className="media-disclosure-badge">Materiał ilustracyjny</figcaption></figure> :
    <div className="az-typography" aria-hidden="true"><small>Slow Skin Concept</small><em>Demodex<br/>Balance</em><span>Wyciszenie • Regeneracja</span></div>
}

function Collection() {
  const [filter, setFilter]=useState(0);
  const list=items.filter(t=>filters[filter][1].some(s=>t.slug.endsWith(s)));
  return <section className="az">
    <div className="az-intro">
      <div><small>Slow Skin Concept · Jelcz-Laskowice</small>
      <h1>Autorskie <i>zabiegi</i></h1></div>
      <div><p>{intro}</p><p className="az-sign">Regulacja przed stymulacją.</p></div>
    </div>
    <div className="az-filters" role="group" aria-label="Filtruj według potrzeb skóry">
      {filters.map(([label],i)=><button key={label} aria-pressed={i===filter} onClick={()=>setFilter(i)}>{label}</button>)}
      <small aria-live="polite">{list.length} / {items.length}</small>
    </div>
    <div className="az-grid">
      {list.map(t=><a className="az-card" key={t.slug} href={base+'/'+t.slug}>
        <Art item={t}/>
        <div className="az-caption"><h2>{t.title.replace("Slow Skin ","")}</h2><ArrowUpRight size={22} strokeWidth={1.35}/></div>
        <p>{t.subtitle}</p>
      </a>)}
    </div>
  </section>
}

function copy(blocks:string[][]) {
  const result:React.ReactNode[]=[];
  for(let i=0;i<blocks.length;i++){
    const [type,text]=blocks[i];
    if(type==='li'){
      const lines=[text];
      while(blocks[i+1]?.[0]==='li') lines.push(blocks[++i][1]);
      result.push(<ul key={i}>{lines.map((l,j)=><li key={j}>{l}</li>)}</ul>)
    } else if(type==='link') result.push(<a key={i} href="/skin-infuzion" className="az-more">Poznaj SKIN INFUZION™ <ArrowRight size={17}/></a>)
    else if(type==='h3') result.push(<h3 key={i}>{text}</h3>)
    else if(text.startsWith("Instytut Zdrowej Skóry")) result.push(<address key={i}>{text.split('☎')[0]}<a href="tel:793088854">☎ 793 088 854</a></address>)
    else result.push(<p key={i} className={text.startsWith('Katarzyna Brzezińska')?'az-author':''}>{text}</p>)
  }
  return result
}

export default function Autorskie({slug,book}:{slug?:string;book?:()=>void}){
  const item=items.find(t=>t.slug===slug);
  if(!item) return <Collection/>;
  const showMedia = item.slug === "slow-skin-demodex-balance";
  const next=items[(items.indexOf(item)+1)%items.length];
  const sections:{title:string,body:string[][]}[]=[{title:"",body:[]}];
  for(const block of item.blocks){
    if(block[0]==='h2'||block[0]==='facts') sections.push({title:block[1]||item.infoTitle,body:[]});
    else sections[sections.length-1].body.push(block)
  }
  const facts:Record<string,string>=item.facts;
  const booking=<div className="az-book">
    <button onClick={book}>{item.cta}<ArrowRight size={18}/></button>
    <span>Rezerwacja pierwszej wizyty z oceną skóry</span>
  </div>;
  return <article className="az">
    <div className="az-hero">
      <div><a className="az-more" href={base}><ArrowLeft size={16}/> Wszystkie zabiegi</a>
      <h1>{item.title.startsWith("Slow Skin ")&&<i>Slow Skin<br/></i>}{item.title.replace("Slow Skin ","")}</h1>
      <p>{item.subtitle}</p>
      {facts.Cena ? <div className="az-meta">{facts['Czas trwania']||'Po kwalifikacji'} <b>·</b> {facts.Cena}</div> : <div className="az-meta">Twarz · szyja · dekolt</div>}
      {booking}</div>
      <Art item={item}/>
    </div>
    <div className="az-reader">
      <aside><small>W tym opisie</small>{sections.slice(1).map((s,i)=><a href={'#opis-'+(i+1)} key={i}>{s.title}</a>)}{showMedia && <a href={"#"+mediaId}>{mediaTitle}</a>}</aside>
      <div className="az-text">
        <details className="az-jump">
          <summary>Przejdź do sekcji</summary>
          {sections.slice(1).map((s,i)=><a key={i} href={'#opis-'+(i+1)} onClick={e=>{ e.currentTarget.closest('details')?.removeAttribute('open') }}>{s.title}</a>)}
          {showMedia && <a href={"#"+mediaId} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{mediaTitle}</a>}
        </details>
        <p className="az-keywords">{item.keywords}</p>
        {sections.map((s,i)=><section key={i} id={'opis-'+i}>
          {s.title&&<h2>{s.title}</h2>}
          {s.title&&s.title===item.infoTitle&&<dl>{Object.entries(facts).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {copy(s.body)}
        </section>)}
        {showMedia && <DemodexMedia/>}
        {booking}
      </div>
    </div>
    <div className="az-end"><a href={base} className="az-more"><ArrowLeft size={16}/>Wszystkie zabiegi</a><a href={base+'/'+next.slug}>{next.title} <ArrowRight size={19}/></a></div>
  </article>
}
