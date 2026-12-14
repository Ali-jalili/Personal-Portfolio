/** @format */

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

export type Language = "en" | "fa";
export type TextDirection = "ltr" | "rtl";

type LanguageContextValue = {
  language: Language;
  direction: TextDirection;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

export const LANGUAGE_STORAGE_KEY = "personal-portfolio-language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return savedLanguage === "en" || savedLanguage === "fa"
      ? savedLanguage
      : "fa";
  } catch {
    return "fa";
  }
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const direction: TextDirection = language === "fa" ? "rtl" : "ltr";

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language still works for this session if storage is unavailable.
    }
  }, [direction, language]);

  const value = useMemo(
    () => ({
      language,
      direction,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "en" ? "fa" : "en")),
    }),
    [direction, language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }

  return context;
}
