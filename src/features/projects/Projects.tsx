/** @format */

import { motion } from "framer-motion";

import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";
import { projects } from "../../data/projects";
import ProjectShowcase from "./ProjectShowcase";

const ease = [0.22, 1, 0.36, 1] as const;

function Projects() {
  const { language } = useLanguage();
  const isPersian = language === "fa";
  const copy = translations[language].projects;
  const sectionNumber = new Intl.NumberFormat(
    isPersian ? "fa-IR" : "en",
    { minimumIntegerDigits: 2 },
  ).format(3);
  const projectCount = new Intl.NumberFormat(
    isPersian ? "fa-IR" : "en",
  ).format(projects.length);

  return (
    <section
      id="projects"
      className="section-tight relative scroll-mt-20 pt-8 md:scroll-mt-16"
    >
      <div className="container min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease }}
        >
          <div className="flex items-center justify-between border-t border-[var(--line)] pt-7">
            <span
              className={`${
                isPersian
                  ? "fa-section-label"
                  : "font-mono text-[15px] uppercase tracking-[0.18em]"
              } text-[var(--ink-faint)]`}
            >
              {copy.sectionLabel}
            </span>

            <span
              className={`${isPersian ? "fa-meta" : "font-mono text-[15px]"} text-[var(--ink-faint)]`}
              dir={isPersian ? "rtl" : "ltr"}
            >
              {sectionNumber}
            </span>
          </div>

          <div className="mt-8 flex items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-heading text-[var(--ink)]">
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
                className={`mt-4 max-w-lg text-[var(--ink-faint)] ${
                  isPersian ? "text-lede" : "text-[15px] leading-relaxed"
                }`}
              >
                {copy.description}
              </p>
            </div>

            <span
              className={`hidden pb-1 text-[var(--ink-faint)] sm:block ${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-[9px] uppercase tracking-[0.14em]"
              }`}
            >
              {projectCount} {copy.countUnit}
            </span>
          </div>
        </motion.div>

        <ProjectShowcase />
      </div>
    </section>
  );
}

export default Projects;
