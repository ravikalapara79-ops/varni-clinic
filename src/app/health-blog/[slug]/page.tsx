"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarCheck, ShieldCheck } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";

export default function HealthArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { clinic, lang, t, tr } = useClinic();
  const article = clinic.articles.find((a) => a.slug === params?.slug && a.published);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy">
          {tr("Article not found", "લેખ મળ્યો નથી")}
        </h1>
        <p className="mt-2 text-sm text-[#546b80]">
          {tr(
            "This health awareness article may have been moved or unpublished.",
            "આ આરોગ્ય લેખ ઉપલબ્ધ નથી અથવા અપ્રકાશિત કરવામાં આવ્યો છે."
          )}
        </p>
        <Link href="/health-blog" className="btn-primary mt-6 inline-flex">
          <ArrowLeft className="h-4 w-4" />
          {tr("Back to Health Blog", "આરોગ્ય બ્લોગ પર પાછા જાઓ")}
        </Link>
      </div>
    );
  }

  const paragraphs = article.content[lang] || article.content.en;

  return (
    <article className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/health-blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {tr("Back to Health Blog", "આરોગ્ય બ્લોગ પર પાછા જાઓ")}
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-emerald-brand">
            {t(article.category)}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
            {t(article.title)}
          </h1>
          <p className="mt-3 text-xs text-[#647b8f]">
            {tr("Published:", "પ્રકાશિત:")} {article.publishedAt} • {article.readTimeMinutes}{" "}
            {tr("min read", "મિનિટ વાંચન")} • {t(clinic.settings.clinicName)}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-5 text-base leading-relaxed text-[#385066]">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#dce7e2] bg-[#f7fbf9] p-5 text-sm text-[#496177]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
          <p>
            {tr(
              "Disclaimer: This educational article is for general awareness only and does not provide personalized medical diagnosis or guaranteed treatment outcomes.",
              "અસ્વીકરણ: આ લેખ માત્ર સામાન્ય આરોગ્ય જાગૃતિ માટે છે અને વ્યક્તિગત તબીબી નિદાન અથવા કોઈ નિશ્ચિત પરિણામની ગેરંટી આપતો નથી."
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white">
          <div>
            <p className="text-base font-bold">
              {tr("Have questions about a health concern?", "કોઈ આરોગ્ય સમસ્યા અંગે પ્રશ્ન છે?")}
            </p>
            <p className="text-xs text-slate-300">
              {tr(
                "Request an in-clinic or online consultation with Dr. Ravi Kalapara.",
                "ડૉ. રવિ કલાપરા સાથે ક્લિનિક અથવા ઓનલાઈન પરામર્શ માટે વિનંતી કરો."
              )}
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-brand-hover"
          >
            <CalendarCheck className="h-4 w-4" />
            {tr("Book Appointment", "એપોઇન્ટમેન્ટ")}
          </Link>
        </div>
      </div>

      <EmergencyNotice />
    </article>
  );
}
