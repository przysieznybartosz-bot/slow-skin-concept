import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SKIN_INFUZION_ARTICLE, SKIN_INFUZION_SEO } from "../skinInfuzionContent";

interface SkinInfuzionPageProps {
  onNavigateClinic: () => void;
  onNavigateHome: () => void;
}

export const SkinInfuzionPage: React.FC<SkinInfuzionPageProps> = ({
  onNavigateClinic,
  onNavigateHome,
}) => {
  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, action: () => void) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    action();
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-16 md:pb-24">
      <nav
        aria-label="Nawigacja podstrony SKIN INFUZION"
        className="mb-8 md:mb-10 flex flex-wrap items-center justify-between gap-3"
      >
        <a
          href="/zabiegi"
          onClick={(e) => handleInternalLink(e, onNavigateClinic)}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-luxury-dark hover:text-luxury-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-luxury-gold shrink-0" aria-hidden="true" />
          <span>Wróć do oferty gabinetu</span>
        </a>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-luxury-gold font-semibold">
          SKIN INFUZION™ · Pielęgnacja domowa
        </span>
      </nav>

      <article
        id="skin-infuzion-article"
        data-testid="skin-infuzion-article"
        className="text-luxury-dark"
      >
        {/* Pierwszy ekran: tytuł H1, zdanie otwierające i zdjęcie duetu */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-10 md:pb-14 border-b border-luxury-sand/70">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-dark leading-[1.15] tracking-tight">
              {SKIN_INFUZION_ARTICLE.h1}
            </h1>
            <div className="w-12 h-[1px] bg-luxury-gold/60" aria-hidden="true" />
            <p className="font-serif italic text-xl md:text-2xl text-luxury-dark leading-relaxed">
              {SKIN_INFUZION_ARTICLE.lead}
            </p>
            <div className="space-y-4 pt-1 font-sans text-base leading-relaxed text-luxury-dark">
              {SKIN_INFUZION_ARTICLE.introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-luxury-sand bg-luxury-sand/20 p-2 sm:p-3">
              <img
                src={SKIN_INFUZION_SEO.image}
                alt={SKIN_INFUZION_SEO.imageAlt}
                width={SKIN_INFUZION_SEO.imageWidth}
                height={SKIN_INFUZION_SEO.imageHeight}
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto block aspect-square object-contain bg-[#efe7d8]/40"
              />
              <span className="media-disclosure-badge">Materiał ilustracyjny</span>
            </div>
          </div>
        </header>

        {/* Sekcja: Od doświadczenia gabinetowego do autorskich receptur */}
        <section className="py-10 md:py-14 border-b border-luxury-sand/70 max-w-3xl space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-luxury-dark leading-tight tracking-tight">
            {SKIN_INFUZION_ARTICLE.experienceHeading}
          </h2>
          <div className="space-y-4 font-sans text-base leading-relaxed text-luxury-dark">
            {SKIN_INFUZION_ARTICLE.experienceParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Sekcja: SKIN INFUZION™ – biologiczna kontynuacja pracy gabinetowej */}
        <section className="py-10 md:py-14 border-b border-luxury-sand/70 space-y-8">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-luxury-dark leading-tight tracking-tight max-w-3xl">
            {SKIN_INFUZION_ARTICLE.duetHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {SKIN_INFUZION_ARTICLE.products.map((product) => (
              <div
                key={product.name}
                className="border border-luxury-sand bg-[#fbf9f5] p-6 sm:p-8 space-y-3"
              >
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-luxury-dark leading-snug">
                  {product.name}
                </h3>
                <div className="w-8 h-[1px] bg-luxury-gold/60" aria-hidden="true" />
                <p className="font-sans text-base leading-relaxed text-luxury-dark">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          <p className="font-serif italic text-xl md:text-2xl text-luxury-dark leading-relaxed pt-1">
            {SKIN_INFUZION_ARTICLE.duetSummary}
          </p>
        </section>

        {/* Sekcja: Regulacja przed stymulacją */}
        <section className="py-10 md:py-14 border-b border-luxury-sand/70 max-w-3xl space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-luxury-dark leading-tight tracking-tight">
            {SKIN_INFUZION_ARTICLE.regulationHeading}
          </h2>
          <div className="space-y-4 font-sans text-base leading-relaxed text-luxury-dark">
            {SKIN_INFUZION_ARTICLE.regulationParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <p className="font-serif italic text-xl md:text-2xl text-luxury-dark leading-relaxed pt-3">
            {SKIN_INFUZION_ARTICLE.closingLine}
          </p>
        </section>

        {/* Podpis Katarzyny Brzezińskiej */}
        <footer className="pt-10 md:pt-12 max-w-3xl space-y-2">
          <p className="font-serif text-2xl sm:text-3xl font-medium text-luxury-dark leading-snug">
            {SKIN_INFUZION_ARTICLE.authorName}
          </p>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-luxury-dark">
            {SKIN_INFUZION_ARTICLE.authorBio}
          </p>
        </footer>
      </article>

      {/* Informacja o wynikach badań na slow-skin.shop (poza dosłownym artykułem) */}
      <aside
        aria-label="Wyniki badań i źródła"
        className="mt-10 border border-luxury-sand bg-[#fbf9f5] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <p className="font-sans text-sm sm:text-base leading-relaxed text-luxury-dark">
          W ankiecie dotyczącej RESET FOAM 15 osób oceniało oczyszczanie i komfort stosowania pianki. W osobnym badaniu BALANCE CREAM 21 osób przez 14 dni stosowało krem i oceniało m.in. odczuwane nawilżenie oraz komfort skóry. Są to samooceny uczestników, a nie wyniki pomiarów klinicznych. Wyniki każdego badania dotyczą wyłącznie ocenianego produktu. Wyniki badań, składy oraz oceny użytkowników obu produktów znajdziesz na stronie{" "}
          <a
            href="https://slow-skin.shop/zrodla-i-badania"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4 decoration-luxury-gold hover:text-luxury-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
          >
            slow-skin.shop/zrodla-i-badania
          </a>
          .
        </p>
        <a
          href="https://slow-skin.shop/zrodla-i-badania"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] border border-luxury-sand text-luxury-dark px-4 py-2.5 whitespace-nowrap shrink-0 hover:border-luxury-gold hover:text-luxury-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
        >
          <span>Wyniki badań</span>
          <ExternalLink className="w-3.5 h-3.5 text-luxury-gold shrink-0" aria-hidden="true" />
        </a>
      </aside>

      {/* Nawigacja zewnętrzna względem artykułu */}
      <div className="mt-8 pt-8 border-t border-luxury-sand/70 flex flex-wrap items-center justify-between gap-4">
        <a
          href="/zabiegi"
          onClick={(e) => handleInternalLink(e, onNavigateClinic)}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-luxury-dark border border-luxury-sand px-5 py-3 hover:border-luxury-gold hover:text-luxury-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-luxury-gold shrink-0" aria-hidden="true" />
          <span>Wróć do oferty gabinetu</span>
        </a>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/"
            onClick={(e) => handleInternalLink(e, onNavigateHome)}
            className="font-mono text-xs uppercase tracking-[0.14em] text-luxury-dark hover:text-luxury-gold underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
          >
            Strona główna
          </a>
          <a
            href="https://slow-skin.shop/produkty/zestaw-reset-balance"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] bg-luxury-dark text-luxury-cream px-5 py-3 hover:bg-luxury-charcoal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luxury-gold"
          >
            <span>Zobacz duet w sklepie</span>
            <ExternalLink className="w-3.5 h-3.5 text-luxury-gold shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SkinInfuzionPage;
