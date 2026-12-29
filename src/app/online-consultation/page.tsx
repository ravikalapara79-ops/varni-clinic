"use client";

import { MessageCircle, ShieldCheck, Video } from "lucide-react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";

export default function OnlineConsultationPage() {
  const { clinic, tr } = useClinic();
  const onlineFee = clinic.fees.find((f) => f.id === "online")?.amount ?? 100;

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Teleconsultation", "ઓનલાઈન પરામર્શ")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {tr("Online Consultation — ₹" + onlineFee, "ઓનલાઈન કન્સલ્ટેશન — ₹" + onlineFee)}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72] sm:text-lg">
              {tr(
                "Consult Dr. Ravi Kalapara remotely via phone, video call, or WhatsApp for suitable non-emergency health questions, skin follow-ups, and report reviews.",
                "યોગ્ય બિન-ઈમરજન્સી તકલીફો, ત્વચાના ફોલો-અપ અને રિપોર્ટ્સ અંગે ડૉ. રવિ કલાપરા સાથે ફોન, વિડિયો કૉલ કે વોટ્સએપ દ્વારા પરામર્શ કરો."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 lg:col-span-5">
          <div className="card-elevated rounded-2xl p-6">
            <Video className="h-6 w-6 text-emerald-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-navy">
              {tr("Suitable for Online Consultation", "ઓનલાઈન પરામર્શ માટે યોગ્ય")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#4f667b]">
              <li>• {tr("Follow-up visits & ongoing care check-ins", "ચાલુ સારવારના ફોલો-અપ")}</li>
              <li>• {tr("Review of recent blood or lab reports", "તાજેતરના લેબ રિપોર્ટ્સની સમીક્ષા")}</li>
              <li>• {tr("Mild skin, hair, acidity, or seasonal guidance", "સામાન્ય ત્વચા, વાળ, એસિડિટી કે મોસમી માર્ગદર્શન")}</li>
              <li>• {tr("Patients travelling or living outside Surat", "સુરત બહાર રહેતા કે મુસાફરી કરતા દર્દીઓ")}</li>
            </ul>
          </div>

          <div className="card-elevated rounded-2xl p-6">
            <MessageCircle className="h-6 w-6 text-emerald-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-navy">
              {tr("After You Request", "વિનંતી મોકલ્યા પછી")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4f667b]">
              {tr(
                "Our clinic confirms your consultation slot and shares call/payment instructions directly on WhatsApp or phone. Please do not share sensitive ID cards online.",
                "અમારું ક્લિનિક ફોન કે વોટ્સએપ પર સમય અને ચુકવણીની વિગતો મોકલશે. કૃપા કરીને ઓનલાઈન સંવેદનશીલ ઓળખપત્રો શેર ન કરવા."
              )}
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-[#dce7e2] bg-[#f7fbf9] p-5 text-xs leading-relaxed text-[#4a6277]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
            <span>
              {tr(
                "Some symptoms require an in-person physical examination. Dr. Ravi Kalapara will advise visiting the clinic or a hospital whenever remote evaluation is not sufficient.",
                "કેટલાક લક્ષણોમાં રૂબરૂ તપાસ જરૂરી હોય છે. જો ઓનલાઈન પરામર્શ પૂરતો ન હોય તો ડૉક્ટર ક્લિનિક અથવા હોસ્પિટલની મુલાકાત લેવાની સલાહ આપશે."
              )}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm
            defaultType="online"
            compactTitle={tr("Online Consultation Request", "ઓનલાઈન કન્સલ્ટેશન વિનંતી")}
          />
        </div>
      </section>

      <EmergencyNotice />
    </div>
  );
}
