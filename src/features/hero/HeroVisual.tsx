/** @format */

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const { language, direction } = useLanguage();
  const copy = translations[language].hero.visual;
  const isPersian = language === "fa";
  const titleLines = isPersian
    ? [copy.withCuriosity, copy.build]
    : [copy.build, copy.withCuriosity];

  return (
    <motion.div
      dir={direction}
      initial={{ opacity: 0, x: isPersian ? -24 : 24 }}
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
            -end-24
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
              isPersian ? "fa-meta fa-meta-medium" : "font-mono uppercase tracking-[0.18em]"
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
              isPersian ? "fa-eyebrow" : "font-mono uppercase tracking-[0.2em]"
            }`}
          >
            {copy.personalNote}
          </span>

          <h2
            className={`mt-5 ${
              isPersian ? "leading-[1.35]" : "tracking-[-0.055em]"
            }`}
          >
            {titleLines.map((line, index) => (
              <span
                key={line}
                className={`block text-[var(--ink)] ${
                  isPersian
                    ? index === 0
                      ? "fa-card-title fa-card-title-light text-[var(--accent-strong)]"
                      : "fa-card-title fa-card-title-strong"
                    : index === 0
                      ? "text-5xl font-semibold"
                      : "text-5xl serif-italic"
                }`}
              >
                {line}
              </span>
            ))}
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
        <div className="absolute [inset-inline:1.75rem] [inset-block-end:1.75rem]">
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
                isPersian ? "fa-meta" : "font-mono uppercase tracking-[0.14em]"
              }`}
            >
              {copy.problemSolving}
            </span>

            <span
              className={`text-[9px] text-[var(--accent-strong)] ${
                isPersian ? "fa-meta" : "font-mono uppercase tracking-[0.14em]"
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
