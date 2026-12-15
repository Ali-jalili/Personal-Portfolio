/** @format */

import { motion } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

const ease = [0.23, 1, 0.32, 1] as const;

function CharReveal({ text, italic = false }: { text: string; italic?: boolean }) {
  return (
    <span className={`char-reveal ${italic ? "serif-italic" : ""}`}>
      {text}
    </span>
  );
}

function HeroIntro() {
  const { language, direction } = useLanguage();
  const copy = translations[language].hero;
  const isPersian = language === "fa";

  return (
    <div className="relative z-[1]" dir={direction}>
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease,
        }}
        className={`fa-hero-eyebrow flex flex-wrap items-center gap-x-4 gap-y-2 ${isPersian ? "fa-hero-eyebrow-persian" : ""}`}
      >
        <span
          className={`text-xs text-[var(--ink-faint)] ${
            isPersian ? "fa-eyebrow" : "font-mono uppercase tracking-[0.16em]"
          }`}
        >
          {copy.role}
        </span>

        <span
          className={`inline-flex items-center gap-2 text-xs text-[var(--ink-faint)] ${
            isPersian ? "fa-eyebrow" : "font-mono uppercase tracking-[0.16em]"
          }`}
        >
          <span
            aria-hidden="true"
            className="
              relative
              h-1.5
              w-1.5
              rounded-full
              bg-[var(--ok)]
              before:absolute
              before:inset-0
              before:animate-pulse-ring
              before:rounded-full
              before:bg-[var(--ok)]
            "
          />
          {copy.availability}
        </span>
      </motion.div>

      {/* Name */}
      <h1
        aria-label={copy.nameAccessible}
        className={`hero-name mt-4 text-mega text-[var(--ink)] ${isPersian ? "fa-hero-name" : ""}`}
      >
        <span aria-hidden="true" className={`fa-hero-name-line block ${isPersian ? "fa-hero-name-first" : ""}`} dir={isPersian ? "rtl" : "ltr"}>
          <CharReveal text={copy.nameFirst} />
        </span>

        <span aria-hidden="true" className={`fa-hero-name-line block ${isPersian ? "fa-hero-name-second" : ""}`} dir={isPersian ? "rtl" : "ltr"}>
          <CharReveal text={copy.nameLast} italic={!isPersian} />

          {!isPersian && (
            <span className="serif-italic text-[var(--accent-strong)]">.</span>
          )}
        </span>
      </h1>

      {/* Description */}
      <p
        className={`fa-hero-description mt-6 block max-w-[58ch] text-lede text-[var(--ink-muted)] ${
          isPersian ? "fa-hero-description" : ""
        }`}
      >
        {copy.description}
      </p>
    </div>
  );
}

export default HeroIntro;
