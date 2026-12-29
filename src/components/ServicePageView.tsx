"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck } from "lucide-react";
import { ClinicIcon } from "@/components/ClinicIcon";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { ServiceCategory } from "@/types/clinic";

export function ServicePageView({
  category,
  eyebrow,
  title,
  subtitle,
  disclaimer,
  highlights,
  showWeightComingSoon = false,
}: {
  category: ServiceCategory;
  eyebrow: { en: string; gu: string };
  title: { en: string; gu: string };
  subtitle: { en: string; gu: string };
  disclaimer: { en: string; gu: string };
  highlights: Array<{ en: string; gu: string }>;
  showWeightComingSoon?: boolean;
}) {
  const { clinic, t, tr } = useClinic();
  const services = clinic.services.filter((s) => s.category === category && s.isVisible);
  const clinicFee = clinic.fees.find((f) => f.id === "clinic")?.amount ?? 50;
  const onlineFee = clinic.fees.find((f) => f.id === "online")?.amount ?? 100;

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {t(eyebrow)}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {t(title)}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72] sm:text-lg">
              {t(subtitle)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary text-sm sm:text-base">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {tr("Request Consultation", "કન્સલ્ટેશન વિનંતી કરો")}
              </Link>
              <Link href="/online-consultation" className="btn-secondary text-sm sm:text-base">
                {tr(`Online from ₹${onlineFee}`, `ઓનલાઈન ₹${onlineFee} થી`)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {tr("Consultation Areas", "પરામર્શના વિષયો")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#546b80]">
              {t(disclaimer)}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-brand-light px-4 py-2 text-xs font-semibold text-emerald-brand">
            {tr("Clinic Fee:", "ક્લિનિક ફી:")} ₹{clinicFee} •{" "}
            {tr("Online Fee:", "ઓનલાઈન ફી:")} ₹{onlineFee}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 40}>
              <article className="card-elevated flex h-full flex-col rounded-2xl p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-brand-light text-emerald-brand">
                  <ClinicIcon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-navy">{t(service.name)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4f667b]">
                  {t(service.description)}
                </p>
                <div className="mt-5 pt-3 border-t border-[#eff4f2]">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand hover:underline"
                  >
                    {tr("Book consultation", "પરામર્શ બુક કરો")}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Approach Highlights */}
        <div className="mt-14 rounded-2xl border border-[#dce7e2] bg-[#f7fbf9] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
            <h2 className="text-xl font-bold text-navy">
              {tr("Ethical Consultation Approach", "નૈતિક અને પારદર્શક પરામર્શ અભિગમ")}
            </h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl bg-white p-4 text-sm text-[#395167] ring-1 ring-[#e4eeea]"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-brand" />
                <span>{t(h)}</span>
              </li>
            ))}
          </ul>
        </div>

        {showWeightComingSoon && clinic.settings.weightManagementComingSoon && (
          <div className="mt-10 rounded-2xl bg-navy p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-emerald-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {tr("Coming Soon", "ટૂંક સમયમાં આવી રહ્યું છે")}
              </span>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                {tr("Weight Management Guidance", "વેઇટ મેનેજમેન્ટ માર્ગદર્શન")}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {tr(
                  "A structured, sustainable nutrition and lifestyle support program is currently being developed at VARNI CLINIC.",
                  "વર્ણી ક્લિનિક ખાતે સંતુલિત આહાર અને જીવનશૈલી આધારિત વજન વ્યવસ્થાપન પ્રોગ્રામ ટૂંક સમયમાં શરૂ થઈ રહ્યો છે."
                )}
              </p>
            </div>
            <Link
              href="/book-appointment"
              className="mt-5 inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-slate-100 sm:mt-0"
            >
              {tr("Ask About Launch", "શરૂઆત અંગે પૂછો")}
            </Link>
          </div>
        )}
      </section>

      <EmergencyNotice />
    </div>
  );
}
