"use client";

import { Building2, ImagePlus, Stethoscope, UserRound } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import type { MediaSlot } from "@/types/clinic";

interface MediaPlaceholderProps {
  slot: MediaSlot;
  aspectClass?: string;
  className?: string;
  compact?: boolean;
  labelOverride?: { en: string; gu: string };
}

const SLOT_META: Record<
  MediaSlot,
  {
    title: { en: string; gu: string };
    hint: { en: string; gu: string };
  }
> = {
  logo: {
    title: { en: "Clinic Logo", gu: "ક્લિનિક લોગો" },
    hint: { en: "Upload original logo in Admin", gu: "એડમિન પેનલમાંથી લોગો અપલોડ કરો" },
  },
  doctor_portrait: {
    title: { en: "Dr. Ravi Kalapara — Photo Slot", gu: "ડૉ. રવિ કલાપરા — ફોટો સ્થાન" },
    hint: {
      en: "Original doctor portrait can be uploaded from Admin Dashboard",
      gu: "એડમિન ડેશબોર્ડમાંથી મૂળ ડૉક્ટરનો ફોટો અપલોડ કરી શકાશે",
    },
  },
  clinic_exterior: {
    title: { en: "VARNI CLINIC — Exterior Photo", gu: "વર્ણી ક્લિનિક — બહારનો ફોટો" },
    hint: {
      en: "Placeholder for original clinic facade photo",
      gu: "મૂળ ક્લિનિકના ફોટા માટે સ્થાન",
    },
  },
  clinic_reception: {
    title: { en: "Reception & Waiting Area", gu: "રિસેપ્શન અને પ્રતીક્ષા ખંડ" },
    hint: {
      en: "Placeholder for original reception photo",
      gu: "મૂળ રિસેપ્શનના ફોટા માટે સ્થાન",
    },
  },
  clinic_consultation: {
    title: { en: "Consultation Room", gu: "કન્સલ્ટેશન રૂમ" },
    hint: {
      en: "Placeholder for original consultation room photo",
      gu: "મૂળ કન્સલ્ટેશન રૂમના ફોટા માટે સ્થાન",
    },
  },
};

export function MediaPlaceholder({
  slot,
  aspectClass = "aspect-[4/3]",
  className = "",
  compact = false,
  labelOverride,
}: MediaPlaceholderProps) {
  const { clinic, t, lang } = useClinic();
  const uploaded = clinic.media.find((m) => m.slot === slot);

  if (uploaded) {
    return (
      <div className={`relative overflow-hidden bg-[#f2f7f5] ${aspectClass} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={uploaded.url}
          alt={t(uploaded.alt)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const meta = SLOT_META[slot];
  const Icon =
    slot === "doctor_portrait"
      ? UserRound
      : slot === "logo"
        ? Stethoscope
        : slot === "clinic_exterior"
          ? Building2
          : ImagePlus;

  if (compact && slot === "logo") {
    return (
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-brand text-white shadow-sm ${className}`}
        aria-label={lang === "gu" ? "વર્ણી ક્લિનિક લોગો સ્થાન" : "VARNI CLINIC Logo Placeholder"}
      >
        <Stethoscope className="h-5 w-5" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-dashed border-[#b6cbc2] bg-gradient-to-br from-[#f3f8f6] via-[#ffffff] to-[#eaf3ef] px-6 py-8 text-center ${aspectClass} ${className}`}
      role="img"
      aria-label={labelOverride ? t(labelOverride) : t(meta.title)}
    >
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-brand shadow-[0_8px_24px_-12px_rgba(13,34,58,0.18)] ring-1 ring-[#dce7e2]">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-navy">
        {labelOverride ? t(labelOverride) : t(meta.title)}
      </p>
      {!compact && (
        <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#5a6f82]">
          {t(meta.hint)}
        </p>
      )}
    </div>
  );
}
