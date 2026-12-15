/** @format */

import { useState } from "react";

import type { LucideIcon } from "lucide-react";

import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";
import { skills } from "./skills.data";

type Skill = (typeof skills)[number];

const nodePositions: Record<string, string> = {
  React: "left-0 top-0 w-[46%]",
  "Next.js": "right-0 top-0 w-[46%]",
  TypeScript: "left-0 top-[74px] w-[46%]",
  JavaScript: "right-0 top-[74px] w-[46%]",
  "Tailwind CSS":
    "left-1/2 top-[148px] w-[58%] -translate-x-1/2",
  Supabase: "left-0 top-[222px] w-[46%]",
  PostgreSQL: "right-0 top-[222px] w-[46%]",
  "Git / GitHub": "left-0 top-[296px] w-[46%]",
  Vite: "right-0 top-[296px] w-[46%]",
  "AI-Assisted Development":
    "left-1/2 top-[370px] w-[78%] -translate-x-1/2",
};

const connectorPaths = [
  "M 47 28 C 50 28, 50 28, 53 28",
  "M 23 55 C 23 64, 23 66, 23 74",
  "M 77 55 C 77 64, 77 66, 77 74",
  "M 30 101 C 35 112, 40 122, 42 148",
  "M 70 101 C 65 112, 60 122, 58 148",
  "M 42 187 C 36 198, 28 207, 23 222",
  "M 58 187 C 64 198, 72 207, 77 222",
  "M 23 277 C 23 286, 23 288, 23 296",
  "M 77 277 C 77 286, 77 288, 77 296",
  "M 30 351 C 36 365, 41 371, 43 390",
  "M 70 351 C 64 365, 59 371, 57 390",
];

function MobileSkillMap() {
  const [selectedName, setSelectedName] = useState("React");
  const { language, direction } = useLanguage();
  const copy = translations[language].skills;

  return (
    <div className="mt-10 lg:hidden" dir={direction}>
      <div className="relative mx-auto h-[438px] w-full max-w-[25rem]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 438"
          preserveAspectRatio="none"
        >
          {connectorPaths.map((path) => (
            <path
              key={path}
              d={path}
              fill="none"
              stroke="var(--accent)"
              strokeLinecap="round"
              strokeWidth="0.45"
              opacity="0.32"
            />
          ))}

          {["47,28", "23,74", "77,74", "42,148", "58,148", "23,222", "77,222", "23,296", "77,296", "43,390", "57,390"].map(
            (point) => {
              const [cx, cy] = point.split(",");
              return (
                <circle
                  key={point}
                  cx={cx}
                  cy={cy}
                  r="1.05"
                  fill="var(--accent)"
                  opacity="0.72"
                />
              );
            },
          )}
        </svg>

        {skills.map((skill) => (
          (() => {
            const name =
              copy.names[skill.name as keyof typeof copy.names] ?? skill.name;

            return (
              <MobileSkillNode
                key={skill.name}
                skill={skill}
                name={name}
                nameDirection={name === skill.name ? "ltr" : direction}
                selected={skill.name === selectedName}
                onSelect={() => setSelectedName(skill.name)}
                direction={direction}
                label={copy.showDetailsFor}
                category={
                  copy.categories[
                    skill.category as keyof typeof translations.en.skills.categories
                  ]
                }
                description={
                  copy.descriptions[
                    skill.name as keyof typeof translations.en.skills.descriptions
                  ]
                }
              />
            );
          })()
        ))}
      </div>

    </div>
  );
}

type MobileSkillNodeProps = {
  skill: Skill;
  name: string;
  nameDirection: "ltr" | "rtl";
  selected: boolean;
  onSelect: () => void;
  direction: "ltr" | "rtl";
  label: string;
  category: string;
  description?: string;
};

function MobileSkillNode({
  skill,
  name,
  nameDirection,
  selected,
  onSelect,
  direction,
  label,
  category,
  description,
}: MobileSkillNodeProps) {
  const Icon = skill.icon as LucideIcon;

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${label} ${name}`}
      aria-description={description || undefined}
      onClick={onSelect}
      dir={direction}
      className={`absolute z-10 flex min-h-[58px] items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-[border-color,background-color,transform,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
        nodePositions[skill.name]
      } ${
        selected
          ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_8px_24px_rgba(91,91,214,0.1)]"
          : "border-[var(--line)] bg-[var(--surface)]/90 hover:-translate-y-0.5 hover:border-[var(--line-strong)]"
      }`}
    >
      <span
        className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${
          selected
            ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent-strong)]"
            : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink-muted)]"
        }`}
      >
        <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
        {selected && (
          <span className="absolute -top-1 [inset-inline-end:-0.25rem] h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        )}
      </span>

      <span className="min-w-0">
        <span className="block break-words font-mono text-[12px] font-medium leading-[1.25] tracking-[-0.02em] text-[var(--ink)]" dir={nameDirection}>
          {name}
        </span>
        <span
          className={`mt-1 block font-mono text-[7px] uppercase tracking-[0.14em] text-[var(--ink-faint)] ${
            direction === "rtl" ? "fa-skill-category" : ""
          }`}
          dir={direction}
        >
          {category}
        </span>
      </span>
    </button>
  );
}

export default MobileSkillMap;
