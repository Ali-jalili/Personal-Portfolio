/** @format */

import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";

function About() {
  const revealRef = useRevealOnView(0.3);
  const { language, direction } = useLanguage();
  const copy = translations[language].about;
  const isPersian = language === "fa";

  return (
    <section
      id="about"
      dir={direction}
      className="section-tight relative overflow-hidden"
    >
      <div className="container">
        <div
          ref={revealRef}
          className="relative border-t border-[var(--line)] pt-8"
        >
          {/* Section header */}
          <div className="flex items-center justify-between">
            <span
              className={`text-[15px] text-[var(--ink-faint)] ${
                isPersian ? "fa-section-label" : "font-mono uppercase tracking-[0.18em]"
              }`}
            >
              {copy.label}
            </span>

            <span
              className={`${
                isPersian ? "fa-meta fa-meta-medium" : "font-mono"
              } text-[15px] text-[var(--ink-faint)]`}
              dir={direction}
            >
              {copy.sectionNumber}
            </span>
          </div>

          {/* Main statement */}
          <div className="mt-12 max-w-5xl">
            <h2
              className={`text-heading text-[var(--ink)] ${
                isPersian ? "fa-about-heading" : ""
              }`}
            >
              {copy.headingStart}{" "}
              <span
                className={`text-[var(--accent-strong)] ${
                  isPersian ? "font-sans" : "serif-italic"
                }`}
              >
                {copy.headingEmphasis}
              </span>
            </h2>
          </div>

          {/* Story */}
          <div className={`mt-8 max-w-3xl ${isPersian ? "fa-about-story" : ""}`}>
            <p className="text-lede text-[var(--ink-muted)]">
              {copy.paragraphs[0]}
            </p>

            <p className="mt-5 text-base leading-8 text-[var(--ink-muted)]">
              {copy.paragraphs[1]}
            </p>

            <p className="mt-5 text-base leading-8 text-[var(--ink-muted)]">
              {copy.paragraphs[2]}
            </p>
          </div>

          {/* Bottom meta */}
          <div
            className={`mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--line)] pt-5 ${
              isPersian ? "fa-about-meta-row" : ""
            }`}
          >
            <span
              className={`text-[11px] text-[var(--ink-faint)] ${
                isPersian ? "fa-meta fa-about-meta" : "font-mono uppercase tracking-[0.16em]"
              }`}
            >
              {copy.location}
            </span>

            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[var(--line-strong)] sm:block"
            />

            <span
              className={`text-[11px] text-[var(--ink-faint)] ${
                isPersian ? "fa-meta fa-about-meta" : "font-mono uppercase tracking-[0.16em]"
              }`}
            >
              {copy.focus}
            </span>

            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[var(--line-strong)] sm:block"
            />

            <span
              className={`text-[11px] text-[var(--accent-strong)] ${
                isPersian ? "fa-meta fa-about-meta" : "font-mono uppercase tracking-[0.16em]"
              }`}
            >
              {copy.availability}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
