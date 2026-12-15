/** @format */

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

function HeroVisual({
  variant = "desktop",
}: {
  variant?: "mobile" | "desktop";
}) {
  const reduceMotion = useReducedMotion();
  const { language, direction } = useLanguage();
  const copy = translations[language].hero.visual;
  const isPersian = language === "fa";
  const focusAreas = copy.focusAreas;

  if (variant === "mobile") {
    return (
      <motion.div
        dir={direction}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.58, ease: [0.23, 1, 0.32, 1] }}
        className="relative mt-8 w-full overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_16px_44px_rgba(20,24,40,0.07)] lg:hidden"
      >
        <div
          aria-hidden="true"
          className="grid-bg pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-16 -top-20 h-48 w-48 rounded-full border border-[var(--accent)]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-8 -top-12 h-32 w-32 rounded-full border border-dashed border-[var(--line-strong)]/60"
        />

        <div className="relative flex items-center justify-between">
          <span
            className={`text-[9px] tracking-[0.16em] text-[var(--ink-faint)] ${isPersian ? "fa-eyebrow" : "font-mono uppercase"}`}
          >
            {copy.eyebrow}
          </span>
          <span className="font-mono text-[9px] text-[var(--ink-faint)]">
            <span dir="ltr">2026</span>
          </span>
        </div>

        <div className="relative mt-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-px w-6 bg-[var(--accent-strong)]" />
            <span className="font-mono text-[8px] tracking-[0.14em] text-[var(--ink-faint)]">
              {copy.sectionLabel}
            </span>
          </div>
          <h2
            className={`text-[var(--ink)] ${isPersian ? "leading-[1.35]" : "leading-[1.02] tracking-[-0.045em]"}`}
          >
            <span
              className={`block ${isPersian ? "fa-card-title fa-card-title-light text-[var(--accent-strong)]" : "text-[1.9rem] font-semibold"}`}
            >
              {copy.headingStart}
            </span>
            <span
              className={`mt-0.5 block ${isPersian ? "fa-card-title fa-card-title-strong" : "serif-italic text-[2rem] font-normal"}`}
            >
              {copy.headingEnd}
            </span>
          </h2>
          <p
            className={`mt-4 w-full text-[13px] leading-[1.9] text-[var(--ink-muted)] ${isPersian ? "fa-hero-note" : ""}`}
          >
            {copy.description}
          </p>
        </div>

        <div className="relative mt-5 border-t border-[var(--line)] pt-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span
              className={`text-[9px] tracking-[0.14em] text-[var(--ink-faint)] ${isPersian ? "fa-eyebrow" : "font-mono uppercase"}`}
            >
              {copy.focusLabel}
            </span>
            <span className="font-mono text-[9px] text-[var(--accent-strong)]">
              03 / 03
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-[9px] font-medium text-[var(--ink-muted)] ${isPersian ? "fa-meta" : "font-mono tracking-[0.01em]"}`}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-strong)]" />
                {area}
              </span>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 end-6 h-1 w-14 rounded-t-full bg-[var(--accent-strong)]/70"
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      dir={direction}
      initial={{ opacity: 0, x: isPersian ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="relative hidden min-h-[460px] items-center justify-center py-3 lg:flex"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[390px] w-[390px] rounded-full opacity-35 blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent-glow), transparent 68%)",
        }}
      />

      <motion.div
        animate={
          reduceMotion ? undefined : { y: [0, -5, 0], rotate: [0, 0.18, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative h-auto min-h-[430px] w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-9 shadow-[0_30px_90px_rgba(20,24,40,0.10)]"
      >
        <div
          aria-hidden="true"
          className="grid-bg pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-28 h-72 w-72 rounded-full border border-[var(--accent)]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-12 -top-16 h-48 w-48 rounded-full border border-dashed border-[var(--line-strong)]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-112px] start-[-74px] h-64 w-64 rounded-full border border-[var(--line)]"
        />

        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--ink-faint)]">
            {copy.eyebrow}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-faint)]">
            <span dir="ltr">2026</span>
          </span>
        </div>

        <div className="relative mt-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[var(--accent-strong)]" />
            <span className="font-mono text-[9px] tracking-[0.18em] text-[var(--ink-faint)]">
              {copy.sectionLabel}
            </span>
          </div>

          <h2
            className={`text-[var(--ink)] ${isPersian ? "leading-[1.32]" : "leading-[0.98] tracking-[-0.06em]"}`}
          >
            <span
              className={`block ${isPersian ? "fa-card-title fa-card-title-light text-[var(--accent-strong)]" : "text-[2.65rem] font-semibold"}`}
            >
              {copy.headingStart}
            </span>
            <span
              className={`mt-1 block ${isPersian ? "fa-card-title fa-card-title-strong" : "serif-italic text-[2.8rem] font-normal"}`}
            >
              {copy.headingEnd}
            </span>
          </h2>

          <p
            className={`mt-5 w-full text-[13px] leading-[1.8] text-[var(--ink-muted)] ${isPersian ? "fa-hero-note" : ""}`}
          >
            {copy.description}
          </p>
        </div>

        <div className="relative mt-6 border-t border-[var(--line)] pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span
              className={`text-[9px] tracking-[0.16em] text-[var(--ink-faint)] ${isPersian ? "fa-eyebrow" : "font-mono uppercase"}`}
            >
              {copy.focusLabel}
            </span>
            <span className="font-mono text-[9px] text-[var(--accent-strong)]">
              03 / 03
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className={`flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-2 text-[9px] font-medium text-[var(--ink-muted)] ${isPersian ? "fa-meta" : "font-mono tracking-[0.02em]"}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-strong)]" />
                {area}
              </span>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 end-7 h-1 w-16 rounded-t-full bg-[var(--accent-strong)]/70"
        />
      </motion.div>
    </motion.div>
  );
}

export default HeroVisual;
