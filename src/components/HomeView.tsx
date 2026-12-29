"use client";

import Link from "next/link";
import {
  ArrowRight,
  Baby,
  CalendarCheck,
  Clock,
  FlaskConical,
  Home,
  Leaf,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { ContactMap } from "@/components/ContactMap";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CLINIC_FAQS } from "@/lib/faqs";

export function HomeView() {
  const { clinic, t, tr, lang } = useClinic();
  const generalServices = clinic.services.filter((s) => s.category === "general" && s.isVisible);
  const skinServices = clinic.services.filter((s) => s.category === "skin_hair" && s.isVisible);
  const clinicFee = clinic.fees.find((f) => f.id === "clinic")?.amount ?? 50;
  const onlineFee = clinic.fees.find((f) => f.id === "online")?.amount ?? 100;
  const homeFee = clinic.fees.find((f) => f.id === "home_visit")?.amount ?? 300;

  const carePillars = [
    {
      href: "/general-healthcare",
      icon: Stethoscope,
      title: tr("General Healthcare", "સામાન્ય આરોગ્ય"),
      desc: tr(
        "Fever, viral illness, cough & cold, diabetes & BP consultation, joint pain, acidity, headaches, and check-ups.",
        "તાવ, શરદી-ઉધરસ, ડાયાબિટીસ અને બીપી પરામર્શ, સાંધાનો દુખાવો, એસિડિટી, માથાનો દુખાવો અને સામાન્ય તપાસ."
      ),
    },
    {
      href: "/skin-hair-care",
      icon: Sparkles,
      title: tr("Skin & Hair Care", "ત્વચા અને વાળ સંભાળ"),
      desc: tr(
        "Acne, pigmentation, fungal infections, eczema, psoriasis, urticaria, vitiligo, dandruff, and hair fall consultations.",
        "ખીલ, પિગમેન્ટેશન, ફંગલ ઇન્ફેક્શન, એક્ઝિમા, સોરાયસિસ, શીળસ, સફેદ ડાઘ, ખોડો અને વાળ ખરવા અંગે પરામર્શ."
      ),
    },
    {
      href: "/child-healthcare",
      icon: Baby,
      title: tr("Child Healthcare", "બાળ આરોગ્ય"),
      desc: tr(
        "Calm, supportive pediatric consultations for seasonal illnesses, recurring colds, digestion, and skin rashes.",
        "બાળકોમાં મોસમી બીમારી, વારંવાર થતી શરદી, પાચન અને ત્વચાની તકલીફો માટે સંવેદનશીલ પરામર્શ."
      ),
    },
    {
      href: "/homoeopathic-consultation",
      icon: Leaf,
      title: tr("Homoeopathic Consultation", "હોમિયોપેથિક પરામર્શ"),
      desc: tr(
        "Individualized constitutional case-taking with clear, realistic guidance and structured follow-ups.",
        "દર્દીના બંધારણ અને ઇતિહાસના આધારે વિગતવાર, વાસ્તવિક અને વ્યક્તિગત હોમિયોપેથિક પરામર્શ."
      ),
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-surface border-b border-[#e6efeb] py-12 sm:py-18 lg:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="animate-fade-up lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
              {tr(
                "Nana Varachha, Surat • Skin, Child & Homoeopathic Care",
                "નાના વરાછા, સુરત • ત્વચા, બાળરોગ અને હોમિયોપેથિક સારવાર"
              )}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              {lang === "en" ? (
                <>
                  Thoughtful Family Care at{" "}
                  <span className="text-emerald-brand">VARNI CLINIC</span>
                </>
              ) : (
                <>
                  <span className="text-emerald-brand">વર્ણી ક્લિનિક</span> ખાતે
                  વિશ્વસનીય કૌટુંબિક આરોગ્ય પરામર્શ
                </>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#455c72] sm:text-lg">
              {tr(
                "Accessible, ethical consultation in Gujarati and English with Dr. Ravi Kalapara. Available in-clinic at Shyamdham Chowk, online, or through scheduled doctor-at-home visits.",
                "ડૉ. રવિ કલાપરા સાથે ગુજરાતી અને અંગ્રેજીમાં સરળ, નૈતિક અને વિગતવાર તબીબી પરામર્શ. શ્યામધામ ચોક ક્લિનિક, ઓનલાઈન અથવા હોમ વિઝિટ દ્વારા ઉપલબ્ધ."
              )}
            </p>

            {/* Doctor credential strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#dce7e2] bg-white/90 px-4 py-3.5 shadow-[0_8px_24px_-16px_rgba(13,34,58,0.12)] sm:w-fit">
              <div>
                <p className="text-sm font-bold text-navy">{t(clinic.settings.doctorName)}</p>
                <p className="text-xs font-medium text-[#52687c]">
                  {clinic.settings.qualification}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-[#dce7e2] sm:block" />
              <div className="text-xs font-semibold text-emerald-brand">
                {tr("Reg. No.:", "રજી. નં.:")} {clinic.settings.registrationNumber}
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/book-appointment" id="hero-book-btn" className="btn-primary px-6 py-3 text-sm sm:text-base">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {tr("Request Appointment", "એપોઇન્ટમેન્ટ વિનંતી કરો")}
              </Link>
              <Link href="/contact" className="btn-secondary px-5 py-3 text-sm sm:text-base">
                <MapPin className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                {tr("Location & Timings", "સરનામું અને સમય")}
              </Link>
            </div>

            {/* Quick transparent facts */}
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-[#e1ebe6] pt-6">
              <div>
                <p className="text-xl font-extrabold text-navy sm:text-2xl">₹{clinicFee}</p>
                <p className="text-xs text-[#5a6f82]">{tr("Clinic Visit", "ક્લિનિક ફી")}</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-navy sm:text-2xl">₹{onlineFee}</p>
                <p className="text-xs text-[#5a6f82]">{tr("Online Consult", "ઓનલાઈન ફી")}</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-navy sm:text-2xl">₹{homeFee}</p>
                <p className="text-xs text-[#5a6f82]">{tr("Home Visit*", "હોમ વિઝિટ*")}</p>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-[#60768a]">
              *{t(clinic.settings.homeVisitNote)}
            </p>
          </div>

          {/* Right visual slot — authentic doctor portrait placeholder (zero fake photo) */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#dce7e2] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(13,34,58,0.16)]">
              <MediaPlaceholder
                slot="doctor_portrait"
                aspectClass="aspect-[4/4.3]"
                className="rounded-2xl"
              />
              <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                <div>
                  <p className="text-sm font-bold text-navy">{t(clinic.settings.doctorName)}</p>
                  <p className="text-xs text-[#556b7f]">{t(clinic.settings.speciality)}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-brand-light px-2.5 py-1 text-[11px] font-bold text-emerald-brand">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {clinic.settings.registrationNumber}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Healthcare Services", "આરોગ્ય સેવાઓ")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {tr(
                "Dedicated Consultation Across Four Core Areas",
                "ચાર મુખ્ય વિભાગોમાં વ્યક્તિગત તબીબી પરામર્શ"
              )}
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5c7286]">
            {tr(
              "All services are offered as medical consultations without guaranteed cure claims.",
              "તમામ સેવાઓ કોઈ પણ અવાસ્તવિક ગેરંટી વગર પ્રામાણિક તબીબી પરામર્શ તરીકે આપવામાં આવે છે."
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {carePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.href} delay={idx * 50}>
                <Link
                  href={pillar.href}
                  className="card-elevated group flex h-full flex-col rounded-2xl p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand-light text-emerald-brand transition group-hover:bg-emerald-brand group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">{pillar.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#50667b]">
                    {pillar.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand">
                    {tr("Explore services", "વિગતવાર જુઓ")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Detailed Consultation Directory (General 7 + Skin & Hair 9) */}
      <section className="section-soft border-y border-[#e6efeb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* General */}
            <div className="rounded-3xl border border-[#dce7e2] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(13,34,58,0.08)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand">
                    {tr("Consultation List", "પરામર્શ યાદી")}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                    {tr("General Healthcare", "સામાન્ય આરોગ્ય")}
                  </h3>
                </div>
                <Link
                  href="/general-healthcare"
                  className="text-sm font-semibold text-emerald-brand hover:underline"
                >
                  {tr("View all", "બધું જુઓ")}
                </Link>
              </div>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {generalServices.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center gap-2.5 rounded-xl bg-[#f6faf8] px-3.5 py-2.5 text-sm font-medium text-navy ring-1 ring-[#e6efeb]"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-brand" />
                    <span>{t(s.name)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skin & Hair */}
            <div className="rounded-3xl border border-[#dce7e2] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(13,34,58,0.08)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand">
                    {tr("Consultation List", "પરામર્શ યાદી")}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                    {tr("Skin & Hair Care", "ત્વચા અને વાળ સંભાળ")}
                  </h3>
                </div>
                <Link
                  href="/skin-hair-care"
                  className="text-sm font-semibold text-emerald-brand hover:underline"
                >
                  {tr("View all", "બધું જુઓ")}
                </Link>
              </div>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                {skinServices.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center gap-2 rounded-xl bg-[#f6faf8] px-3 py-2.5 text-sm font-medium text-navy ring-1 ring-[#e6efeb]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-brand" />
                    <span>{t(s.name)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Fees */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="fees">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
            {tr("Transparent Fees", "પારદર્શક ફી")}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {tr("Consultation Fees", "કન્સલ્ટેશન ફી")}
          </h2>
          <p className="mt-3 text-sm text-[#546b80] sm:text-base">
            {t(clinic.settings.homeVisitNote)}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clinic.fees.map((fee) => (
            <div
              key={fee.id}
              className={`flex flex-col rounded-2xl border p-6 transition ${
                fee.id === "clinic"
                  ? "border-emerald-brand bg-[#f4faf7] shadow-[0_14px_32px_-16px_rgba(5,107,80,0.2)]"
                  : "border-[#dce7e2] bg-white shadow-[0_10px_28px_-16px_rgba(13,34,58,0.08)]"
              }`}
            >
              <h3 className="text-base font-bold text-navy">{t(fee.label)}</h3>
              <p className="mt-1 text-xs text-[#5a6f82]">{t(fee.duration)}</p>
              <p className="mt-5 text-4xl font-extrabold tracking-tight text-navy">
                ₹{fee.amount}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4f667b]">
                {t(fee.description)}
              </p>
              {fee.note && (
                <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                  {t(fee.note)}
                </p>
              )}
              <Link
                href={`/book-appointment?type=${fee.id}`}
                className={`mt-5 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  fee.id === "clinic"
                    ? "bg-emerald-brand text-white hover:bg-emerald-brand-hover"
                    : "border border-[#c5d7cf] text-navy hover:border-navy hover:bg-[#f4f8f6]"
                }`}
              >
                {tr("Request Slot", "વિનંતી કરો")}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Disclaimer */}
      <div className="pb-16">
        <EmergencyNotice />
      </div>

      {/* Home Visit & Online Consultation Split */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#dce7e2] bg-[#f7fbf9] p-7 sm:p-9">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-brand shadow-xs ring-1 ring-[#dce7e2]">
              <Home className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-navy">
              {tr("Doctor-at-Home Visit", "ઘરે બેઠા ડૉક્ટર વિઝિટ")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4b6277] sm:text-base">
              {tr(
                "Scheduled house-call consultation for seniors, patients with limited mobility, or young children within Nana Varachha and nearby areas. Additional charges apply beyond 6 km.",
                "વડીલો, હલનચલનમાં તકલીફ ધરાવતા દર્દીઓ અથવા નાના બાળકો માટે નાના વરાછા અને આસપાસના વિસ્તારોમાં પૂર્વ-નિર્ધારિત હોમ વિઝિટ. 6 કિ.મી.થી વધુ અંતર માટે વધારાનો ચાર્જ લાગુ પડશે."
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/home-visit" className="btn-primary text-sm">
                {tr("Book Home Visit", "હોમ વિઝિટ બુક કરો")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#dce7e2] bg-navy p-7 text-white sm:p-9">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <Video className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold">
              {tr("Online Consultation", "ઓનલાઈન કન્સલ્ટેશન")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {tr(
                "Connect with Dr. Ravi Kalapara via phone, video call, or WhatsApp for suitable non-emergency consultations and follow-ups from anywhere in Gujarat.",
                "ગુજરાતના કોઈ પણ સ્થળેથી યોગ્ય અને સામાન્ય (બિન-ઈમરજન્સી) તકલીફો તથા ફોલો-અપ માટે ડૉ. રવિ કલાપરા સાથે ફોન, વિડિયો કૉલ કે વોટ્સએપ દ્વારા પરામર્શ કરો."
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/online-consultation"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-brand-hover"
              >
                {tr("Start Online Request", "ઓનલાઈન વિનંતી કરો")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Lab Test & Weight Management Coming Soon */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce7e2] bg-white p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-brand-light text-emerald-brand">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy">
                  {tr("Laboratory Test Enquiry", "લેબોરેટરી ટેસ્ટ પૂછપરછ")}
                </h3>
                <p className="mt-1 text-sm text-[#546b80]">
                  {tr(
                    "Ask about routine blood tests and home sample collection coordination.",
                    "નિયમિત બ્લડ ટેસ્ટ અને ઘરેથી સેમ્પલ કલેક્શન અંગે પૂછપરછ કરો."
                  )}
                </p>
              </div>
            </div>
            <Link
              href="/book-appointment#lab-enquiry"
              className="btn-secondary mt-4 shrink-0 px-4 py-2 text-sm sm:mt-0"
            >
              {tr("Enquire", "પૂછપરછ કરો")}
            </Link>
          </div>

          {clinic.settings.weightManagementComingSoon && (
            <div className="flex flex-col justify-between rounded-2xl border border-[#dce7e2] bg-[#f4f8f7] p-6 sm:flex-row sm:items-center sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-navy/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy">
                    {tr("Coming Soon", "ટૂંક સમયમાં આવી રહ્યું છે")}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-navy">
                    {tr("Weight Management Section", "વેઇટ મેનેજમેન્ટ વિભાગ")}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#546b80]">
                    {tr(
                      "Guided nutrition & lifestyle planning launching soon.",
                      "સંતુલિત આહાર અને જીવનશૈલી માર્ગદર્શન ટૂંક સમયમાં."
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Original Clinic Photos Placeholders */}
      <section className="section-soft border-y border-[#e6efeb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
                {tr("Inside the Clinic", "ક્લિનિકની ઝલક")}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {tr("Clinic Photo Gallery", "ક્લિનિક ફોટો ગેલેરી")}
              </h2>
            </div>
            <Link href="/about-clinic" className="text-sm font-semibold text-emerald-brand hover:underline">
              {tr("About VARNI CLINIC", "ક્લિનિક વિશે વધુ જાણો")}
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <MediaPlaceholder slot="clinic_exterior" className="rounded-2xl" />
            <MediaPlaceholder slot="clinic_reception" className="rounded-2xl" />
            <MediaPlaceholder slot="clinic_consultation" className="rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Health Blog Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Health Awareness", "આરોગ્ય જાગૃતિ")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {tr("Recent Health Articles", "તાજેતરના આરોગ્ય લેખો")}
            </h2>
          </div>
          <Link href="/health-blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand hover:underline">
            {tr("View all articles", "બધા લેખો જુઓ")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {clinic.articles.slice(0, 3).map((article) => (
            <Link
              key={article.id}
              href={`/health-blog/${article.slug}`}
              className="card-elevated group flex flex-col rounded-2xl p-6"
            >
              <span className="text-xs font-bold text-emerald-brand">{t(article.category)}</span>
              <h3 className="mt-2 text-lg font-bold leading-snug text-navy group-hover:text-emerald-brand">
                {t(article.title)}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#52687c]">
                {t(article.excerpt)}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#eff4f2] pt-3 text-xs text-[#647b8f]">
                <span>{article.publishedAt}</span>
                <span>
                  {article.readTimeMinutes} {tr("min read", "મિનિટ વાંચન")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Genuine Testimonials (empty state until admin approves real patient feedback) */}
      <TestimonialsSection />

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
            {tr("FAQ", "સામાન્ય પ્રશ્નો")}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {tr("Frequently Asked Questions", "વારંવાર પૂછાતા પ્રશ્નો")}
          </h2>
        </div>
        <FaqAccordion items={CLINIC_FAQS} />
      </section>

      {/* Location & Timings */}
      <section className="section-soft border-t border-[#e6efeb] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Visit VARNI CLINIC", "વર્ણી ક્લિનિકની મુલાકાત લો")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {tr("Clinic Timings & Location", "ક્લિનિકનો સમય અને સરનામું")}
            </h2>
            <p className="mt-2 text-sm text-[#546b80]">{t(clinic.settings.hoursNote)}</p>

            <div className="mt-6 rounded-2xl border border-[#dce7e2] bg-white p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-navy">
                <Clock className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                {tr("Weekly Schedule", "અઠવાડિયાનો સમયપત્રક")}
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
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactMap />
          </div>
        </div>
      </section>
    </div>
  );
}
