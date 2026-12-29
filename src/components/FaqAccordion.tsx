"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import type { FaqItem } from "@/types/clinic";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { t } = useClinic();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#dce7e2] bg-white transition"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy transition hover:bg-[#f7fbf9] sm:px-6"
            >
              <span className="text-sm leading-snug sm:text-base">{t(item.question)}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-emerald-brand transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#edf3f0] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#435a70] sm:px-6">
                {t(item.answer)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
