"use client";

import { CheckCircle2, Home, MapPin } from "lucide-react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";

export default function HomeVisitPage() {
  const { clinic, t, tr } = useClinic();
  const homeFee = clinic.fees.find((f) => f.id === "home_visit")?.amount ?? 300;
  const emergencyFee = clinic.fees.find((f) => f.id === "emergency_visit")?.amount ?? 500;

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Doctor-at-Home Service", "ઘરે બેઠા ડૉક્ટર સેવા")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {tr("Scheduled Home Visit in Surat", "સુરતમાં નિર્ધારિત હોમ વિઝિટ")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72] sm:text-lg">
              {tr(
                "Convenient doctor-at-home consultation requests for senior citizens, bedridden patients, and young children around Nana Varachha.",
                "વડીલો, પથારીવશ દર્દીઓ અને નાના બાળકો માટે નાના વરાછા અને આસપાસના વિસ્તારોમાં સુવિધાજનક હોમ વિઝિટ વિનંતી."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-emerald-brand/40 bg-[#f4faf7] p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-navy">
                  {tr("Home Visit", "હોમ વિઝિટ")}
                </span>
                <Home className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-navy">₹{homeFee}</p>
              <p className="mt-1 text-xs text-[#4b6277]">
                {tr("Within 6 km of Shyamdham Chowk", "શ્યામધામ ચોકથી 6 કિ.મી.ની અંદર")}
              </p>
            </div>
            <div className="rounded-2xl border border-[#dce7e2] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-navy">
                  {tr("Emergency Visit*", "ઈમરજન્સી વિઝિટ*")}
                </span>
                <MapPin className="h-5 w-5 text-navy" aria-hidden="true" />
              </div>
              <p className="mt-2 text-3xl font-extrabold text-navy">₹{emergencyFee}</p>
              <p className="mt-1 text-xs text-[#4b6277]">
                {tr(
                  "Priority non-hospital house call (subject to availability)",
                  "ડૉક્ટરની ઉપલબ્ધતા મુજબ તાત્કાલિક ઘરેલુ મુલાકાત"
                )}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            <strong className="font-bold">
              {tr("Distance Notice:", "અંતર અંગે સૂચના:")}
            </strong>{" "}
            {t(clinic.settings.homeVisitNote)}
          </div>

          <div className="rounded-2xl border border-[#dce7e2] bg-white p-6">
            <h2 className="text-base font-bold text-navy">
              {tr("How Home Visit Booking Works", "હોમ વિઝિટ કેવી રીતે બુક થાય છે")}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#4a6277]">
              {[
                tr(
                  "Submit your preferred date, time, and area using this request form.",
                  "આ ફોર્મમાં પસંદગીની તારીખ, સમય અને તમારો વિસ્તાર મોકલો."
                ),
                tr(
                  "Clinic confirms doctor availability and exact charges (if beyond 6 km).",
                  "ક્લિનિક ડૉક્ટરની ઉપલબ્ધતા અને (6 કિ.મી.થી વધુ હોય તો) ચાર્જની પુષ્ટિ કરશે."
                ),
                tr(
                  "Appointment is confirmed only after phone/WhatsApp approval.",
                  "ફોન અથવા વોટ્સએપ દ્વારા પુષ્ટિ થયા પછી જ વિઝિટ કન્ફર્મ ગણાશે."
                ),
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm
            defaultType="home_visit"
            compactTitle={tr("Doctor-at-Home Visit Request", "ડૉક્ટર હોમ વિઝિટ વિનંતી")}
          />
        </div>
      </section>

      <EmergencyNotice />
    </div>
  );
}
