import type { SlotsCalculationResult } from "./googleCalendarBackend.js";

export const PUBLIC_SLOTS_SYNC_ERROR = "Nie udało się zweryfikować dostępności w Kalendarzu Google gabinetu. Prosimy kliknąć 'Spróbuj ponownie' lub skontaktować się z gabinetem.";

const publicSlotReasons = new Set([
  "Wolny termin",
  "Termin zajęty w Kalendarzu Google",
  "Termin zarezerwowany",
  "Zabieg wraz z 15-min buforem przekracza godziny pracy gabinetu (19:30)",
]);

/** Public availability contract. Provider diagnostics and identifiers never cross this boundary. */
export function toPublicSlotsResponse(result: SlotsCalculationResult) {
  let reason: string | undefined;
  if (result.status === "sync_error") {
    reason = PUBLIC_SLOTS_SYNC_ERROR;
  } else if (result.status === "closed") {
    reason = result.dayName === "Sobota"
      ? "W soboty gabinet jest nieczynny. Zapraszamy od poniedziałku do piątku w godzinach 10:00 — 19:30."
      : "W niedziele Instytut Slow Skin Concept jest nieczynny — dzień regeneracji komórkowej i wyciszenia.";
  } else if (result.status === "fully_booked") {
    reason = `W dniu ${result.date} (${result.dayName}) wszystkie godziny są zajęte w Kalendarzu Google gabinetu. Prosimy o wybór innego dnia roboczego.`;
  }
  return {
    success: result.success,
    date: result.date,
    dayName: result.dayName,
    isClosed: result.isClosed,
    isFullyBooked: result.isFullyBooked,
    status: result.status,
    durationMinutes: result.durationMinutes,
    bufferMinutes: result.bufferMinutes,
    salonHours: result.salonHours,
    totalSlots: result.totalSlots,
    availableSlotsCount: result.availableSlotsCount,
    occupiedGoogleSlotsCount: result.occupiedGoogleSlotsCount,
    googleCalendarSynced: result.googleCalendarSynced,
    lastSuccessfulSyncAt: result.lastSuccessfulSyncAt,
    reason,
    error: result.status === "sync_error" ? PUBLIC_SLOTS_SYNC_ERROR : undefined,
    slots: result.slots.map((slot) => ({
      time: slot.time,
      endTime: slot.endTime,
      durationMinutes: slot.durationMinutes,
      bufferMinutes: slot.bufferMinutes,
      isAvailable: slot.isAvailable,
      source: slot.source,
      reason: slot.reason && publicSlotReasons.has(slot.reason) ? slot.reason : undefined,
    })),
  };
}
