/** @format */

import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";

function Currently() {
  const revealRef = useRevealOnView(0.3);
  const { language, direction } = useLanguage();
  const copy = translations[language].currently;
  const isPersian = language === "fa";

  return (
    <section
      id="currently"
      dir={direction}
      className="section-tight relative"
    >
      <div className="container">
        <div ref={revealRef} className="border-t border-[var(--line)] pt-7">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span
              className={`text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-section-label"
                  : "font-mono text-[15px] uppercase tracking-[0.18em]"
              }`}
            >
              {copy.label}
            </span>

            <span
              dir={direction}
              className={`${
                isPersian ? "fa-meta fa-meta-medium" : "font-mono text-[15px]"
              } text-[var(--ink-faint)]`}
            >
              {copy.sectionNumber}
            </span>
          </div>

          {/* Content */}
          <div className="mt-10 max-w-3xl">
            <h2
              className="
                text-heading
                text-start
                text-[var(--ink)]
              "
            >
              {copy.headingStart}{" "}
              <span
                className={`${
                  isPersian ? "font-sans" : "serif-italic"
                } text-[var(--accent-strong)]`}
              >
                {copy.headingEmphasis}
              </span>
            </h2>

            <p
              className={`mt-5 max-w-2xl text-start text-[var(--ink-muted)] ${
                isPersian ? "text-lede" : "text-[15px] leading-7"
              }`}
            >
              {copy.introduction}
            </p>
          </div>

          {/* Current Focus */}
          <div
            className="
              mt-10
              border-t
              border-[var(--line)]
              pt-5
            "
          >
            <div
              className="
                grid
                gap-5
                md:grid-cols-3
                md:gap-8
              "
            >
              {/* Building */}
              <div className="min-w-0">
                <span
                  className={`block text-start text-[var(--ink-faint)] ${
                    isPersian
                      ? "fa-meta fa-meta-medium"
                      : "font-mono text-[11px] uppercase tracking-[0.15em]"
                  }`}
                >
                  {copy.focus.building.label}
                </span>

                <p
                  className="
                    mt-2
                    text-start
                    text-sm
                    text-[var(--ink)]
                  "
                >
                  {copy.focus.building.description}
                </p>
              </div>

              {/* Exploring */}
              <div className="min-w-0 border-t border-[var(--line)] pt-3 md:border-s md:border-t-0 md:pt-0 md:ps-6">
                <span
                  className={`block text-start text-[var(--ink-faint)] ${
                    isPersian
                      ? "fa-meta fa-meta-medium"
                      : "font-mono text-[11px] uppercase tracking-[0.15em]"
                  }`}
                >
                  {copy.focus.exploring.label}
                </span>

                <p
                  className="
                    mt-2
                    text-start
                    text-sm
                    text-[var(--ink)]
                  "
                >
                  {copy.focus.exploring.description}
                </p>
              </div>

              {/* Goal */}
              <div className="min-w-0 border-t border-[var(--line)] pt-3 md:border-s md:border-t-0 md:pt-0 md:ps-6">
                <span
                  className={`block text-start text-[var(--ink-faint)] ${
                    isPersian
                      ? "fa-meta fa-meta-medium"
                      : "font-mono text-[11px] uppercase tracking-[0.15em]"
                  }`}
                >
                  {copy.focus.goal.label}
                </span>

                <p
                  className={`
                    mt-2
                    inline-flex
                    items-center
                    gap-2
                    ${isPersian ? "flex-row-reverse" : ""}
                    text-sm
                    text-[var(--accent-strong)]
                    ${isPersian ? "fa-label" : ""}
                  `}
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
                  {copy.focus.goal.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Currently;
