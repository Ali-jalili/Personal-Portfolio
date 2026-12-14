/** @format */

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { translations } from "./translations";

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
    const metadata = translations[language].seo;

    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = metadata.title;

    const metaContent: Record<string, string> = {
      'meta[name="description"]': metadata.description,
      'meta[property="og:title"]': metadata.ogTitle,
      'meta[property="og:description"]': metadata.ogDescription,
      'meta[name="twitter:title"]': metadata.twitterTitle,
      'meta[name="twitter:description"]': metadata.twitterDescription,
    };

    for (const [selector, content] of Object.entries(metaContent)) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = content;
    }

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
