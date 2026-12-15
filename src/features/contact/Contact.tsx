/** @format */

import { ArrowUpRight, Mail } from "lucide-react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Ali-jalili",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ali--jalili",
  },
];

function Contact() {
  const revealRef = useRevealOnView(0.25);
  const { language, direction } = useLanguage();
  const copy = translations[language].contact;
  const isPersian = language === "fa";

  return (
    <section
      id="contact"
      dir={direction}
      className="section-tight relative scroll-mt-14 overflow-hidden md:scroll-mt-10"
    >
      <div className="container">
        <div
          ref={revealRef}
          className="relative border-t border-[var(--line)] pt-7"
        >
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
          <div className="mt-12 max-w-4xl">
            <h2
              className="
                text-heading
                text-start
                text-balance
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
              className="
                mt-5
                max-w-2xl
                text-start
                text-lede
                text-[var(--ink-muted)]
              "
            >
              {copy.description}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* Primary */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ali.jalili.dev%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group inline-flex items-center gap-2"
            >
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" />

              <span className={isPersian ? "fa-label" : ""}>
                {copy.startConversation}
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className={`
                  transition-transform
                  duration-200
                  group-hover:-translate-y-0.5
                  ${isPersian ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}
                `}
              />
            </a>

            {/* Socials */}
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost group inline-flex items-center gap-2"
              >
                <span dir="ltr">{social.label}</span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`
                    transition-transform
                    duration-200
                    group-hover:-translate-y-0.5
                    ${isPersian ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}
                  `}
                />
              </a>
            ))}
          </div>

          {/* Bottom info */}
          <div
            className="
              mt-10
              flex
              flex-wrap
              items-center
              gap-x-7
              gap-y-3
              border-t
              border-[var(--line)]
              pt-5
            "
          >
            <span
              className={`text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-[11px] uppercase tracking-[0.16em]"
              }`}
            >
              {copy.location}
            </span>

            <span
              aria-hidden="true"
              className="
                hidden
                h-3
                w-px
                bg-[var(--line-strong)]
                sm:block
              "
            />

            <span
              className={`
                inline-flex
                items-center
                gap-2
                text-[var(--accent-strong)]
                ${
                  isPersian
                    ? "fa-meta fa-meta-medium"
                    : "font-mono text-[11px] uppercase tracking-[0.16em]"
                }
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
              {copy.availability}
            </span>

            <span
              aria-hidden="true"
              className="
                hidden
                h-3
                w-px
                bg-[var(--line-strong)]
                sm:block
              "
            />

            <span
              className={`text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-[11px] uppercase tracking-[0.16em]"
              }`}
            >
              {copy.role}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
