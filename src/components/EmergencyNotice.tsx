"use client";

import { AlertTriangle, PhoneCall } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";

export function EmergencyNotice({ compact = false }: { compact?: boolean }) {
  const { clinic, t, tr } = useClinic();

  if (compact) {
    return (
      <div
        role="note"
        className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold">
            {tr("Emergency Notice:", "ઈમરજન્સી સૂચના:")}
          </strong>{" "}
          {t(clinic.settings.emergencyNotice)}
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label={tr("Emergency Disclaimer", "ઈમરજન્સી સૂચના")}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50/75 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-red-900 sm:text-base">
              {tr(
                "Not a Substitute for Hospital Emergency Services",
                "હોસ્પિટલની ઈમરજન્સી સેવાનો વિકલ્પ નથી"
              )}
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-red-900/85">
              {t(clinic.settings.emergencyNotice)}
            </p>
          </div>
        </div>
        <a
          href="tel:108"
          id="emergency-call-108"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          {tr("Call 108 Ambulance", "108 એમ્બ્યુલન્સ")}
        </a>
      </div>
    </section>
  );
}
