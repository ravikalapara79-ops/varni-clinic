"use client";

import Link from "next/link";
import { Award, CalendarCheck, Languages, ShieldCheck, Stethoscope } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";

export default function AboutDoctorPage() {
  const { clinic, t, tr } = useClinic();

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#dce7e2] bg-white p-3 shadow-[0_20px_50px_-24px_rgba(13,34,58,0.16)]">
              <MediaPlaceholder
                slot="doctor_portrait"
                aspectClass="aspect-[4/4.6]"
                className="rounded-2xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("About the Doctor", "ડૉક્ટર પરિચય")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {t(clinic.settings.doctorName)}
            </h1>
            <p className="mt-2 text-lg font-semibold text-emerald-brand">
              {clinic.settings.qualification}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-navy shadow-xs ring-1 ring-[#dce7e2]">
              <ShieldCheck className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
              {tr("Registration Number:", "રજીસ્ટ્રેશન નંબર:")} {clinic.settings.registrationNumber}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#435a70]">
              {tr(
                "Dr. Ravi Kalapara practices at VARNI CLINIC (વર્ણી ક્લિનિક) in Nana Varachha, Surat, focusing on Skin, Child, General Healthcare, and Homoeopathic consultations. Every patient interaction is grounded in careful listening, clear explanation of options, and honest medical communication.",
                "ડૉ. રવિ કલાપરા સુરતના નાના વરાછા સ્થિત વર્ણી ક્લિનિક ખાતે ત્વચા, બાળરોગ, સામાન્ય આરોગ્ય અને હોમિયોપેથિક પરામર્શની સેવા આપે છે. દરેક દર્દીને ધ્યાનપૂર્વક સાંભળવા, સ્પષ્ટ સમજ આપવી અને પ્રામાણિક તબીબી માર્ગદર્શન આપવું એ તેમનો મુખ્ય અભિગમ છે."
              )}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#546b80]">
              {tr(
                "Consultations are conducted with realistic expectations—never making guaranteed cure claims—and patients are promptly guided toward diagnostic testing or hospital specialist care whenever clinically necessary.",
                "કોઈ પણ અવાસ્તવિક ગેરંટી વગર વાસ્તવિક અપેક્ષાઓ સાથે પરામર્શ કરવામાં આવે છે, અને જરૂર જણાય ત્યારે યોગ્ય લેબ ટેસ્ટ અથવા નિષ્ણાત હોસ્પિટલ તપાસ માટે સમયસર માર્ગદર્શન આપવામાં આવે છે."
              )}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#dce7e2] bg-white p-4">
                <Award className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-[#5a6f82]">
                  {tr("Qualifications", "લાયકાત")}
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy">{clinic.settings.qualification}</p>
              </div>
              <div className="rounded-2xl border border-[#dce7e2] bg-white p-4">
                <Stethoscope className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-[#5a6f82]">
                  {tr("Speciality", "વિશેષતા")}
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy">
                  {t(clinic.settings.speciality)}
                </p>
              </div>
              <div className="rounded-2xl border border-[#dce7e2] bg-white p-4">
                <Languages className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-[#5a6f82]">
                  {tr("Languages", "ભાષાઓ")}
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy">
                  {tr("Gujarati & English", "ગુજરાતી અને અંગ્રેજી")}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {tr("Request Appointment", "એપોઇન્ટમેન્ટ વિનંતી કરો")}
              </Link>
              <Link href="/contact" className="btn-secondary">
                {tr("Clinic Location", "ક્લિનિક સરનામું")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-12">
        <EmergencyNotice />
      </div>
    </div>
  );
}
