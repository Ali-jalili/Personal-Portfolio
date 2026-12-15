/** @format */

import { type CSSProperties } from "react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";
import { skills } from "./skills.data";

type Skill = (typeof skills)[number];

type SkillCardProps = {
  skill: Skill;
  index: number;
  mobile?: boolean;
};

function SkillCard({ skill, index, mobile = false }: SkillCardProps) {
  const Icon = skill.icon;
  const revealRef = useRevealOnView(0.15);
  const { language, direction } = useLanguage();
  const copy = translations[language].skills;
  const isPersian = language === "fa";
  const skillName =
    copy.names[skill.name as keyof typeof copy.names] ?? skill.name;
  const descriptionKey = skill.name as keyof typeof translations.en.skills.descriptions;
  const categoryKey = skill.category as keyof typeof translations.en.skills.categories;

  const cardClassName = mobile
    ? "skill-card-hover group flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 px-3 py-2 shadow-[0_8px_24px_rgba(20,24,40,0.05)] backdrop-blur-md"
    : "skill-card-hover group flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/90 px-3.5 py-3 shadow-[0_12px_35px_rgba(20,24,40,0.06)] backdrop-blur-none md:backdrop-blur-md sm:px-4";

  const iconClassName = mobile
    ? "grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink-muted)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-strong)]"
    : "grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink-muted)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-strong)]";

  return (
    <div
      ref={revealRef}
      role="group"
      aria-label={skillName}
      aria-description={copy.descriptions[descriptionKey] || undefined}
      style={{ "--reveal-delay": `${0.1 + index * 0.05}s` } as CSSProperties}
      className={
        mobile ? "relative max-w-full" : `absolute z-20 ${skill.position}`
      }
    >
      <div className={cardClassName}>
        <div
          className={iconClassName}
        >
          <Icon size={mobile ? 14 : 16} strokeWidth={1.6} />
        </div>

        <div className={mobile ? "flex min-w-0 items-baseline gap-2" : "min-w-0"}>
          <span
            className={`font-display font-medium tracking-[-0.02em] text-[var(--ink)] font-mono ${
              mobile
                ? "break-words text-[11px] leading-tight"
                : "block text-[14px] sm:text-[15px]"
            }`}
            dir={skillName === skill.name ? "ltr" : direction}
          >
            {skillName}
          </span>

          <span
            className={`${
              mobile ? "shrink-0 text-[7px]" : "mt-0.5 block text-[8px]"
            } font-mono uppercase tracking-[0.14em] text-[var(--ink-faint)] ${
              isPersian ? "fa-skill-category" : ""
            }`}
            dir={direction}
          >
            {copy.categories[categoryKey]}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SkillCard;
