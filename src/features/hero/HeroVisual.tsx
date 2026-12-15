/** @format */

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const { language, direction } = useLanguage();
  const copy = translations[language].hero.visual;
  const isPersian = language === "fa";
  const stages = isPersian
    ? ["بررسی", "یادگیری", "ساخت", "بازبینی"]
    : ["Analyze", "Learn", "Build", "Review"];

  return (
    <motion.div
      dir={direction}
      initial={{ opacity: 0, x: isPersian ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="relative hidden h-[460px] items-center justify-center lg:flex"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[390px] w-[390px] rounded-full opacity-35 blur-[70px]"
        style={{ background: "radial-gradient(circle, var(--accent-glow), transparent 68%)" }}
      />

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [0, 0.18, 0] }}
        transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[430px] w-full max-w-[410px] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[0_30px_90px_rgba(20,24,40,0.10)]"
      >
        <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-45" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-28 h-72 w-72 rounded-full border border-[var(--accent)]/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-12 -top-16 h-48 w-48 rounded-full border border-dashed border-[var(--line-strong)]/70" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[-112px] start-[-74px] h-64 w-64 rounded-full border border-[var(--line)]" />

        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--ink-faint)]">
            {isPersian ? "رویکرد من" : "MY APPROACH"}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-faint)]"><span dir="ltr">2026</span></span>
        </div>

        <div className="relative mt-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[var(--accent-strong)]" />
            <span className="font-mono text-[9px] tracking-[0.18em] text-[var(--ink-faint)]">
              {isPersian ? "از مسئله تا راه‌حل" : "FROM PROBLEM TO SOLUTION"}
            </span>
          </div>

          <h2 className={`text-[var(--ink)] ${isPersian ? "leading-[1.32]" : "leading-[0.98] tracking-[-0.06em]"}`}>
            <span className={`block ${isPersian ? "fa-card-title fa-card-title-light text-[var(--accent-strong)]" : "text-[2.65rem] font-semibold"}`}>
              {copy.headingStart}
            </span>
            <span className={`mt-1 block ${isPersian ? "fa-card-title fa-card-title-strong" : "serif-italic text-[2.8rem] font-normal"}`}>
              {copy.headingEnd}
            </span>
          </h2>

          <p className={`mt-5 max-w-[315px] text-[13px] leading-[1.8] text-[var(--ink-muted)] ${isPersian ? "fa-hero-note" : ""}`}>
            {copy.description}
          </p>
        </div>

        <div className="relative mt-6 border-t border-[var(--line)] pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--ink-faint)]">
              {isPersian ? "چرخهٔ حل مسئله" : "PROBLEM-SOLVING LOOP"}
            </span>
            <span className="font-mono text-[9px] text-[var(--accent-strong)]">01 — 04</span>
          </div>

          <div className="flex items-center gap-1.5">
            {stages.map((stage, index) => (
              <div key={stage} className="flex min-w-0 flex-1 items-center gap-1.5">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <span className="font-mono text-[9px] text-[var(--accent-strong)]">0{index + 1}</span>
                    <span className="h-px flex-1 bg-[var(--line-strong)]" />
                  </div>
                  <span className={`block truncate text-[10px] font-medium text-[var(--ink-muted)] ${isPersian ? "fa-meta" : ""}`}>
                    {stage}
                  </span>
                </div>
                {index < stages.length - 1 && (
                  <span aria-hidden="true" className="mb-0.5 text-[10px] text-[var(--ink-faint)]">
                    {isPersian ? "←" : "→"}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 end-7 h-1 w-16 rounded-t-full bg-[var(--accent-strong)]/70" />
      </motion.div>
    </motion.div>
  );
}

export default HeroVisual;
