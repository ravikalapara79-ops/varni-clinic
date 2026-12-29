"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";

export function ContactMap() {
  const { clinic, t, tr } = useClinic();

  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce7e2] bg-white shadow-[0_12px_34px_-16px_rgba(13,34,58,0.12)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8f0ec] px-5 py-4">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-navy">
              {t(clinic.settings.clinicName)} — {t(clinic.settings.landmark)}
            </p>
            <p className="text-xs text-[#5a6f82]">{t(clinic.settings.address)}</p>
          </div>
        </div>
        {clinic.settings.googleMapsUrl && (
          <a
            href={clinic.settings.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#c8dad2] px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-emerald-brand hover:text-emerald-brand"
          >
            {tr("Open in Google Maps", "ગૂગલ મેપ્સમાં ખોલો")}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="relative h-72 w-full bg-[#edf4f1] sm:h-80">
        <iframe
          title="VARNI CLINIC Location Map — Shyamdham Chowk, Nana Varachha, Surat"
          src={clinic.settings.googleMapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
