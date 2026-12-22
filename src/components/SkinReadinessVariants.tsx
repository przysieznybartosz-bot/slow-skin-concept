import React from "react";
export const skinReadinessVariantAnchor = "standard-czy-premium-pierwsza-wizyta";
export const skinReadinessVariantMeta = "Zapisz, od czego zacząć, co odłożyć i kiedy wrócić do planu. Trzy pytania, które pomogą uporządkować zalecenia po pierwszej wizycie.";
export function SkinReadinessVariants() {
  return <><section id={skinReadinessVariantAnchor} aria-labelledby={skinReadinessVariantAnchor+"-title"} className="scroll-mt-32 rounded-sm border border-luxury-sand bg-white p-5 sm:p-8">
    <h2 id={skinReadinessVariantAnchor+"-title"} className="font-serif text-3xl leading-tight text-luxury-dark">Standard czy Premium na pierwszą wizytę?</h2>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-luxury-dark">W obu wariantach wizyta zaczyna się od rozmowy i oceny skóry. Premium dodaje ocenę aparaturową i rozszerzony Beauty Plan. Jeżeli nie wiesz, czy potrzebujesz dodatkowej oceny, zacznij od tego, co chcesz ustalić podczas spotkania, a nie od nazwy wariantu.</p>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-luxury-dark"><strong>Przykład:</strong> jeśli chcesz omówić dotychczasową pielęgnację i poznać kierunek dalszych kroków, przeczytaj najpierw opis Standardu. Jeśli zależy Ci konkretnie na ocenie aparaturowej i rozszerzonym planie, porównaj go z Premium. Żaden wariant nie przesądza przed wizytą o wykonaniu konkretnego zabiegu. <a className="font-semibold underline underline-offset-4" href="/zabiegi/skin-readiness">Zobacz zakres pierwszej wizyty Skin Readiness</a>.</p>
  </section>
  <section id="plan-po-pierwszej-wizycie" aria-labelledby="plan-po-pierwszej-wizycie-title" className="scroll-mt-32 rounded-sm border border-luxury-sand bg-white p-5 sm:p-8">
    <h2 id="plan-po-pierwszej-wizycie-title" className="font-serif text-3xl leading-tight text-luxury-dark">Z jakim planem wyjść z pierwszej wizyty u kosmetologa?</h2>
    <p className="mt-3 text-sm leading-relaxed"><strong>Po pierwszej wizycie warto mieć odpowiedź na trzy pytania: co robię od teraz, z czym jeszcze czekam i kiedy sprawdzamy, czy plan nadal mi odpowiada?</strong> Nie musisz podejmować wszystkich decyzji ani kupować całej pielęgnacji od razu.</p>
    <ul className="my-5 grid gap-3 md:grid-cols-3">
      <li className="rounded-sm border border-luxury-sand p-4 text-sm leading-relaxed"><strong>Na teraz.</strong> Zapytaj, które z używanych kosmetyków możesz zostawić i jaki ma być pierwszy krok. Jeśli proponowana jest zmiana, zapisz, czy dotyczy poranka, wieczoru, czy obu pór.</li>
      <li className="rounded-sm border border-luxury-sand p-4 text-sm leading-relaxed"><strong>Na później.</strong> Jeśli pojawia się pomysł dodatkowego produktu lub kolejnej wizyty, ustal, czy to część pierwszego etapu, czy opcja do rozważenia później. Powiedz, ile czasu i jaki budżet możesz na to przeznaczyć.</li>
      <li className="rounded-sm border border-luxury-sand p-4 text-sm leading-relaxed"><strong>Do sprawdzenia.</strong> Zapisz, po czym poznasz, że zalecenia są dla Ciebie wykonalne, i kiedy warto wrócić do rozmowy, jeśli nie umiesz ich pogodzić z codzienną rutyną.</li>
    </ul>
    <p className="text-sm leading-relaxed"><strong>Przykład:</strong> masz pięć kosmetyków i możesz poświęcić na pielęgnację tylko kilka minut. Zapytaj: „Co z mojej półki zostawiam rano i wieczorem, a z decyzją o czym mogę poczekać?”.</p>
    <p className="mt-3 text-sm"><a className="font-semibold underline underline-offset-4" href="#standard-czy-premium-pierwsza-wizyta">Zobacz, czym różnią się warianty pierwszej wizyty</a>.</p>
  </section></>;
}
