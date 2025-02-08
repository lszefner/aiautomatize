"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { en } from "../translations/en";
import { es } from "../translations/es";
import { fr } from "../translations/fr";
import type { TranslationKeys } from "../translations/types";

export type Language = "en" | "es" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKeys;
}

const translations: Record<Language, TranslationKeys> = {
  en,
  es,
  fr,
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    // Try to get language from localStorage first
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && ["en", "es", "fr"].includes(savedLang)) {
      setLanguage(savedLang);
      return;
    }

    // Get user's browser language and region
    const userLang = navigator.language.toLowerCase();

    // Check for specific regions/languages
    if (
      userLang.startsWith("es") ||
      userLang.includes("419") || // Latin America
      userLang.includes("mx") || // Mexico
      userLang.includes("ar") || // Argentina
      userLang.includes("co") || // Colombia
      userLang.includes("cl")
    ) {
      // Chile
      setLanguage("es");
    } else if (
      userLang.startsWith("fr") ||
      userLang.includes("be") || // Belgium
      userLang.includes("ch")
    ) {
      // Switzerland
      setLanguage("fr");
    }
    // Default to English for all other cases
  }, []);

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem("language", language);
    // Update HTML lang attribute
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
