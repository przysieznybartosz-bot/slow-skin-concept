export const SKIN_INFUZION_SEO = {
  path: "/skin-infuzion",
  canonicalUrl: "https://slow-skin-concept.pl/skin-infuzion",
  title: "SKIN INFUZION™: zabieg i pielęgnacja domowa | Slow Skin Concept",
  description:
    "Autorska linia pielęgnacji domowej SKIN INFUZION™ Katarzyny Brzezińskiej: RESET FOAM i BALANCE CREAM jako spójna kontynuacja pracy gabinetowej w Instytucie Zdrowej Skóry Slow Skin Concept.",
  image: "/src/assets/images/skin_infuzion_duet.webp",
  imageAlt: "Duet kosmetyków SKIN INFUZION™: pianka oczyszczająca RESET FOAM i krem o strukturze lamelarnej BALANCE CREAM",
  imageWidth: 1254,
  imageHeight: 1254,
} as const;

export const SKIN_INFUZION_ARTICLE = {
  h1: "Profesjonalny zabieg. Profesjonalna pielęgnacja domowa. Jedna spójna koncepcja.",
  lead: "Praca ze skórą nie kończy się w momencie, gdy opuszczasz mój gabinet.",
  introParagraphs: [
    "Kondycja Twojej skóry jest wynikiem procesów biologicznych, które zachodzą każdego dnia. Dlatego skuteczna kosmetologia to nie tylko odpowiednio dobrane zabiegi, ale również świadoma pielęgnacja domowa, wspierająca naturalne mechanizmy funkcjonowania skóry.",
    "W Instytucie Zdrowej Skóry Slow Skin Concept łączę nowoczesne technologie zabiegowe, wiedzę o biologii skóry oraz autorskie receptury biomimetyczne, tworząc spójną koncepcję pracy nad jej zdrowiem i pięknem.",
  ],
  experienceHeading: "Od doświadczenia gabinetowego do autorskich receptur",
  experienceParagraphs: [
    "17 lat pracy ze skórą, obserwacja jej reakcji, wieloletnia edukacja oraz wiedza z zakresu biomimetyki, korneoterapii i mikroodżywiania komórkowego stały się fundamentem do opracowania linii kosmetyków SKIN INFUZION™.",
    "Projektując receptury, koncentrowałam się nie tylko na doborze składników aktywnych, ale przede wszystkim na ich wzajemnej synergii, odpowiednich proporcjach oraz wspieraniu naturalnych mechanizmów ochronnych i regeneracyjnych skóry.",
    "Uczestnicy badań użytkowych wysoko ocenili komfort stosowania obu kosmetyków.",
  ],
  duetHeading: "SKIN INFUZION™ – biologiczna kontynuacja pracy gabinetowej",
  products: [
    {
      name: "RESET FOAM – Biomimetic Skin Reset",
      description:
        "Biomimetyczna pianka oczyszczająca, opracowana z myślą o zachowaniu komfortu skóry, jej fizjologicznego pH oraz wspieraniu naturalnej bariery ochronnej.",
    },
    {
      name: "BALANCE CREAM – Biomimetic Skin Balance",
      description:
        "Biomimetyczny krem o strukturze lamelarnej, wspierający barierę naskórkową, nawodnienie oraz utrzymanie biologicznej równowagi skóry.",
    },
  ],
  duetSummary: "Dwie uzupełniające się receptury. Jeden świadomy rytuał pielęgnacyjny.",
  regulationHeading: "Regulacja przed stymulacją",
  regulationParagraphs: [
    "Podstawą mojej autorskiej metody – Biologicznej Spirali Inteligencji Skóry – jest rozpoznanie aktualnych priorytetów biologicznych skóry i dostosowanie do nich kolejnych etapów pracy gabinetowej oraz pielęgnacji domowej.",
    "Nie zawsze skóra potrzebuje intensywniejszego działania. Czasami potrzebuje przede wszystkim odbudowy bariery ochronnej, przywrócenia komfortu i stworzenia odpowiednich warunków do regeneracji.",
    "Moim celem jest nie tylko poprawa wyglądu skóry, ale przede wszystkim wspieranie jej długofalowej kondycji biologicznej.",
  ],
  closingLine: "Biologiczna równowaga. Piękno, które trwa.",
  authorName: "Katarzyna Brzezińska",
  authorBio:
    "Kosmetolog holistyczny | Skinolog | Autorka Biologicznej Spirali Inteligencji Skóry | Formulatorka SKIN INFUZION™",
} as const;

export const SKIN_INFUZION_FULL_SOURCE_TEXT = [
  SKIN_INFUZION_ARTICLE.h1,
  SKIN_INFUZION_ARTICLE.lead,
  ...SKIN_INFUZION_ARTICLE.introParagraphs,
  SKIN_INFUZION_ARTICLE.experienceHeading,
  ...SKIN_INFUZION_ARTICLE.experienceParagraphs,
  SKIN_INFUZION_ARTICLE.duetHeading,
  ...SKIN_INFUZION_ARTICLE.products.flatMap((p) => [p.name, p.description]),
  SKIN_INFUZION_ARTICLE.duetSummary,
  SKIN_INFUZION_ARTICLE.regulationHeading,
  ...SKIN_INFUZION_ARTICLE.regulationParagraphs,
  SKIN_INFUZION_ARTICLE.closingLine,
  SKIN_INFUZION_ARTICLE.authorName,
  SKIN_INFUZION_ARTICLE.authorBio,
].join("\n\n");
