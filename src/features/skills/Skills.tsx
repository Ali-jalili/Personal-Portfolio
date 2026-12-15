/** @format */

import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";
import SkillMap from "./SkillMap";

function Skills() {
  const revealRef = useRevealOnView(0.2);
  const { language, direction } = useLanguage();
  const copy = translations[language].skills;
  const isPersian = language === "fa";

  return (
    <section
      id="skills"
      dir={direction}
      aria-label={copy.sectionLabel}
      className="section-tight relative scroll-mt-14 overflow-hidden md:scroll-mt-10"
    >
      <div className="container">
        <div ref={revealRef}>
          {/* Header */}
          <div className="flex items-center justify-between border-t border-[var(--line)] pt-7">
            <span
              className={`text-[15px] text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-section-label"
                  : "font-mono uppercase tracking-[0.18em]"
              }`}
            >
              {copy.sectionLabel}
            </span>

            <span
              className={`${isPersian ? "fa-meta" : "font-mono"} text-[15px] text-[var(--ink-faint)]`}
              dir={direction}
            >
              {copy.sectionNumber}
            </span>
          </div>

          {/* Intro */}
          <div className="mt-10 max-w-2xl">
            <h2 className="text-heading text-[var(--ink)]">
              {copy.headingStart}{" "}
              <span
                className={`${isPersian ? "" : "serif-italic"} text-[var(--accent-strong)]`}
              >
                {copy.headingEmphasis}
              </span>
            </h2>

            <p
              className={`mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--ink-muted)] ${
                isPersian ? "fa-skills-description" : ""
              }`}
            >
              {copy.description}
            </p>
          </div>

          {/* Skill Map */}
          <SkillMap />

          {/* Bottom Meta */}
          <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-5">
            <span
              className={`${isPersian ? "fa-meta" : "font-mono uppercase tracking-[0.14em]"} text-[11px] text-[var(--ink-faint)]`}
            >
              {copy.footerGroups}
            </span>

            <span
              className={`hidden text-[11px] text-[var(--ink-faint)] sm:block ${
                isPersian ? "fa-meta" : "font-mono"
              }`}
              dir={direction}
            >
              {copy.technologyCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
