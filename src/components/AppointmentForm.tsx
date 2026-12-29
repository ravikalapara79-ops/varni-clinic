"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import type { ConsultationType } from "@/types/clinic";

interface SubmitResult {
  referenceCode: string;
  status: string;
  whatsappMessage: string;
  whatsappUrl: string | null;
  clinicWhatsappConfigured: boolean;
  mode: "demo" | "supabase";
}

const TIME_SLOTS = [
  "09:30 AM – 10:30 AM",
  "10:30 AM – 11:30 AM",
  "11:30 AM – 01:00 PM",
  "05:00 PM – 06:00 PM",
  "06:00 PM – 07:30 PM",
  "07:30 PM – 09:00 PM",
];

function getTodayIso() {
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

export function AppointmentForm({
  defaultType = "clinic",
  compactTitle,
}: {
  defaultType?: ConsultationType;
  compactTitle?: string;
}) {
  const { clinic, lang, t, tr } = useClinic();

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [mobile, setMobile] = useState("");
  const [consultationType, setConsultationType] = useState<ConsultationType>(defaultType);
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedFee = clinic.fees.find((f) => f.id === consultationType);
  const isHomeVisit =
    consultationType === "home_visit" || consultationType === "emergency_visit";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          age: age === "" ? -1 : Number(age),
          mobile,
          consultationType,
          preferredDate,
          preferredTime,
          area,
          notes,
          language: lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr("Please review the highlighted fields.", "કૃપા કરીને ફોર્મની વિગતો તપાસો."));
        if (data.issues) setFieldErrors(data.issues);
        return;
      }
      setResult(data as SubmitResult);
    } catch {
      setError(
        tr(
          "Network error while sending request. Please try again.",
          "વિનંતી મોકલવામાં નેટવર્ક સમસ્યા આવી. કૃપા કરીને ફરી પ્રયાસ કરો."
        )
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setResult(null);
    setPatientName("");
    setAge("");
    setMobile("");
    setArea("");
    setNotes("");
    setCopied(false);
  }

  async function handleCopyMessage() {
    if (!result?.whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(result.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  }

  if (result) {
    return (
      <div
        id="appointment-request-confirmation"
        className="rounded-2xl border border-[#bcd8cb] bg-[#f4faf7] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {tr("REQUEST SUBMITTED • NOT YET CONFIRMED", "વિનંતી મોકલાઈ • હજુ કન્ફર્મ થયેલ નથી")}
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy ring-1 ring-[#dce7e2]">
            {tr("Ref:", "રેફ.:")} {result.referenceCode}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-navy sm:text-2xl">
          {tr(
            "Thank you — your appointment request has been received.",
            "આભાર — તમારી એપોઇન્ટમેન્ટ વિનંતી પ્રાપ્ત થઈ છે."
          )}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#385066]">
          {tr(
            "Important: This is an appointment request, not a confirmed booking. Our clinic will review availability and confirm your final slot by phone or WhatsApp.",
            "મહત્વની નોંધ: આ માત્ર એપોઇન્ટમેન્ટ વિનંતી છે, કન્ફર્મ બુકિંગ નથી. અમારું ક્લિનિક સમયની ઉપલબ્ધતા તપાસીને ફોન અથવા વોટ્સએપ દ્વારા અંતિમ સમયની પુષ્ટિ કરશે."
          )}
        </p>

        {result.mode === "demo" && (
          <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs text-blue-900">
            {tr(
              "Demo Mode active: Your request was saved to the local demo admin store so you can test the confirmation workflow in /admin.",
              "ડેમો મોડ ચાલુ છે: તમારી વિનંતી સ્થાનિક ડેમો એડમિન સ્ટોરમાં સાચવાઈ છે જેથી તમે /admin માં કન્ફર્મેશન પ્રક્રિયા ચકાસી શકો."
            )}
          </p>
        )}

        <div className="mt-6 rounded-xl border border-[#dce7e2] bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5a6f82]">
            {tr("WhatsApp Appointment Message", "વોટ્સએપ એપોઇન્ટમેન્ટ સંદેશ")}
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-navy">
            {result.whatsappMessage}
          </pre>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {result.whatsappUrl ? (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#198749]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {tr("Send Request on WhatsApp", "વોટ્સએપ પર વિનંતી મોકલો")}
              </a>
            ) : (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                {tr(
                  "Clinic WhatsApp number is not configured yet (set it in Admin Dashboard to enable one-click WhatsApp sending).",
                  "ક્લિનિકનો વોટ્સએપ નંબર હજુ સેટ કર્યો નથી (એડમિન ડેશબોર્ડમાં નંબર ઉમેરવાથી સીધો વોટ્સએપ બટન ચાલુ થશે)."
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyMessage}
              className="btn-secondary px-4 py-2 text-sm"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-brand" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? tr("Copied!", "કોપી થઈ ગયું!") : tr("Copy Message", "મેસેજ કોપી કરો")}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-5 text-sm font-semibold text-emerald-brand hover:underline"
        >
          {tr("Submit another appointment request", "બીજી એપોઇન્ટમેન્ટ વિનંતી મોકલો")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      id="appointment-booking-form"
      className="rounded-2xl border border-[#dce7e2] bg-white p-6 shadow-[0_14px_38px_-18px_rgba(13,34,58,0.12)] sm:p-8"
    >
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {tr(
            "Submits a request — confirmed by clinic",
            "આ માત્ર વિનંતી છે — ક્લિનિક દ્વારા કન્ફર્મ થશે"
          )}
        </div>
        <h3 className="mt-3 text-xl font-bold text-navy sm:text-2xl">
          {compactTitle ||
            tr("Request an Appointment", "એપોઇન્ટમેન્ટ માટે વિનંતી કરો")}
        </h3>
        <p className="mt-1 text-sm text-[#556b7f]">
          {tr(
            "Fill in the patient details below. Do not enter sensitive identity documents.",
            "નીચે દર્દીની વિગતો ભરો. કૃપા કરીને સંવેદનશીલ ઓળખપત્ર નંબરો લખવા નહીં."
          )}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="appt-name" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Patient Name", "દર્દીનું નામ")} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-name"
            name="patientName"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder={tr("Enter full name", "પૂરું નામ લખો")}
            className="field-input"
          />
          {fieldErrors.patientName?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.patientName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-age" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Age (Years)", "ઉંમર (વર્ષ)")} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-age"
            name="age"
            type="number"
            min={0}
            max={120}
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder={tr("e.g. 28", "દા.ત. 28")}
            className="field-input"
          />
          {fieldErrors.age?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.age[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-mobile" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Mobile Number", "મોબાઇલ નંબર")} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder={tr("10-digit mobile number", "10 અંકનો મોબાઇલ નંબર")}
            className="field-input"
          />
          {fieldErrors.mobile?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.mobile[0]}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="appt-type" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Consultation Type", "કન્સલ્ટેશનનો પ્રકાર")} <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-type"
            name="consultationType"
            value={consultationType}
            onChange={(e) => setConsultationType(e.target.value as ConsultationType)}
            className="field-input"
          >
            {clinic.fees.map((fee) => (
              <option key={fee.id} value={fee.id}>
                {t(fee.label)} — ₹{fee.amount}
              </option>
            ))}
          </select>
          {selectedFee && (
            <p className="mt-1.5 text-xs text-[#4b6378]">
              {t(selectedFee.description)}{" "}
              {selectedFee.note && (
                <span className="font-semibold text-amber-800">{t(selectedFee.note)}</span>
              )}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-date" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Preferred Date", "પસંદગીની તારીખ")} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            min={getTodayIso()}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="field-input"
          />
          {fieldErrors.preferredDate?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.preferredDate[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-time" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Preferred Time", "પસંદગીનો સમય")} <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-time"
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="field-input"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {isHomeVisit && (
          <div className="sm:col-span-2">
            <label htmlFor="appt-area" className="mb-1.5 block text-sm font-semibold text-navy">
              {tr("Area / Locality (for Home Visit)", "વિસ્તાર / સરનામું (હોમ વિઝિટ માટે)")}
            </label>
            <input
              id="appt-area"
              name="area"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder={tr(
                "e.g. Nana Varachha, Sarthana, Simada...",
                "દા.ત. નાના વરાછા, સરથાણા, સીમાડા..."
              )}
              className="field-input"
            />
            <p className="mt-1 text-xs font-medium text-amber-800">
              {t(clinic.settings.homeVisitNote)}
            </p>
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="appt-notes" className="mb-1.5 block text-sm font-semibold text-navy">
            {tr("Brief Reason for Visit (Optional)", "મુલાકાતનું ટૂંકું કારણ (મરજિયાત)")}
          </label>
          <textarea
            id="appt-notes"
            name="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={tr(
              "e.g. Fever follow-up, skin itching consultation, child cough...",
              "દા.ત. તાવ અંગે પરામર્શ, ચામડીની તકલીફ, બાળકની ઉધરસ..."
            )}
            className="field-input"
          />
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#f5faf8] p-3 text-xs leading-relaxed text-[#4c6378]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" aria-hidden="true" />
        <span>
          {tr(
            "Patient information is kept strictly private and used only by clinic staff to respond to your appointment request. It is never displayed publicly.",
            "દર્દીની માહિતી સંપૂર્ણપણે ખાનગી રાખવામાં આવે છે અને માત્ર તમારી એપોઇન્ટમેન્ટ વિનંતીનો જવાબ આપવા માટે જ ઉપયોગ થાય છે. તે ક્યારેય જાહેર થતી નથી."
          )}
        </span>
      </div>

      <button
        type="submit"
        id="submit-appointment-btn"
        disabled={submitting}
        className="btn-primary mt-5 w-full justify-center py-3 text-base disabled:opacity-60"
      >
        {submitting
          ? tr("Submitting Request...", "વિનંતી મોકલાઈ રહી છે...")
          : tr("Submit Appointment Request", "એપોઇન્ટમેન્ટ વિનંતી મોકલો")}
      </button>
    </form>
  );
}
