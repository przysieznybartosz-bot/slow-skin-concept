export const base = "/autorskie-zabiegi";
export const intro = "Zaczynamy od rozmowy i oceny kondycji skóry. To jej aktualne potrzeby decydują o tym, które składniki i technologie połączymy podczas wizyty oraz jak zaplanujemy pielęgnację w domu.";
export const therapies = [
  {
    "slug": "slow-skin-barrier-repair",
    "title": "Slow Skin Barrier Repair",
    "subtitle": "Biomimetyczna odbudowa bariery naskórkowej",
    "image": "/autorskie/slow-skin-barrier-repair.png"
  },
  {
    "slug": "slow-skin-neuro-balance",
    "title": "Slow Skin Neuro Balance",
    "subtitle": "Terapia skóry naczyniowej i reaktywnej",
    "image": "/autorskie/slow-skin-neuro-balance.png"
  },
  {
    "slug": "slow-skin-hydro-balance",
    "title": "Slow Skin Hydro Balance",
    "subtitle": "Wielowymiarowe nawilżenie skóry",
    "image": "/autorskie/slow-skin-hydro-balance.png"
  },
  {
    "slug": "slow-skin-sebo-balance",
    "title": "Slow Skin Sebo Balance",
    "subtitle": "Terapia skóry tłustej, mieszanej i trądzikowej",
    "image": "/autorskie/slow-skin-sebo-balance.png"
  },
  {
    "slug": "slow-skin-young-balance",
    "title": "Slow Skin Young Balance",
    "subtitle": "Autorska terapia skóry z trądzikiem młodzieńczym",
    "image": "/autorskie/slow-skin-young-balance.png"
  },
  {
    "slug": "slow-skin-adult-balance",
    "title": "Slow Skin Adult Balance",
    "subtitle": "Autorska terapia trądziku dorosłych",
    "image": "/autorskie/slow-skin-adult-balance.png"
  },
  {
    "slug": "slow-skin-rosacea-balance",
    "title": "Slow Skin Rosacea Balance",
    "subtitle": "Specjalistyczna pielęgnacja skóry z trądzikiem różowatym",
    "image": "/autorskie/slow-skin-rosacea-balance.png"
  },
  {
    "slug": "slow-skin-demodex-balance",
    "title": "Slow Skin Demodex Balance",
    "subtitle": "Nużeniec i nużyca – specjalistyczna pielęgnacja skóry",
    "image": "/autorskie/slow-skin-demodex-balance.png"
  },
  {
    "slug": "slow-skin-sensitive-balance",
    "title": "Slow Skin Sensitive Balance",
    "subtitle": "Terapia skóry wrażliwej",
    "image": "/autorskie/slow-skin-sensitive-balance.png"
  },
  {
    "slug": "slow-skin-atopic-balance",
    "title": "Slow Skin Atopic Balance",
    "subtitle": "Pielęgnacja skóry atopowej (AZS)",
    "image": "/autorskie/slow-skin-atopic-balance.png"
  },
  {
    "slug": "slow-skin-seboderm-balance",
    "title": "Slow Skin Seboderm Balance",
    "subtitle": "Pielęgnacja skóry z łojotokowym zapaleniem skóry (ŁZS)",
    "image": "/autorskie/slow-skin-seboderm-balance.png"
  },
  {
    "slug": "zloty-lifting",
    "title": "Złoty Lifting",
    "subtitle": "Autorski rytuał wielopoziomowej rewitalizacji skóry",
    "image": "/autorskie/zloty-lifting.png"
  },
  {
    "slug": "slow-skin-meno-balance",
    "title": "Slow Skin Meno Balance",
    "subtitle": "Pielęgnacja skóry w okresie perimenopauzy i menopauzy",
    "image": "/autorskie/slow-skin-meno-balance.png",
    "seoTitle": "Pielęgnacja skóry w menopauzie | Jelcz-Laskowice",
    "seoDescription": "Poznaj Slow Skin Meno Balance w Jelczu-Laskowicach. Pielęgnacja twarzy, szyi i dekoltu dla kobiet w okresie perimenopauzy i po menopauzie."
  },
  {
    "slug": "slow-skin-healthy-aging",
    "title": "Slow Skin Healthy Aging",
    "subtitle": "Zaawansowana rewitalizacja i przebudowa skóry",
    "image": "/autorskie/slow-skin-healthy-aging.png"
  }
];
export function therapyMeta(slug?:string){
  const t=therapies.find(x=>x.slug===slug);
  return {
    title: t?.seoTitle ?? (t?.title || "Autorskie zabiegi") + " | Slow Skin Concept · Jelcz-Laskowice",
    description: t?.seoDescription ?? (t ? t.subtitle + ". Poznaj przebieg zabiegu " + t.title + ", wskazania oraz cenę w gabinecie Katarzyny Brzezińskiej w Jelczu-Laskowicach." : intro),
    image:t ? (t.image || "/logo.png") : therapies[0].image,
    path:base+(t?"/"+t.slug:"")
  }
}
