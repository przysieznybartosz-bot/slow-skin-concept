import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowLeft, ChevronRight } from "lucide-react";

interface ReferralPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAccount?: () => void;
  onOpenBooking?: () => void;
}

export const ReferralPopupModal: React.FC<ReferralPopupModalProps> = ({
  isOpen,
  onClose,
  onOpenAccount,
  onOpenBooking,
}) => {
  const [showRulesDetails, setShowRulesDetails] = useState(false);
  const [isMoreExpanded, setIsMoreExpanded] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowRulesDetails(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[99990] bg-[#162720]/70 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden wcag-no-speech"
          role="dialog"
          aria-modal="true"
          aria-labelledby="referral-popup-heading"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] bg-[#FFFCF5] rounded-[24px] sm:rounded-[28px] shadow-[0_28px_80px_rgba(8,28,22,0.42)] overflow-hidden grid grid-cols-1 md:grid-cols-[46%_54%] my-auto max-h-[94vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Zamknij okno Programu Poleceń"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#143A2F]/15 hover:border-[#143A2F]/40 text-[#12352C] flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143A2F]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Editorial Photo */}
            <div className="relative bg-[#3E4836] min-h-[210px] sm:min-h-[260px] md:min-h-[540px] overflow-hidden">
              {!imgError ? (<>
                <img
                  src="/assets/aistudio/referral_friends_tea.webp"
                  alt="Dwie uśmiechnięte kobiety pijące herbatę — Program Poleceń Slow Skin Concept"
                  onError={() => setImgError(true)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center block"
                />
                <span className="media-disclosure-badge">Materiał ilustracyjny</span>
              </>) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#23382D] to-[#12261F]">
                  <span className="font-serif text-3xl text-[#FFFCF5]">Slow Skin Concept</span>
                  <span className="mt-2 text-sm text-[#D7E2DA]">Program Poleceń</span>
                </div>
              )}
            </div>

            {/* Right Editorial Content */}
            <div className="p-6 sm:p-9 md:p-10 md:pr-12 flex flex-col justify-center text-left overflow-y-auto bg-[#FFFCF5]">
              {!showRulesDetails ? (
                <div>
                  {/* Clean unboxed kicker */}
                  <div className="text-[11px] font-sans font-medium tracking-[0.16em] text-[#4C6158] uppercase pr-10">
                    PROGRAM POLECEŃ · SLOW SKIN CONCEPT
                  </div>

                  {/* Hero Heading */}
                  <h2
                    id="referral-popup-heading"
                    className="mt-3 font-serif text-[2rem] sm:text-[2.65rem] leading-[1.06] font-normal text-[#12352C] tracking-tight"
                    style={{ textWrap: "balance" }}
                  >
                    Twoje polecenia się sumują.
                  </h2>

                  {/* Two Highlight Metric Cards */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                    {/* Dark Forest Green Card (using spans/divs so mobile CSS p override never alters text color) */}
                    <div className="rounded-2xl bg-[#143A2F] p-4 sm:p-5 flex flex-col justify-between">
                      <div className="font-serif text-[2.25rem] sm:text-[2.75rem] font-semibold leading-none tracking-tight text-[#FFFCF5] tabular-nums">
                        +10%
                      </div>
                      <div className="mt-2.5 text-[12.5px] sm:text-[13px] leading-snug font-medium text-[#EFEBE0]">
                        rabatu za każde skuteczne polecenie
                      </div>
                    </div>

                    {/* Soft Sage Card */}
                    <div className="rounded-2xl bg-[#E5ECE6] p-4 sm:p-5 flex flex-col justify-between">
                      <div className="font-serif text-[2.25rem] sm:text-[2.75rem] font-semibold leading-none tracking-tight text-[#12352C] tabular-nums">
                        0 zł
                      </div>
                      <div className="mt-2.5 text-[12.5px] sm:text-[13px] leading-snug font-medium text-[#27463D]">
                        za zabieg po 10 poleceniach
                      </div>
                    </div>
                  </div>

                  {/* Main Body Copy */}
                  <div className="mt-6 text-[14.5px] sm:text-[15px] leading-relaxed text-[#465A52] font-normal">
                    Przekaż znajomemu swój kod QR. Jeśli użyje go przy rezerwacji, naliczymy mu 10% rabatu na pierwszy zabieg w recepcji przy płatności po zabiegu. Po wykonaniu i opłaceniu tej wizyty otrzymasz 10 punktów procentowych do swojej puli rabatu.
                  </div>

                  {/* Primary Action Button */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setShowRulesDetails(true)}
                      className="inline-flex items-center justify-center rounded-full bg-[#143A2F] hover:bg-[#0D2921] text-[#FFFCF5] px-7 py-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143A2F]"
                    >
                      Zobacz zasady rozliczenia
                    </button>
                  </div>

                  {/* Bottom Disclosure Section */}
                  <div className="mt-6 pt-5 border-t border-[#143A2F]/12">
                    <button
                      type="button"
                      onClick={() => setIsMoreExpanded((prev) => !prev)}
                      aria-expanded={isMoreExpanded}
                      className="w-full flex items-center gap-2 py-1.5 px-2 -mx-2 rounded-md text-left text-sm font-semibold text-[#12352C] hover:bg-[#143A2F]/5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9C6B2F]"
                    >
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 text-[#12352C] transition-transform duration-200 ${
                          isMoreExpanded ? "rotate-90" : ""
                        }`}
                      />
                      <span>Co z kolejnymi poleceniami?</span>
                    </button>

                    {isMoreExpanded && (
                      <div className="mt-2 text-[13.5px] sm:text-[14px] leading-relaxed text-[#52655D]">
                        4 skuteczne polecenia dają 40% rabatu. Wykorzystasz go przy rozliczeniu własnego zabiegu w recepcji.
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <button
                    type="button"
                    onClick={() => setShowRulesDetails(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#4C6158] hover:text-[#12352C] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Wróć do podsumowania</span>
                  </button>

                  <div>
                    <div className="text-[11px] font-sans font-medium tracking-[0.16em] text-[#4C6158] uppercase">
                      ZASADY ROZLICZENIA · PROGRAM POLECEŃ
                    </div>
                    <h3
                      id="referral-popup-heading"
                      className="mt-2 font-serif text-2xl sm:text-3xl leading-tight font-normal text-[#12352C]"
                    >
                      Jak naliczamy i sumujemy rabaty
                    </h3>
                  </div>

                  <ol className="space-y-3 text-sm leading-relaxed text-[#3D524A]">
                    <li className="flex gap-3">
                      <span className="font-serif text-lg font-semibold text-[#143A2F] tabular-nums shrink-0">01.</span>
                      <span>
                        <strong>Twój indywidualny kod QR:</strong> znajdziesz go w strefie klienta <em>Slow Skin Pass</em>. Udostępnij go znajomej osobie przed jej pierwszą rezerwacją w gabinecie.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-serif text-lg font-semibold text-[#143A2F] tabular-nums shrink-0">02.</span>
                      <span>
                        <strong>10% dla poleconej osoby:</strong> jeśli użyje kodu przy rezerwacji, otrzyma 10% rabatu na pierwszy zabieg podczas płatności w recepcji.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-serif text-lg font-semibold text-[#143A2F] tabular-nums shrink-0">03.</span>
                      <span>
                        <strong>Twoja rosnąca pula (+10%):</strong> po zrealizowaniu i opłaceniu tej wizyty dopisujemy +10 punktów procentowych do Twojej puli rabatowej.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-serif text-lg font-semibold text-[#143A2F] tabular-nums shrink-0">04.</span>
                      <span>
                        <strong>Sumowanie aż do 0 zł:</strong> rabaty łączą się (np. 4 polecenia = 40% zniżki, 10 poleceń = 100% rabatu na wybrany zabieg) i są rozliczane bezpośrednio w recepcji gabinetu.
                      </span>
                    </li>
                  </ol>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    {onOpenAccount && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenAccount();
                        }}
                        className="inline-flex items-center justify-center rounded-full bg-[#143A2F] hover:bg-[#0D2921] text-[#FFFCF5] px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Otwórz Slow Skin Pass
                      </button>
                    )}
                    {onOpenBooking && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenBooking();
                        }}
                        className="inline-flex items-center justify-center rounded-full border border-[#143A2F]/30 hover:border-[#143A2F] text-[#12352C] px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Umów wizytę
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReferralPopupModal;
