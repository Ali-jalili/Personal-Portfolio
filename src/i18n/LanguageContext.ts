/** @format */

import { createContext, useContext } from "react";

export type Language = "en" | "fa";
export type TextDirection = "ltr" | "rtl";

export const LANGUAGE_STORAGE_KEY = "personal-portfolio-language";

type LanguageContextValue = {
  language: Language;
  direction: TextDirection;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }

  return context;
}
