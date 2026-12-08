"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Language, TRANSLATIONS } from "@/data/translations";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof TRANSLATIONS)[Language];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("kanya_sa_lang");
    if (saved === "en" || saved === "ta") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem("kanya_sa_lang", next);
    document.documentElement.lang = next;
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "ta" : "en");
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider
        value={{
          lang,
          setLang,
          toggleLang,
          t: TRANSLATIONS[lang],
        }}
      >
        {children}
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
