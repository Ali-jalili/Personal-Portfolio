/** @format */

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";

const ease = [0.23, 1, 0.32, 1] as const;

const proof = [
  {
    value: "04",
    label: "Projects built",
  },
  {
    value: "◉",
    label: "Focus — Engineering",
  },
  {
    value: "∞",
    label: "Always learning",
  },
];

const socials = [
  {
    href: "https://github.com/Ali-jalili",
    label: "GitHub",
    icon: "GH",
  },
  {
    href: "https://www.linkedin.com/in/ali--jalili",
    label: "LinkedIn",
    icon: "in",
  },
  {
    href: "mailto:ali.jalili.dev@gmail.com",
    label: "Email",
    icon: <ArrowUpRight size={15} strokeWidth={1.5} />,
  },
];

function HeroProof() {
  const { language, direction } = useLanguage();
  const isPersian = language === "fa";
  const copy = translations[language].hero.proof;
  const proofLabels = [
    copy.projectsBuilt,
    copy.engineeringFocus,
    copy.alwaysLearning,
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.7,
        ease,
      }}
      className="
        mt-9
        border-t
        border-[var(--line)]
        pt-5
      "
      dir={direction}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Proof */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {proof.map((item, index) => (
            <div key={item.label} className="flex items-baseline gap-2">
              <span
                className="data text-data-lg text-[var(--accent-strong)]"
                dir="ltr"
              >
                {index === 0 ? copy.projectsCount : item.value}
              </span>

              <span
                className={`text-small text-[var(--ink-faint)] ${
                  isPersian ? "fa-proof-label" : ""
                }`}
              >
                {proofLabels[index]}
              </span>
            </div>
          ))}
        </div>

        {/* Social links */}
        <ul className="flex items-center gap-2" dir={direction}>
          {socials.map((social) => {
            const isExternal = !social.href.startsWith("mailto:");

            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="
                    grid
                    h-9
                    w-9
                    place-items-center
                    rounded-[var(--r-sm)]
                    border
                    border-[var(--line)]
                    text-[var(--ink-muted)]
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:border-[var(--accent)]
                    hover:text-[var(--accent-strong)]
                  "
                >
                  {typeof social.icon === "string" ? (
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-medium"
                      dir="ltr"
                    >
                      {social.icon}
                    </span>
                  ) : (
                    <span aria-hidden="true">{social.icon}</span>
                  )}

                  {/* Full accessible name (the visible mark is an
                      abbreviation that would confuse screen readers). */}
                  <span className="sr-only">
                    {social.label === "Email" ? copy.email : social.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}

export default HeroProof;
