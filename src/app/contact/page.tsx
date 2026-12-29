"use client";

import Link from "next/link";
import { CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { ContactMap } from "@/components/ContactMap";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { buildTelUrl, buildWhatsappUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const { clinic, t, tr } = useClinic();
  const telUrl = buildTelUrl(clinic.settings.phoneDisplay);
  const waUrl = buildWhatsappUrl(
    clinic.settings.whatsappNumber,
    tr(
      "Hello VARNI CLINIC, I have a question regarding clinic timings or consultations.",
      "નમસ્તે VARNI CLINIC, મારે ક્લિનિકના સમય અથવા પરામર્શ અંગે માહિતી જોઈએ છે."
    )
  );

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Contact & Directions", "સંપર્ક અને સરનામું")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {tr("Contact VARNI CLINIC", "વર્ણી ક્લિનિકનો સંપર્ક કરો")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72]">
              {t(clinic.settings.address)}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="card-elevated rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-navy">{tr("Address", "સરનામું")}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#4f667b]">
                    {t(clinic.settings.address)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#eff4f2] pt-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-navy">
                    {tr("Phone Number", "ફોન નંબર")}
                  </h2>
                  {telUrl ? (
                    <a
                      href={telUrl}
                      className="mt-1 block text-base font-bold text-emerald-brand hover:underline"
                    >
                      {clinic.settings.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[#60768a]">
                      {tr(
                        "[Add later] — Configure your clinic phone in the Admin Dashboard.",
                        "[પછીથી ઉમેરો] — એડમિન ડેશબોર્ડમાં ક્લિનિકનો ફોન નંબર ઉમેરો."
                      )}
                    </p>
                  )}
                </div>
              </div>

              {clinic.settings.email && (
                <div className="flex items-start gap-3 border-t border-[#eff4f2] pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-navy">{tr("Email", "ઈમેઈલ")}</h2>
                    <a
                      href={`mailto:${clinic.settings.email}`}
                      className="mt-1 block text-sm font-medium text-emerald-brand hover:underline"
                    >
                      {clinic.settings.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 border-t border-[#eff4f2] pt-4">
                <Link href="/book-appointment" className="btn-primary flex-1 text-sm">
                  <CalendarCheck className="h-4 w-4" />
                  {tr("Request Slot", "એપોઇન્ટમેન્ટ")}
                </Link>
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#198749]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[#dce7e2] bg-white p-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-navy">
                <Clock className="h-4 w-4 text-emerald-brand" />
                {tr("Opening Hours", "ક્લિનિકનો સમય")}
              </div>
              <dl className="divide-y divide-[#eff4f2] text-sm">
                {clinic.settings.openingHours.map((day) => (
                  <div key={day.dayKey} className="flex items-center justify-between gap-2 py-2">
                    <dt className="font-medium text-navy">{t(day.day)}</dt>
                    <dd className="text-right text-xs text-[#4f667b]">
                      {day.isOpen
                        ? [day.morningSlot, day.eveningSlot].filter(Boolean).join(" • ")
                        : day.morningSlot || tr("Closed", "બંધ")}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] text-[#647b8f]">{t(clinic.settings.hoursNote)}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactMap />
          </div>
        </div>
      </section>

      <EmergencyNotice />
    </div>
  );
}
