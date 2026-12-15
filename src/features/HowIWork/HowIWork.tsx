/** @format */

import { type CSSProperties } from "react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

function HowIWork() {
  const revealRef = useRevealOnView(0.25);
  const stepRevealRef = useRevealOnView(0.35);
  const { language, direction } = useLanguage();
  const copy = translations[language].howIWork;
  const isPersian = language === "fa";

  return (
    <section
      id="how-i-work"
      dir={direction}
      className="section-tight relative scroll-mt-14 overflow-hidden md:scroll-mt-10"
    >
      <div className="container">
        <div ref={revealRef}>
          {/* Header */}
          <div className="flex items-center justify-between border-t border-[var(--line)] pt-7">
            <span
              className={`${
                isPersian ? "text-[var(--ink-muted)]" : "text-[var(--ink-faint)]"
              } ${
                isPersian
                  ? "fa-section-label"
                  : "font-mono text-[15px] uppercase tracking-[0.18em]"
              }`}
            >
              {copy.label}
            </span>

            <span
              className={`${
                isPersian ? "fa-meta fa-meta-medium" : "font-mono text-[15px]"
              } ${
                isPersian ? "text-[var(--ink-muted)]" : "text-[var(--ink-faint)]"
              }`}
            >
              {copy.sectionNumber}
            </span>
          </div>

          {/* Intro */}
          <div
            className="
              mt-12
              grid
              gap-8
              lg:grid-cols-[0.8fr_1.2fr]
              lg:items-end
            "
          >
            <h2 className="text-heading text-start text-[var(--ink)]">
              {copy.headingStart}{" "}
              <span
                className={`text-[var(--accent-strong)] ${
                  isPersian ? "" : "serif-italic"
                }`}
              >
                {copy.headingEmphasis}
              </span>
            </h2>

            <p
              className={`max-w-xl text-start text-[var(--ink-muted)] lg:justify-self-end ${
                isPersian ? "text-lede" : "text-[15px] leading-7"
              }`}
            >
              {copy.introduction}
            </p>
          </div>

          {/* Process */}
          <div
            className={`relative ${isPersian ? "mt-12 lg:mt-14" : "mt-16"}`}
          >
            {/* Desktop Line */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-4
                right-4
                top-4
                hidden
                h-px
                bg-[var(--line)]
                lg:block
              "
            />

            <div
              className={`
                grid
                ${isPersian ? "gap-8" : "gap-10"}
                md:grid-cols-2
                lg:grid-cols-3
                md:gap-8
              `}
            >
              {copy.steps.map((step, index) => (
                <article
                  key={step.number}
                  ref={stepRevealRef}
                  style={
                    { "--reveal-delay": `${index * 0.12}s` } as CSSProperties
                  }
                  className="group relative min-w-0"
                >
                  {/* Marker */}
                  <div
                    className="
                      relative
                      z-10
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <span
                      className={`
                        grid
                        h-8
                        w-8
                        shrink-0
                        place-items-center
                        rounded-full
                        border
                        border-[var(--line-strong)]
                        bg-[var(--surface)]
                        text-[var(--accent-strong)]
                        transition-all
                        duration-300
                        group-hover:border-[var(--accent)]
                        group-hover:text-[var(--accent)]
                        ${
                          isPersian
                            ? "fa-meta fa-meta-medium"
                            : "font-mono text-[9px]"
                        }
                      `}
                    >
                      {step.number}
                    </span>

                    {index < copy.steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="
                          h-px
                          flex-1
                          bg-[var(--line)]
                          lg:hidden
                        "
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`${isPersian ? "mt-6" : "mt-7"} max-w-sm`}>
                    <h3
                      className={`
                        font-display
                        text-[24px]
                        font-medium
                        text-[var(--ink)]
                        text-start
                        transition-colors
                        duration-300
                        group-hover:text-[var(--accent-strong)]
                        ${
                          isPersian
                            ? "fa-card-title fa-card-title-strong"
                            : "text-[24px] font-medium tracking-[-0.04em]"
                        }
                      `}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`
                        mt-3
                        text-start
                        ${isPersian ? "text-[var(--ink-muted)]" : "text-[var(--ink-faint)]"}
                        ${isPersian ? "text-sm" : "text-[14px] leading-7"}
                      `}
                    >
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div
            className={`${isPersian ? "mt-12" : "mt-14"} border-t border-[var(--line)] pt-5`}
          >
            <p
              className={`text-start ${
                isPersian ? "text-[var(--ink-muted)]" : "text-[var(--ink-faint)]"
              } ${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-[11px] uppercase tracking-[0.14em]"
              }`}
            >
              {copy.sequence}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowIWork;
