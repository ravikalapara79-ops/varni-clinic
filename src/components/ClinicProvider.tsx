"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Language, LocalizedText, PublicClinicPayload } from "@/types/clinic";

interface ClinicContextValue {
  clinic: PublicClinicPayload;
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: LocalizedText | undefined, fallback?: string) => string;
  tr: (en: string, gu: string) => string;
  refreshClinic: () => Promise<void>;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

const LANG_STORAGE_KEY = "varni_clinic_lang";

export function ClinicProvider({
  initialData,
  children,
}: {
  initialData: PublicClinicPayload;
  children: React.ReactNode;
}) {
  const [clinic, setClinic] = useState<PublicClinicPayload>(initialData);
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "gu" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "gu" : "en");
  }, [lang, setLang]);

  const t = useCallback(
    (text: LocalizedText | undefined, fallback = "") => {
      if (!text) return fallback;
      return text[lang] || text.en || fallback;
    },
    [lang]
  );

  const tr = useCallback((en: string, gu: string) => (lang === "gu" ? gu : en), [lang]);

  const refreshClinic = useCallback(async () => {
    try {
      const res = await fetch("/api/clinic-data", { cache: "no-store" });
      if (res.ok) {
        const fresh = (await res.json()) as PublicClinicPayload;
        setClinic(fresh);
      }
    } catch {
      // ignore transient refresh failure
    }
  }, []);

  return (
    <ClinicContext.Provider value={{ clinic, lang, setLang, toggleLang, t, tr, refreshClinic }}>
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error("useClinic must be used within ClinicProvider");
  return ctx;
}
