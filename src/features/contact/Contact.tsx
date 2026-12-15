/** @format */

import { ArrowUpRight, Mail } from "lucide-react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

const channels = [
  {
    label: "Email",
    detail: "ali.jalili.dev@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=ali.jalili.dev%40gmail.com",
    mark: "✉",
    number: "01",
    external: false,
  },
  {
    label: "GitHub",
    detail: "github.com/Ali-jalili",
    href: "https://github.com/Ali-jalili",
    mark: "GH",
    number: "02",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/ali--jalili",
    href: "https://www.linkedin.com/in/ali--jalili",
    mark: "in",
    number: "03",
    external: true,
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
        <div ref={revealRef} className="relative border-t border-[var(--line)] pt-7">
          <div className="flex items-center justify-between">
            <span className={`text-[var(--ink-faint)] ${isPersian ? "fa-section-label" : "font-mono text-[15px] uppercase tracking-[0.18em]"}`}>
              {copy.label}
            </span>
            <span dir={direction} className={`${isPersian ? "fa-meta fa-meta-medium" : "font-mono text-[15px]"} text-[var(--ink-faint)]`}>
              {copy.sectionNumber}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="text-heading text-start text-balance text-[var(--ink)]">
                {copy.headingStart}{" "}
                <span className={`${isPersian ? "font-sans" : "serif-italic"} text-[var(--accent-strong)]`}>
                  {copy.headingEmphasis}
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-start text-lede text-[var(--ink-muted)]">
                {copy.description}
              </p>

              <a
                href={channels[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group mt-8 inline-flex items-center gap-2"
              >
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className={isPersian ? "fa-label" : ""}>{copy.startConversation}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`transition-transform duration-200 group-hover:-translate-y-0.5 ${isPersian ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
                />
              </a>
            </div>

            <div className="contact-channel-panel relative min-w-0 overflow-hidden rounded-[1.65rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_20px_55px_rgba(20,24,40,0.055)] sm:p-6">
              <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-20 h-52 w-52 rounded-full border border-[var(--accent)]/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -end-8 -top-12 h-36 w-36 rounded-full border border-dashed border-[var(--line-strong)]/60" />

              <div className="relative flex items-center justify-between border-b border-[var(--line)] pb-4">
                <div>
                  <span className={`block text-[10px] tracking-[0.17em] text-[var(--accent-strong)] ${isPersian ? "fa-eyebrow" : "font-mono uppercase"}`}>
                    {isPersian ? "راه‌های ارتباطی" : "CONNECTION POINTS"}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-[var(--ink)]">
                    {isPersian ? "از اینجا شروع کنیم" : "Choose a channel"}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[var(--ink-faint)]">03 / 03</span>
              </div>

              <div className="relative mt-3">
                {channels.map((channel, index) => {
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl px-2 py-4 transition-colors duration-200 hover:bg-[var(--accent-glow)]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--accent-strong)] transition-colors duration-200 group-hover:border-[var(--accent-strong)]/40">
                        <span className={`font-mono text-xs font-semibold ${channel.label === "Email" ? "text-[var(--accent-strong)]" : ""}`}>{channel.mark}</span>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--ink)]">{channel.label}</span>
                          <span className="font-mono text-[9px] text-[var(--ink-faint)]">{channel.number}</span>
                        </span>
                        <span dir="ltr" className="mt-1 block truncate text-start text-xs text-[var(--ink-faint)]">
                          {channel.detail}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`shrink-0 text-[var(--ink-faint)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-strong)] ${isPersian ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
                      />
                    </a>
                  );
                })}
              </div>

              <div className="relative mt-2 flex items-center gap-2 border-t border-[var(--line)] pt-4">
                <span className="relative h-2 w-2 rounded-full bg-[var(--ok)] before:absolute before:inset-0 before:animate-pulse-ring before:rounded-full before:bg-[var(--ok)]" />
                <span className={`text-[10px] text-[var(--ink-faint)] ${isPersian ? "fa-meta" : "font-mono uppercase tracking-[0.1em]"}`}>
                  {copy.availability}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--line)] pt-5">
            <span className={`text-[var(--ink-faint)] ${isPersian ? "fa-meta" : "font-mono text-[11px] uppercase tracking-[0.16em]"}`}>
              {copy.location}
            </span>

            <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--line-strong)] sm:block" />

            <span className={`text-[var(--ink-faint)] ${isPersian ? "fa-meta" : "font-mono text-[11px] uppercase tracking-[0.16em]"}`}>
              {copy.role}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
