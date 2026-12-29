"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { buildTelUrl, buildWhatsappUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const pathname = usePathname();
  const { clinic, lang, tr } = useClinic();
  const [noticeOpen, setNoticeOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const telUrl = buildTelUrl(clinic.settings.phoneDisplay);
  const waMsg =
    lang === "gu"
      ? "નમસ્તે VARNI CLINIC, મારે કન્સલ્ટેશન વિશે માહિતી જોઈએ છે."
      : "Hello VARNI CLINIC, I would like information about booking a consultation.";
  const waUrl = buildWhatsappUrl(clinic.settings.whatsappNumber, waMsg);

  return (
    <>
      <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2 sm:bottom-5 sm:right-5">
        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="floating-whatsapp-btn"
            aria-label={tr("WhatsApp Consultation", "વોટ્સએપ પરામર્શ")}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_10px_24px_-6px_rgba(31,157,85,0.55)] transition hover:scale-105 hover:bg-[#198749] sm:h-13 sm:w-13"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            id="floating-whatsapp-btn"
            onClick={() => setNoticeOpen(true)}
            aria-label={tr("WhatsApp Consultation", "વોટ્સએપ પરામર્શ")}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_10px_24px_-6px_rgba(31,157,85,0.55)] transition hover:scale-105 hover:bg-[#198749] sm:h-13 sm:w-13"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        {telUrl ? (
          <a
            href={telUrl}
            id="floating-call-btn"
            aria-label={tr("Call Clinic", "ક્લિનિક પર કૉલ કરો")}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_24px_-6px_rgba(13,34,58,0.55)] transition hover:scale-105 hover:bg-navy-soft sm:h-13 sm:w-13"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            id="floating-call-btn"
            onClick={() => setNoticeOpen(true)}
            aria-label={tr("Call Clinic", "ક્લિનિક પર કૉલ કરો")}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_24px_-6px_rgba(13,34,58,0.55)] transition hover:scale-105 hover:bg-navy-soft sm:h-13 sm:w-13"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {noticeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-pending-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#dce7e2] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 id="phone-pending-title" className="text-lg font-bold text-navy">
                {tr("Clinic Phone Number Pending", "ક્લિનિકનો ફોન નંબર ઉમેરવાનો બાકી છે")}
              </h3>
              <button
                type="button"
                onClick={() => setNoticeOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-[#5a6f82] hover:bg-[#f2f7f5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#42586c]">
              {tr(
                "The clinic phone and WhatsApp number have not been configured yet. You can submit an appointment request using our online form right now, or configure your phone number in the Admin Dashboard.",
                "ક્લિનિકનો ફોન અને વોટ્સએપ નંબર હજુ સેટ કરવામાં આવ્યો નથી. તમે હમણાં ઓનલાઈન ફોર્મ દ્વારા એપોઇન્ટમેન્ટ વિનંતી મોકલી શકો છો અથવા એડમિન ડેશબોર્ડમાં નંબર ઉમેરી શકો છો."
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/book-appointment"
                onClick={() => setNoticeOpen(false)}
                className="btn-primary flex-1 text-sm"
              >
                {tr("Book via Form", "ફોર્મ દ્વારા બુક કરો")}
              </Link>
              <Link
                href="/admin"
                onClick={() => setNoticeOpen(false)}
                className="btn-secondary flex-1 text-sm"
              >
                {tr("Configure in Admin", "એડમિનમાં સેટ કરો")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
