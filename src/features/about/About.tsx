/** @format */

import { useState } from "react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

const graphCopy = {
  en: {
    aria: "Interactive application feature architecture diagram",
    hint: "Select a system layer to inspect its role",
    idle: "A feature is the result of connected decisions, data and behavior.",
    core: "FEATURE",
    eyebrow: "APPLICATION SYSTEM",
    nodes: {
      logic: "Logic",
      data: "Data flow",
      dependencies: "Dependencies",
      behavior: "Behavior",
    },
    micro: {
      logic: "RULES & DECISIONS",
      data: "INPUT → STATE",
      dependencies: "MODULE LINKS",
      behavior: "USER OUTCOME",
    },
    descriptions: {
      logic: "Logic — the rules and decisions that determine how a feature works.",
      data: "Data flow — how information enters, changes and moves through the feature.",
      dependencies: "Dependencies — the modules and services a feature relies on.",
      behavior: "Behavior — the result a user experiences when the feature runs.",
    },
  },
  fa: {
    aria: "نمودار تعاملی معماری یک قابلیت در برنامه",
    hint: "برای بررسی نقش هر بخش، آن را انتخاب کن",
    idle: "هر قابلیت، حاصل ارتباط تصمیم‌ها، داده‌ها و رفتارهای برنامه است.",
    core: "قابلیت",
    eyebrow: "ساختار برنامه",
    nodes: {
      logic: "منطق",
      data: "جریان داده",
      dependencies: "وابستگی‌ها",
      behavior: "رفتار",
    },
    micro: {
      logic: "قواعد و تصمیم‌ها",
      data: "ورودی ← وضعیت",
      dependencies: "ارتباط ماژول‌ها",
      behavior: "نتیجه برای کاربر",
    },
    descriptions: {
      logic: "منطق؛ قواعد و تصمیم‌هایی که مشخص می‌کنند یک قابلیت چطور کار کند.",
      data: "جریان داده؛ اطلاعات چطور وارد می‌شوند، تغییر می‌کنند و در برنامه جریان پیدا می‌کنند.",
      dependencies: "وابستگی‌ها؛ ماژول‌ها و سرویس‌هایی که یک قابلیت به آن‌ها متکی است.",
      behavior: "رفتار؛ نتیجه‌ای که کاربر هنگام استفاده از قابلیت تجربه می‌کند.",
    },
  },
} as const;

type GraphNode = keyof typeof graphCopy.en.nodes;

