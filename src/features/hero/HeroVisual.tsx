/** @format */

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = translations[language].hero.visual;
  const isPersian = language === "fa";

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.2,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="
        relative
        hidden
        h-[430px]
        items-center
        justify-center
        lg:flex
      "
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          h-[360px]
          w-[360px]
          rounded-full
          opacity-30
          blur-[48px]
          md:blur-[100px]
        "
        style={{
          background:
            "radial-gradient(circle, var(--accent-glow), transparent 68%)",
        }}
      />

      {/* Main card */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -6, 0],
                rotate: [0, 0.3, 0],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="
          relative
          h-[410px]
          w-full
          max-w-[400px]
          overflow-hidden
          rounded-[2rem]
          border
          border-[var(--line)]
          bg-[var(--surface)]
          p-7
          shadow-[0_30px_80px_rgba(20,24,40,0.09)]
        "
      >
        {/* Background */}
        <div
          aria-hidden="true"
          className="
            grid-bg
            pointer-events-none
            absolute
            inset-0
            opacity-40
          "
        />

        {/* Decorative ring */}
        <div
          aria-hidden="true"
          className="
            absolute
            -right-24
            -top-24
            h-64
            w-64
            rounded-full
            border
            border-[var(--accent)]/10
          "
        />

        {/* Header */}
        <div className="relative flex items-center justify-between">
          <span
            className={`text-[10px] text-[var(--ink-faint)] ${
              isPersian ? "font-sans" : "font-mono uppercase tracking-[0.18em]"
            }`}
          >
            <span dir={isPersian ? "rtl" : "ltr"}>
              {translations[language].hero.nameFull}
            </span>
          </span>

          <span
            className="
              font-mono
              text-[10px]
              text-[var(--ink-faint)]
            "
          >
            <span dir="ltr">2026</span>
          </span>
        </div>

        {/* Main message */}
        <div className="relative mt-8">
          <span
            className={`text-[10px] text-[var(--accent-strong)] ${
              isPersian ? "font-sans" : "font-mono uppercase tracking-[0.2em]"
            }`}
          >
            {copy.personalNote}
          </span>

          <h2
            className={`mt-5 ${
              isPersian ? "leading-[1.35]" : "tracking-[-0.055em]"
            }`}
          >
            <span
              className="
                block
                text-5xl
                font-semibold
                text-[var(--ink)]
              "
            >
              {copy.build}
            </span>

            <span
              className={`block text-5xl text-[var(--ink)] ${
                isPersian ? "font-sans" : "serif-italic"
              }`}
            >
              {copy.withCuriosity}
            </span>
          </h2>

          <p
            className="
              mt-5
              max-w-[260px]
              text-sm
              leading-6
              text-[var(--ink-muted)]
            "
          >
            {copy.note}
          </p>
        </div>

        {/* Bottom mindset */}
        <div className="absolute bottom-7 left-7 right-7">
          <div className="h-px bg-[var(--line)]" />

          <div
            className="
              mt-5
              flex
              items-center
              justify-between
            "
          >
            <span
              className={`text-[9px] text-[var(--ink-faint)] ${
                isPersian ? "font-sans" : "font-mono uppercase tracking-[0.14em]"
              }`}
            >
              {copy.problemSolving}
            </span>

            <span
              className={`text-[9px] text-[var(--accent-strong)] ${
                isPersian ? "font-sans" : "font-mono uppercase tracking-[0.14em]"
              }`}
            >
              {copy.productThinking}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default HeroVisual;
