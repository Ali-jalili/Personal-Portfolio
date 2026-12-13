/** @format */

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { translations } from "../../i18n/translations";
import type { Project } from "../../types/project";
import { SHOT_AR } from "./projectShowcaseStyles";
import TechIcon from "./TechIcon";

export function TechPills({
  technologies,
  limit,
}: {
  technologies: Project["technologies"];
  limit: number;
}) {
  const extra = technologies.length - limit;

  return (
    <div className="flex flex-wrap gap-1.5">
      {technologies.slice(0, limit).map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-[11px] font-medium text-[var(--ink-muted)] shadow-sm"
        >
          <TechIcon name={tech} />
          {tech}
        </span>
      ))}

      {extra > 0 && (
        /* ink (not ink-muted) — the 11px text on the soft surface needs the
           full 4.5:1 WCAG minimum. */
        <span className="inline-flex items-center rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-2 py-1 text-[11px] font-medium text-[var(--ink)]">
          +{extra}
        </span>
      )}
    </div>
  );
}

export function DetailsButton({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  const { language } = useLanguage();
  const isPersian = language === "fa";
  const copy = translations[language].projects;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent)] bg-[var(--surface)] font-medium text-[var(--accent-strong)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-white ${
        compact ? "px-3 py-1 text-[11px]" : "px-3.5 py-1.5 text-[12px]"
      } ${isPersian ? "fa-meta" : ""}`}
    >
      <span>{copy.architectureDetails}</span>
      <ArrowUpRight size={compact ? 12 : 13} />
    </button>
  );
}

export function ProductionBadge() {
  const { language } = useLanguage();
  const isPersian = language === "fa";
  const copy = translations[language].projects;

  return (
    <span
      className={`rounded-full border border-[var(--line)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[var(--accent-strong)] ${
        isPersian
          ? "fa-meta"
          : "font-mono text-[9px] uppercase tracking-[0.14em]"
      }`}
    >
      {copy.production}
    </span>
  );
}

export function ScreenshotFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] ${className}`}
      style={{ aspectRatio: SHOT_AR }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
