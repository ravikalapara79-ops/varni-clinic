"use client";

import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";

export function TestimonialsSection() {
  const { clinic, t, tr } = useClinic();
  const approved = clinic.testimonials.filter((item) => item.approved);

  return (
    <section className="section-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand">
            {tr("Patient Experiences", "દર્દીઓના અનુભવો")}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {tr(
              "Genuine Approved Patient Testimonials",
              "માત્ર પ્રમાણિત અને મંજૂર થયેલા દર્દીઓના પ્રતિસાદ"
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52687c] sm:text-base">
            {tr(
              "We only display verified feedback shared with explicit patient consent and approved by the clinic.",
              "અમે માત્ર દર્દીની સંમતિ અને ક્લિનિકની મંજૂરી સાથે મળેલા સાચા પ્રતિસાદો જ અહીં પ્રદર્શિત કરીએ છીએ."
            )}
          </p>
        </div>

        {approved.length === 0 ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-[#bdd2c9] bg-white p-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-brand-light text-emerald-brand">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-navy">
              {tr("No Published Reviews Yet", "હજુ સુધી કોઈ પ્રતિસાદ પ્રકાશિત થયા નથી")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5a6f82]">
              {tr(
                "To uphold medical ethics and honesty, VARNI CLINIC never uses fabricated reviews or placeholder ratings. Verified patient testimonials approved in the Admin Dashboard will appear here.",
                "તબીબી નૈતિકતા અને પ્રામાણિકતા જાળવવા માટે વર્ણી ક્લિનિક ક્યારેય નકલી રિવ્યૂ કે રેટિંગ મૂકતું નથી. એડમિન ડેશબોર્ડમાંથી મંજૂર થયેલા સાચા પ્રતિસાદો અહીં દેખાશે."
              )}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approved.map((item) => (
              <article key={item.id} className="card-elevated flex flex-col rounded-2xl p-6">
                <MessageSquareQuote
                  className="mb-3 h-7 w-7 text-emerald-brand/70"
                  aria-hidden="true"
                />
                <p className="flex-1 text-sm leading-relaxed text-[#385066]">
                  &ldquo;{t(item.quote)}&rdquo;
                </p>
                <div className="mt-5 border-t border-[#ebf1ee] pt-4">
                  <p className="text-sm font-bold text-navy">{item.patientName}</p>
                  <p className="text-xs text-[#5a6f82]">
                    {t(item.consultationArea)} • {item.locality}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
