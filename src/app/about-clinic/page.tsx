"use client";

import Link from "next/link";
import { CalendarCheck, Clock, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { ContactMap } from "@/components/ContactMap";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";

export default function AboutClinicPage() {
  const { clinic, t, tr } = useClinic();

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("About Our Clinic", "ક્લિનિક પરિચય")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {t(clinic.settings.clinicName)}{" "}
              <span className="font-semibold text-emerald-brand">(વર્ણી ક્લિનિક)</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72] sm:text-lg">
              {tr(
                "Conveniently located at Saraswati Vihar Gate No. 1, Yogeshwar Society Road, Shyamdham Chowk, Nana Varachha, Surat — offering calm, accessible outpatient consultations for families, children, and elders.",
                "સરસ્વતી વિહાર ગેટ નં. 1, યોગેશ્વર સોસાયટી રોડ, શ્યામધામ ચોક, નાના વરાછા, સુરત ખાતે પરિવારો, બાળકો અને વડીલો માટે સુવિધાજનક અને શાંત તબીબી પરામર્શ કેન્દ્ર."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <MediaPlaceholder slot="clinic_exterior" className="rounded-2xl" />
          <MediaPlaceholder slot="clinic_reception" className="rounded-2xl" />
          <MediaPlaceholder slot="clinic_consultation" className="rounded-2xl" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="card-elevated rounded-2xl p-6">
            <HeartHandshake className="h-6 w-6 text-emerald-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-navy">
              {tr("Patient-First Approach", "દર્દી-કેન્દ્રિત અભિગમ")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52687c]">
              {tr(
                "Unhurried consultations available in both Gujarati and English so patients and parents can explain concerns comfortably.",
                "ગુજરાતી અને અંગ્રેજી બંને ભાષામાં શાંતિથી વાતચીત કરીને તમારી તકલીફોને સંપૂર્ણ રીતે સમજવામાં આવે છે."
              )}
            </p>
          </div>

          <div className="card-elevated rounded-2xl p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-navy">
              {tr("Transparent Fees & Ethics", "પારદર્શક ફી અને નૈતિકતા")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52687c]">
              {tr(
                "Published consultation fees, strict patient data privacy, no fabricated reviews, and no unrealistic cure guarantees.",
                "સ્પષ્ટ કન્સલ્ટેશન ફી, દર્દીના ડેટાની ગોપનીયતા, કોઈ નકલી રિવ્યૂ નહીં અને કોઈ ખોટી ગેરંટી નહીં."
              )}
            </p>
          </div>

          <div className="card-elevated rounded-2xl p-6">
            <Clock className="h-6 w-6 text-emerald-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-navy">
              {tr("Flexible Access", "સરળ સુવિધાઓ")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52687c]">
              {tr(
                "Choose between in-clinic consultation, online follow-up, or scheduled doctor-at-home visits within and beyond 6 km.",
                "ક્લિનિક મુલાકાત, ઓનલાઈન પરામર્શ અથવા 6 કિ.મી.ની અંદર/બહાર પૂર્વ-નિર્ધારિત હોમ વિઝિટની સુવિધા."
              )}
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-bold text-navy">
                  {tr("Visit Our Clinic", "ક્લિનિકનું સરનામું")}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#4b6277]">
                  {t(clinic.settings.address)}
                </p>
              </div>
            </div>
            <Link href="/book-appointment" className="btn-primary inline-flex">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {tr("Request an Appointment", "એપોઇન્ટમેન્ટ વિનંતી કરો")}
            </Link>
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
