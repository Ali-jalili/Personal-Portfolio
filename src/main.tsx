/** @format */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {
  LANGUAGE_STORAGE_KEY,
  LanguageProvider,
} from "./i18n/LanguageProvider";
import vazirmatnFontUrl from "./assets/fonts/Vazirmatn-Variable.woff2?url";
// Preload only the faces used by the language selected before first render.
import bricolageFontUrl from "./assets/fonts/BricolageGrotesque-SemiBold.woff2?url";
import instrumentSerifItalicUrl from "./assets/fonts/InstrumentSerif-Italic.woff2.woff2?url";

function preloadFont(href: string) {
  const fontPreload = document.createElement("link");
  fontPreload.rel = "preload";
  fontPreload.as = "font";
  fontPreload.type = "font/woff2";
  fontPreload.crossOrigin = "anonymous";
  fontPreload.href = href;
  document.head.appendChild(fontPreload);
}

let savedLanguage: string | null = null;

try {
  savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
} catch {
  // Use the English-first preload if browser storage is unavailable.
}

if (savedLanguage === "fa") {
  preloadFont(vazirmatnFontUrl);
} else {
  preloadFont(bricolageFontUrl);
  preloadFont(instrumentSerifItalicUrl);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
