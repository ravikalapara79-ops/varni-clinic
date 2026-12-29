"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, MapPin } from "lucide-react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LabEnquiryForm } from "@/components/LabEnquiryForm";
import { CLINIC_FAQS } from "@/lib/faqs";
import type { ConsultationType } from "@/types/clinic";

const VALID_TYPES = new Set<ConsultationType>([
  "clinic",
  "online",
  "home_visit",
  "emergency_visit",
]);

function BookingFormWithParams() {
  const params = useSearchParams();
  const rawType = params.get("type") as ConsultationType | null;
  const defaultType = rawType && VALID_TYPES.has(rawType) ? rawType : "clinic";
  return <AppointmentForm defaultType={defaultType} />;
}

export default function BookAppointmentPage() {
  const { clinic, t, tr } = useClinic();

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Appointment Requests", "એપોઇન્ટમેન્ટ વિનંતી")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {tr("Book an Appointment Request", "એપોઇન્ટમેન્ટ માટે વિનંતી કરો")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72]">
              {tr(
                "Choose your consultation type, preferred date, and time. Appointments are confirmed only after our clinic contacts you by phone or WhatsApp.",
                "તમારો કન્સલ્ટેશન પ્રકાર, તારીખ અને સમય પસંદ કરો. ક્લિનિક દ્વારા ફોન અથવા વોટ્સએપ પર પુષ્ટિ કર્યા પછી જ એપોઇન્ટમેન્ટ કન્ફર્મ થશે."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-2xl border border-[#dce7e2] bg-[#f7fbf9]" />
              }
            >
              <BookingFormWithParams />
            </Suspense>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#dce7e2] bg-[#f7fbf9] p-6">
              <h2 className="text-lg font-bold text-navy">
                {tr("Consultation Fee Summary", "કન્સલ્ટેશન ફી વિગત")}
              </h2>
              <dl className="mt-4 divide-y divide-[#e3ede8] text-sm">
                {clinic.fees.map((fee) => (
                  <div key={fee.id} className="flex items-start justify-between gap-3 py-3">
                    <div>
                      <dt className="font-semibold text-navy">{t(fee.label)}</dt>
                      <dd className="text-xs text-[#5a6f82]">{t(fee.duration)}</dd>
                    </div>
                    <span className="text-base font-extrabold text-emerald-brand">
                      ₹{fee.amount}
                    </span>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs font-medium text-amber-900">
                {t(clinic.settings.homeVisitNote)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#dce7e2] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-navy">
                <Clock className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                {tr("Request vs Confirmed Appointment", "વિનંતી અને કન્ફર્મ એપોઇન્ટમેન્ટ")}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4f667b]">
                {tr(
                  "Submitting this form generates a Request Reference ID with status 'Pending'. Your appointment becomes Confirmed only once approved by the clinic team.",
                  "આ ફોર્મ સબમિટ કરવાથી 'Pending' સ્થિતિ સાથે રેફરન્સ નંબર મળે છે. ક્લિનિક ટીમ મંજૂર કરે પછી જ તમારી એપોઇન્ટમેન્ટ કન્ફર્મ ગણાશે."
                )}
              </p>
              <div className="mt-4 flex items-start gap-2 border-t border-[#eff4f2] pt-4 text-xs text-[#5a6f82]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{t(clinic.settings.address)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lab Test Booking Enquiry */}
        <div className="mt-16 scroll-mt-24" id="lab-enquiry">
          <LabEnquiryForm />
        </div>

        {/* FAQs */}
        <div className="mt-16 max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-navy">
            {tr("Booking FAQs", "બુકિંગ અંગેના પ્રશ્નો")}
          </h2>
          <FaqAccordion items={CLINIC_FAQS.filter((f) => f.category === "appointments" || f.category === "visits")} />
        </div>
      </section>

      <EmergencyNotice />
    </div>
  );
}