function AboutSystemMap({ isPersian }: { isPersian: boolean }) {
  const copy = isPersian ? graphCopy.fa : graphCopy.en;
  const [activeNode, setActiveNode] = useState<GraphNode | null>(null);

  const nodes: {
    id: GraphNode;
    x: number;
    y: number;
    width: number;
    number: string;
  }[] = [
    { id: "logic", x: 91, y: 82, width: 142, number: "01" },
    { id: "data", x: 339, y: 82, width: 142, number: "02" },
    { id: "dependencies", x: 91, y: 250, width: 142, number: "03" },
    { id: "behavior", x: 339, y: 250, width: 142, number: "04" },
  ];

  const activate = (node: GraphNode) => setActiveNode(node);
  const reset = () => setActiveNode(null);

  return (
    <div className="about-system-map relative mx-auto w-full max-w-[500px]">
      <svg
        viewBox="0 0 430 330"
        role="group"
        aria-label={copy.aria}
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <pattern id="about-map-grid" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" className="about-map-grid-line" />
            <circle cx="1" cy="1" r=".8" className="about-map-grid-dot" />
          </pattern>
          <radialGradient id="about-map-aura">
            <stop offset="0%" stopColor="var(--accent-strong)" stopOpacity=".17" />
            <stop offset="68%" stopColor="var(--accent-strong)" stopOpacity=".045" />
            <stop offset="100%" stopColor="var(--accent-strong)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="about-map-core-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent-strong)" />
            <stop offset="100%" stopColor="var(--accent-strong)" stopOpacity=".78" />
          </linearGradient>
          <filter id="about-map-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <rect x="8" y="8" width="414" height="314" rx="22" fill="url(#about-map-grid)" opacity=".55" />
        <circle cx="215" cy="166" r="151" fill="url(#about-map-aura)" />
        <path d="M215 17 V313 M20 166 H410" className="about-map-axis" />
        <path d="M28 115 H62 V82 H91 M368 82 H402 V115 M28 217 H62 V250 H91 M368 250 H402 V217" className="about-map-circuit" />

        <g className="about-map-connectors">
          <path d="M162 101 C181 112 185 128 198 143" data-link="logic" className={activeNode === "logic" ? "is-active" : ""} />
          <path d="M268 143 C281 128 286 112 304 101" data-link="data" className={activeNode === "data" ? "is-active" : ""} />
          <path d="M162 231 C181 220 185 204 198 189" data-link="dependencies" className={activeNode === "dependencies" ? "is-active" : ""} />
          <path d="M268 189 C281 204 286 220 304 231" data-link="behavior" className={activeNode === "behavior" ? "is-active" : ""} />
        </g>

        <g className="about-map-flow" aria-hidden="true">
          <circle r="3"><animateMotion dur="3.8s" repeatCount="indefinite" path="M162 101 C181 112 185 128 198 143" /></circle>
          <circle r="3"><animateMotion dur="4.3s" repeatCount="indefinite" path="M268 143 C281 128 286 112 304 101" /></circle>
          <circle r="3"><animateMotion dur="4.6s" repeatCount="indefinite" path="M162 231 C181 220 185 204 198 189" /></circle>
          <circle r="3"><animateMotion dur="4.1s" repeatCount="indefinite" path="M268 189 C281 204 286 220 304 231" /></circle>
        </g>

        <g className="about-map-center">
          <rect x="158" y="126" width="114" height="80" rx="17" className="about-map-center-shadow" />
          <rect x="158" y="126" width="114" height="80" rx="17" className="about-map-center-card" />
          <path d="M174 143 H190 M174 149 H184" className="about-map-center-detail" />
          <circle cx="256" cy="144" r="3" className="about-map-status" />
          <text x="215" y="169" textAnchor="middle" className="about-map-core-label">{copy.core}</text>
          <text x="215" y="185" textAnchor="middle" className="about-map-core-sub">MODULE / 00</text>
        </g>

        <text x="215" y="29" textAnchor="middle" className="about-map-eyebrow">{copy.eyebrow}</text>

        {nodes.map((node) => (
          <g
            key={node.id}
            className={`about-map-node ${activeNode === node.id ? "is-active" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={copy.nodes[node.id]}
            aria-pressed={activeNode === node.id}
            onMouseEnter={() => activate(node.id)}
            onMouseLeave={reset}
            onFocus={() => activate(node.id)}
            onBlur={reset}
            onClick={() => setActiveNode((current) => current === node.id ? null : node.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveNode((current) => current === node.id ? null : node.id);
              }
              if (event.key === "Escape") reset();
            }}
          >
            <rect x={node.x - node.width / 2} y={node.y - 27} width={node.width} height="54" rx="12" className="about-map-node-card" />
            <rect x={node.x - node.width / 2 + 9} y={node.y - 17} width="25" height="17" rx="5" className="about-map-index-bg" />
            <text x={node.x - node.width / 2 + 21.5} y={node.y - 5} textAnchor="middle" className="about-map-index">{node.number}</text>
            <circle cx={node.x + node.width / 2 - 13} cy={node.y - 9} r="3" className="about-map-node-dot" />
            <text x={node.x} y={node.y + 5} textAnchor="middle" className="about-map-node-title">{copy.nodes[node.id]}</text>
            <text x={node.x} y={node.y + 18} textAnchor="middle" className="about-map-node-micro">{copy.micro[node.id]}</text>
          </g>
        ))}

        <g className="about-map-corner-marks" aria-hidden="true">
          <path d="M18 38 V18 H38 M392 18 H412 V38 M18 292 V312 H38 M392 312 H412 V292" />
        </g>
      </svg>

      <div className="about-map-caption" aria-live="polite">
        <span className="about-map-caption-marker" />
        <p>{activeNode ? copy.descriptions[activeNode] : copy.idle}</p>
      </div>
      <span className="mt-2 block text-center text-[10px] text-[var(--ink-faint)] opacity-70">
        {copy.hint}
      </span>

      <style>{`
        .about-system-map .about-map-grid-line { fill: none; stroke: var(--line); stroke-width: .65; opacity: .48; }
        .about-system-map .about-map-grid-dot { fill: var(--line-strong); opacity: .48; }
        .about-system-map .about-map-axis { fill: none; stroke: var(--line); stroke-width: .8; stroke-dasharray: 2 8; opacity: .6; }
        .about-system-map .about-map-circuit { fill: none; stroke: var(--line-strong); stroke-width: 1; opacity: .55; }
        .about-system-map .about-map-connectors path { fill: none; stroke: var(--line-strong); stroke-width: 1.6; stroke-linecap: round; opacity: .8; transition: stroke .25s ease, stroke-width .25s ease, opacity .25s ease; }
        .about-system-map .about-map-connectors path.is-active { stroke: var(--accent-strong); stroke-width: 2.8; opacity: 1; }
        .about-system-map .about-map-flow circle { fill: var(--accent-strong); filter: drop-shadow(0 0 4px var(--accent-strong)); }
        .about-system-map .about-map-center-shadow { fill: var(--accent-strong); opacity: .2; filter: url(#about-map-shadow); }
        .about-system-map .about-map-center-card { fill: url(#about-map-core-fill); stroke: var(--accent-strong); stroke-width: 1; }
        .about-system-map .about-map-center-detail { fill: none; stroke: white; stroke-width: 1.5; stroke-linecap: round; opacity: .5; }
        .about-system-map .about-map-status { fill: #a7f3d0; filter: drop-shadow(0 0 3px #a7f3d0); }
        .about-system-map .about-map-core-label { fill: white; font-size: 13px; font-weight: 750; letter-spacing: .04em; }
        .about-system-map .about-map-core-sub { fill: white; opacity: .66; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 7px; letter-spacing: .13em; }
        .about-system-map .about-map-eyebrow { fill: var(--ink-faint); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 8px; letter-spacing: .2em; }
        .about-system-map .about-map-node { cursor: pointer; outline: none; }
        .about-system-map .about-map-node-card { fill: var(--surface, transparent); stroke: var(--line-strong); stroke-width: 1.1; transition: fill .25s ease, stroke .25s ease, filter .25s ease, transform .25s ease; }
        .about-system-map .about-map-node:hover .about-map-node-card,
        .about-system-map .about-map-node:focus-visible .about-map-node-card,
        .about-system-map .about-map-node.is-active .about-map-node-card { fill: color-mix(in srgb, var(--accent-strong) 8%, var(--surface, transparent)); stroke: var(--accent-strong); stroke-width: 1.7; filter: drop-shadow(0 5px 10px color-mix(in srgb, var(--accent-strong) 12%, transparent)); }
        .about-system-map .about-map-index-bg { fill: color-mix(in srgb, var(--accent-strong) 12%, var(--surface, transparent)); }
        .about-system-map .about-map-index { fill: var(--accent-strong); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 8px; font-weight: 700; }
        .about-system-map .about-map-node-dot { fill: var(--accent-strong); opacity: .8; }
        .about-system-map .about-map-node-title { fill: var(--ink); font-size: 12px; font-weight: 700; }
        .about-system-map .about-map-node-micro { fill: var(--ink-faint); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 6.5px; letter-spacing: .08em; }
        .about-system-map .about-map-corner-marks path { fill: none; stroke: var(--line-strong); stroke-width: 1.1; opacity: .7; }
        .about-system-map .about-map-caption { display: flex; align-items: flex-start; justify-content: center; gap: 9px; min-height: 34px; margin-top: 3px; padding: 0 8px; color: var(--ink-faint); text-align: center; }
        .about-system-map .about-map-caption p { font-size: 11px; line-height: 1.7; }
        .about-system-map .about-map-caption-marker { flex: 0 0 5px; width: 5px; height: 5px; margin-top: 6px; border-radius: 50%; background: var(--accent-strong); box-shadow: 0 0 9px color-mix(in srgb, var(--accent-strong) 45%, transparent); }
        @media (prefers-reduced-motion: reduce) {
          .about-system-map .about-map-flow { display: none; }
          .about-system-map .about-map-connectors path,
          .about-system-map .about-map-node-card { transition: none; }
        }
      `}</style>
    </div>
  );
}

function About() {
  const revealRef = useRevealOnView(0.3);
  const { language, direction } = useLanguage();
  const copy = translations[language].about;
  const isPersian = language === "fa";

  return (
    <section
      id="about"
      dir={direction}
      className="section-tight relative scroll-mt-14 overflow-hidden md:scroll-mt-10"
    >
      <div className="container">
        <div
          ref={revealRef}
          className="relative border-t border-[var(--line)] pt-8"
        >
          <div className="flex items-center justify-between">
            <span
              className={`text-[15px] text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-section-label"
                  : "font-mono uppercase tracking-[0.18em]"
              }`}
            >
              {copy.label}
            </span>

            <span
              className={`text-[15px] text-[var(--ink-faint)] ${
                isPersian ? "fa-meta fa-meta-medium" : "font-mono"
              }`}
              dir={direction}
            >
              {copy.sectionNumber}
            </span>
          </div>

          <div className="mt-9 grid grid-cols-1 items-center gap-8 md:mt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12 lg:gap-16">
            <div className="min-w-0">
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

              <div
                className={`mt-7 max-w-3xl ${
                  isPersian ? "fa-about-story" : ""
                }`}
              >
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
            </div>

            <div className="min-w-0">
              <AboutSystemMap isPersian={isPersian} />
            </div>
          </div>

          <div
            className={`mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--line)] pt-5 md:mt-12 ${
              isPersian ? "fa-about-meta-row" : ""
            }`}
          >
            <span
              className={`text-[11px] text-[var(--ink-faint)] ${
                isPersian
                  ? "fa-meta fa-about-meta"
                  : "font-mono uppercase tracking-[0.16em]"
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
                isPersian
                  ? "fa-meta fa-about-meta"
                  : "font-mono uppercase tracking-[0.16em]"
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
                isPersian
                  ? "fa-meta fa-about-meta"
                  : "font-mono uppercase tracking-[0.16em]"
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
