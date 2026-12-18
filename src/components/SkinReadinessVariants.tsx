import React from "react";
export const skinReadinessVariantAnchor = "standard-czy-premium-pierwsza-wizyta";
export const skinReadinessVariantMeta = "Porównaj Standard i Premium pierwszej wizyty Skin Readiness: sprawdź, co jest wspólne i co daje rozszerzony zakres przed wyborem.";
export function SkinReadinessVariants() {
  return <section id={skinReadinessVariantAnchor} aria-labelledby={skinReadinessVariantAnchor+"-title"} className="scroll-mt-32 rounded-sm border border-luxury-sand bg-white p-5 sm:p-8">
    <h2 id={skinReadinessVariantAnchor+"-title"} className="font-serif text-3xl leading-tight text-luxury-dark">Standard czy Premium na pierwszą wizytę?</h2>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-luxury-dark">W obu wariantach wizyta zaczyna się od rozmowy i oceny skóry. Premium dodaje ocenę aparaturową i rozszerzony Beauty Plan. Jeżeli nie wiesz, czy potrzebujesz dodatkowej oceny, zacznij od tego, co chcesz ustalić podczas spotkania, a nie od nazwy wariantu.</p>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-luxury-dark"><strong>Przykład:</strong> jeśli chcesz omówić dotychczasową pielęgnację i poznać kierunek dalszych kroków, przeczytaj najpierw opis Standardu. Jeśli zależy Ci konkretnie na ocenie aparaturowej i rozszerzonym planie, porównaj go z Premium. Żaden wariant nie przesądza przed wizytą o wykonaniu konkretnego zabiegu. <a className="font-semibold underline underline-offset-4" href="/zabiegi/skin-readiness">Zobacz zakres pierwszej wizyty Skin Readiness</a>.</p>
  </section>;
}
