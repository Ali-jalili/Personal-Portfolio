/** @format */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
// Preload the hero's Semibold face so it is ready before the name is rendered.
import bricolageFontUrl from "./assets/fonts/BricolageGrotesque-SemiBold.woff2?url";
import instrumentSerifItalicUrl from "./assets/fonts/InstrumentSerif-Italic.woff2.woff2?url";

const fontPreload = document.createElement("link");
fontPreload.rel = "preload";
fontPreload.as = "font";
fontPreload.type = "font/woff2";
fontPreload.href = bricolageFontUrl;
document.head.appendChild(fontPreload);

const serifFontPreload = document.createElement("link");
serifFontPreload.rel = "preload";
serifFontPreload.as = "font";
serifFontPreload.type = "font/woff2";
serifFontPreload.href = instrumentSerifItalicUrl;
document.head.appendChild(serifFontPreload);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
