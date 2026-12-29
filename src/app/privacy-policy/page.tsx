"use client";

import { Lock, ShieldCheck } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";

export default function PrivacyPolicyPage() {
  const { clinic, t, tr } = useClinic();

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
            {tr("Privacy & Compliance", "પ્રાઇવસી અને ડેટા સુરક્ષા")}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {tr("Privacy Policy & Patient Data Notice", "પ્રાઇવસી પોલિસી અને દર્દી ડેટા સૂચના")}
          </h1>
          <p className="mt-3 text-sm text-[#546b80]">
            {tr("Last updated: December 2026", "છેલ્લું અપડેટ: ડિસેમ્બર 2026")} •{" "}
            {t(clinic.settings.clinicName)}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm leading-relaxed text-[#3d546a] sm:px-6 sm:text-base">
        <section className="rounded-2xl border border-[#dce7e2] bg-[#f7fbf9] p-6">
          <div className="flex items-center gap-2 font-bold text-navy">
            <ShieldCheck className="h-5 w-5 text-emerald-brand" />
            <h2>{tr("Commitment to Patient Privacy", "દર્દીની ગોપનીયતા પ્રત્યે પ્રતિબદ્ધતા")}</h2>
          </div>
          <p className="mt-2">
            {tr(
              "VARNI CLINIC respects the confidentiality of every patient. Information submitted through appointment request forms or lab test enquiry forms is used solely to coordinate your consultation request and is never sold, rented, or publicly displayed.",
              "વર્ણી ક્લિનિક દરેક દર્દીની ગોપનીયતાનું સન્માન કરે છે. એપોઇન્ટમેન્ટ વિનંતી અથવા લેબ ટેસ્ટ પૂછપરછ ફોર્મમાં આપેલી માહિતીનો ઉપયોગ માત્ર તમારી મુલાકાતનું સંકલન કરવા માટે જ થાય છે અને તે ક્યારેય વેચવામાં કે જાહેરમાં દર્શાવવામાં આવતી નથી."
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("1. Information We Collect", "1. અમે કઈ માહિતી એકત્રિત કરીએ છીએ")}
          </h2>
          <p className="mt-2">
            {tr(
              "When you submit an appointment request, we collect only essential scheduling information: patient name, age, mobile number, consultation type, preferred date/time, optional locality for home visits, and any brief note you voluntarily share. Please do not submit Aadhaar numbers, financial credentials, or sensitive identity documents through the website.",
              "એપોઇન્ટમેન્ટ વિનંતી સમયે અમે માત્ર જરૂરી માહિતી લઈએ છીએ: દર્દીનું નામ, ઉંમર, મોબાઇલ નંબર, કન્સલ્ટેશન પ્રકાર, તારીખ/સમય અને મરજિયાત ટૂંકી નોંધ. કૃપા કરીને આધાર નંબર કે સંવેદનશીલ દસ્તાવેજો વેબસાઇટ પર મોકલશો નહીં."
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("2. Access Controls & Storage", "2. સુરક્ષિત સંગ્રહ અને નિયંત્રણ")}
          </h2>
          <div className="mt-2 flex items-start gap-2.5">
            <Lock className="mt-1 h-4 w-4 shrink-0 text-emerald-brand" />
            <p>
              {tr(
                "Appointment records and lab enquiries are protected behind authenticated administrator access and database Row Level Security (RLS) when connected to Supabase. Public visitors cannot read or list any patient requests.",
                "એપોઇન્ટમેન્ટ રેકોર્ડ્સ અને લેબ પૂછપરછો સુરક્ષિત એડમિન ઓથેન્ટિકેશન અને Supabase Row Level Security (RLS) દ્વારા સુરક્ષિત રહે છે. જાહેર મુલાકાતીઓ કોઈ પણ દર્દીની વિગતો જોઈ શકતા નથી."
              )}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("3. WhatsApp Communication", "3. વોટ્સએપ સંવાદ")}
          </h2>
          <p className="mt-2">
            {tr(
              "If you choose to send your appointment request through WhatsApp, that communication is governed by WhatsApp's own privacy and encryption policies.",
              "જો તમે તમારી વિનંતી વોટ્સએપ દ્વારા મોકલવાનું પસંદ કરો છો, તો તે સંવાદ વોટ્સએપની પ્રાઇવસી નીતિઓને આધીન રહે છે."
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("4. Testimonials & Reviews", "4. દર્દીઓના પ્રતિસાદ")}
          </h2>
          <p className="mt-2">
            {tr(
              "VARNI CLINIC publishes testimonials only after obtaining explicit patient consent and clinic approval. Unverified or fabricated reviews are never displayed.",
              "વર્ણી ક્લિનિક માત્ર દર્દીની સ્પષ્ટ સંમતિ અને ક્લિનિકની મંજૂરી પછી જ પ્રતિસાદ પ્રકાશિત કરે છે."
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("5. Medical & Emergency Disclaimer", "5. તબીબી અને ઈમરજન્સી અસ્વીકરણ")}
          </h2>
          <p className="mt-2">
            {tr(
              "Content on this website is intended for general health awareness and appointment requests only. It does not constitute guaranteed cure promises or emergency medical care. In emergencies, call 108 or go to the nearest hospital immediately.",
              "આ વેબસાઇટ પરની માહિતી માત્ર સામાન્ય આરોગ્ય જાગૃતિ અને એપોઇન્ટમેન્ટ વિનંતી માટે છે. ઈમરજન્સીમાં 108 પર કૉલ કરો અથવા તરત નજીકની હોસ્પિટલમાં જાઓ."
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy">
            {tr("6. Data Removal Requests", "6. ડેટા દૂર કરવાની વિનંતી")}
          </h2>
          <p className="mt-2">
            {tr(
              "To update or request deletion of your submitted appointment request details, please contact VARNI CLINIC directly at our Nana Varachha address.",
              "તમારી મોકલેલી એપોઇન્ટમેન્ટ વિગતો સુધારવા કે દૂર કરવા માટે નાના વરાછા સ્થિત વર્ણી ક્લિનિકનો સીધો સંપર્ક કરો."
            )}
          </p>
        </section>
      </div>

      <EmergencyNotice />
    </div>
  );
}
