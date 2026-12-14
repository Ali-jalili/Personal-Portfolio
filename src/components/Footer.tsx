/** @format */

import { ArrowUp } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { translations } from "../i18n/translations";

function Footer() {
  const year = new Date().getFullYear();
  const { language, direction } = useLanguage();
  const copy = translations[language].footer;
  const isPersian = language === "fa";

  return (
    <footer dir={direction} className="border-t border-[var(--line)] py-6">
      <div
        className="
          container
          flex
          flex-col
          items-center
          justify-between
          gap-3
          px-1
          sm:flex-row
          sm:gap-6
        "
      >
        {/* ink-muted (not ink-faint) keeps 11px text above the 4.5:1
            WCAG contrast minimum on both light and dark surfaces. */}
        <p
          className={`text-center text-[var(--ink-muted)] ${
            isPersian
              ? "fa-meta"
              : "font-mono text-[11px] uppercase tracking-[0.14em]"
          }`}
        >
          {copy.copyrightMark} <span dir="ltr">{year} Ali Jalili</span>
        </p>

        {/* Back to top — the page is long, this gives a quick way up. */}
        <a
          href="#hero"
          aria-label={copy.backToTopLabel}
          className={`
            group
            inline-flex
            items-center
            gap-1.5
            text-[var(--ink-muted)]
            transition-colors
            duration-200
            hover:text-[var(--accent-strong)]
            ${
              isPersian
                ? "fa-meta fa-meta-medium"
                : "font-mono text-[11px] uppercase tracking-[0.14em]"
            }
          `}
        >
          {copy.backToTop}
          <ArrowUp
            size={13}
            strokeWidth={1.6}
            aria-hidden="true"
            className="
              transition-transform
              duration-200
              group-hover:-translate-y-0.5
            "
          />
        </a>

        <p
          className={`text-center text-[var(--ink-muted)] ${
            isPersian
              ? "fa-meta"
              : "font-mono text-[11px] uppercase tracking-[0.14em]"
          }`}
        >
          {copy.technologyCredit}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
