import type { ConsultationType, Language } from "@/types/clinic";

export function sanitizeDigits(raw: string): string {
  return (raw || "").replace(/[^\d]/g, "");
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = sanitizeDigits(raw);
  if (!digits) return "";
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildWhatsappUrl(rawNumber: string, message: string): string | null {
  const num = normalizeWhatsappNumber(rawNumber);
  if (!num || num.length < 10) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phoneDisplay: string): string | null {
  const digits = sanitizeDigits(phoneDisplay);
  if (!digits || digits.length < 10) return null;
  return `tel:${phoneDisplay.startsWith("+") ? "+" : ""}${digits}`;
}

export function formatConsultationLabel(type: ConsultationType, lang: Language): string {
  const labels: Record<ConsultationType, { en: string; gu: string }> = {
    clinic: { en: "Clinic Consultation", gu: "ક્લિનિક કન્સલ્ટેશન" },
    online: { en: "Online Consultation", gu: "ઓનલાઈન કન્સલ્ટેશન" },
    home_visit: { en: "Home Visit", gu: "હોમ વિઝિટ" },
    emergency_visit: { en: "Emergency Visit", gu: "ઈમરજન્સી વિઝિટ" },
  };
  return labels[type][lang];
}

export function buildAppointmentWhatsappMessage(params: {
  referenceCode?: string;
  patientName: string;
  age: number;
  mobile: string;
  consultationType: ConsultationType;
  preferredDate: string;
  preferredTime: string;
  area?: string;
  notes?: string;
  language: Language;
}): string {
  const typeText = formatConsultationLabel(params.consultationType, params.language);
  if (params.language === "gu") {
    return [
      "નમસ્તે VARNI CLINIC (વર્ણી ક્લિનિક),",
      "હું એપોઇન્ટમેન્ટ વિનંતી (Appointment Request) મોકલું છું:",
      params.referenceCode ? `• રેફરન્સ નં.: ${params.referenceCode}` : null,
      `• દર્દીનું નામ: ${params.patientName}`,
      `• ઉંમર: ${params.age} વર્ષ`,
      `• મોબાઇલ: ${params.mobile}`,
      `• કન્સલ્ટેશન પ્રકાર: ${typeText}`,
      `• પસંદગીની તારીખ: ${params.preferredDate}`,
      `• પસંદગીનો સમય: ${params.preferredTime}`,
      params.area ? `• વિસ્તાર: ${params.area}` : null,
      params.notes ? `• નોંધ: ${params.notes}` : null,
      "",
      "નોંધ: આ માત્ર વિનંતી છે, ક્લિનિક તરફથી કન્ફર્મેશનની રાહ જોઈ રહ્યા છીએ.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    "Hello VARNI CLINIC,",
    "I would like to submit an Appointment Request:",
    params.referenceCode ? `• Ref ID: ${params.referenceCode}` : null,
    `• Patient Name: ${params.patientName}`,
    `• Age: ${params.age} years`,
    `• Mobile: ${params.mobile}`,
    `• Consultation Type: ${typeText}`,
    `• Preferred Date: ${params.preferredDate}`,
    `• Preferred Time: ${params.preferredTime}`,
    params.area ? `• Area/Location: ${params.area}` : null,
    params.notes ? `• Notes: ${params.notes}` : null,
    "",
    "Note: I understand this is an appointment request and awaits clinic confirmation.",
  ]
    .filter(Boolean)
    .join("\n");
}
