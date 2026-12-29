"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { EmergencyNotice } from "@/components/EmergencyNotice";

export default function HealthBlogPage() {
  const { clinic, t, tr } = useClinic();
  const articles = clinic.articles.filter((a) => a.published);

  return (
    <div className="pb-16">
      <section className="hero-surface border-b border-[#e4eeea] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
              {tr("Health Awareness", "આરોગ્ય જાગૃતિ")}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {tr("Health Blog & Awareness Articles", "આરોગ્ય બ્લોગ અને માર્ગદર્શક લેખો")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455c72]">
              {tr(
                "Educational articles in English and Gujarati. These posts share general health awareness and are not a substitute for individual medical diagnosis.",
                "અંગ્રેજી અને ગુજરાતીમાં ઉપયોગી આરોગ્ય જાગૃતિ લેખો. આ લેખો માત્ર સામાન્ય માહિતી માટે છે અને વ્યક્તિગત તબીબી નિદાનનો વિકલ્પ નથી."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c2d4cc] bg-[#f7fbf9] p-12 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-emerald-brand" aria-hidden="true" />
            <p className="mt-3 text-base font-bold text-navy">
              {tr("No articles published yet", "હજુ કોઈ લેખ પ્રકાશિત થયા નથી")}
            </p>
            <p className="mt-1 text-sm text-[#5a6f82]">
              {tr(
                "Publish health awareness articles anytime from the Admin Dashboard.",
                "એડમિન ડેશબોર્ડમાંથી ગમે ત્યારે નવા આરોગ્ય લેખો પ્રકાશિત કરી શકો છો."
              )}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/health-blog/${article.slug}`}
                className="card-elevated group flex flex-col rounded-2xl p-6"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-brand">
                  {t(article.category)}
                </span>
                <h2 className="mt-2.5 text-xl font-bold leading-snug text-navy group-hover:text-emerald-brand">
                  {t(article.title)}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4f667b]">
                  {t(article.excerpt)}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#eff4f2] pt-3 text-xs text-[#647b8f]">
                  <span>
                    {article.publishedAt} • {article.readTimeMinutes}{" "}
                    {tr("min read", "મિનિટ વાંચન")}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-brand">
                    {tr("Read", "વાંચો")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <EmergencyNotice />
    </div>
  );
}
