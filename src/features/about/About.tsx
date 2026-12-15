/** @format */

import { useState } from "react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

const graphCopy = {
  en: {
    aria: "Interactive map of the parts connected to a feature",
    hint: "Explore the connections",
    idle: "A feature and the parts connected to it",
    nodes: {
      logic: "Logic",
      data: "Data",
      dependencies: "Dependencies",
      behavior: "Behavior",
    },
    descriptions: {
      logic: "Logic — the rules that shape how a feature works.",
      data: "Data — the information a feature relies on.",
      dependencies: "Dependencies — the links between parts of an application.",
      behavior: "Behavior — what the feature does when it runs.",
    },
  },
  fa: {
    aria: "نقشهٔ تعاملی ارتباط اجزای یک قابلیت نرم‌افزاری",
    hint: "ارتباط‌ها را کاوش کن",
    idle: "یک قابلیت و اجزای مرتبط با آن",
    nodes: {
      logic: "منطق",
      data: "داده",
      dependencies: "وابستگی",
      behavior: "رفتار",
    },
    descriptions: {
      logic: "منطق؛ قواعدی که رفتار یک قابلیت را شکل می‌دهند.",
      data: "داده؛ اطلاعاتی که یک قابلیت به آن‌ها وابسته است.",
      dependencies: "وابستگی؛ ارتباط میان بخش‌های مختلف برنامه.",
      behavior: "رفتار؛ نتیجه‌ای که از اجرای قابلیت به دست می‌آید.",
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
  }[] = [
    { id: "logic", x: 86, y: 76, width: 82 },
    { id: "data", x: 346, y: 76, width: 76 },
    { id: "dependencies", x: 91, y: 265, width: 126 },
    { id: "behavior", x: 346, y: 263, width: 102 },
  ];

  const activate = (node: GraphNode) => setActiveNode(node);
  const reset = () => setActiveNode(null);

  return (
    <div className="about-system-map relative mx-auto w-full max-w-[470px]">
      <svg
        viewBox="0 0 430 330"
        role="group"
        aria-label={copy.aria}
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id="about-map-glow">
            <stop offset="0%" stopColor="var(--accent-strong)" stopOpacity=".16" />
            <stop offset="100%" stopColor="var(--accent-strong)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="215" cy="164" r="150" fill="url(#about-map-glow)" />
        <ellipse
          cx="215"
          cy="164"
          rx="188"
          ry="115"
          className="about-map-orbit"
        />
        <ellipse
          cx="215"
          cy="164"
          rx="143"
          ry="88"
          transform="rotate(32 215 164)"
          className="about-map-orbit"
        />
        <ellipse
          cx="215"
          cy="164"
          rx="112"
          ry="66"
          transform="rotate(-28 215 164)"
          className="about-map-orbit about-map-orbit-inner"
        />

        <g className="about-map-links">
          <path
            data-link="logic"
            className={activeNode === "logic" ? "is-active" : ""}
            d="M215 164 Q151 126 86 76"
          />
          <path
            data-link="data"
            className={activeNode === "data" ? "is-active" : ""}
            d="M215 164 Q274 119 346 76"
          />
          <path
            data-link="dependencies"
            className={activeNode === "dependencies" ? "is-active" : ""}
            d="M215 164 Q150 217 84 265"
          />
          <path
            data-link="behavior"
            className={activeNode === "behavior" ? "is-active" : ""}
            d="M215 164 Q284 216 351 263"
          />
          <path
            data-link="logic"
            className={activeNode === "logic" ? "is-active" : ""}
            d="M86 76 Q210 13 346 76"
          />
          <path
            data-link="dependencies"
            className={activeNode === "dependencies" ? "is-active" : ""}
            d="M84 265 Q215 315 351 263"
          />
        </g>

        <g className="about-map-particles" aria-hidden="true">
          <circle r="3">
            <animateMotion
              dur="4.8s"
              repeatCount="indefinite"
              path="M215 164 Q151 126 86 76"
            />
          </circle>
          <circle r="2.5">
            <animateMotion
              dur="5.4s"
              repeatCount="indefinite"
              path="M215 164 Q274 119 346 76"
            />
          </circle>
          <circle r="3">
            <animateMotion
              dur="5.8s"
              repeatCount="indefinite"
              path="M215 164 Q150 217 84 265"
            />
          </circle>
          <circle r="2.5">
            <animateMotion
              dur="5.1s"
              repeatCount="indefinite"
              path="M215 164 Q284 216 351 263"
            />
          </circle>
        </g>

        {nodes.map((node) => (
          <g
            key={node.id}
            className="about-map-node"
            role="button"
            tabIndex={0}
            aria-label={copy.nodes[node.id]}
            aria-pressed={activeNode === node.id}
            onMouseEnter={() => activate(node.id)}
            onMouseLeave={reset}
            onFocus={() => activate(node.id)}
            onBlur={reset}
            onClick={() =>
              setActiveNode((current) =>
                current === node.id ? null : node.id,
              )
            }
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveNode((current) =>
                  current === node.id ? null : node.id,
                );
              }
              if (event.key === "Escape") reset();
            }}
          >
            <rect
              x={node.x - node.width / 2}
              y={node.y - 19}
              width={node.width}
              height="38"
              rx="19"
              className={activeNode === node.id ? "is-active" : ""}
            />
            <circle
              cx={node.x - node.width / 2 + 12}
              cy={node.y}
              r="3"
              className="about-map-node-indicator"
            />
            <text x={node.x + 5} y={node.y + 4} textAnchor="middle">
              {copy.nodes[node.id]}
            </text>
          </g>
        ))}

        <circle className="about-map-core" cx="215" cy="164" r="38" />
        <circle className="about-map-halo" cx="215" cy="164" r="48">
          <animate
            attributeName="r"
            values="45;54;45"
            dur="5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values=".38;.08;.38"
            dur="5s"
            repeatCount="indefinite"
          />
        </circle>
        <text className="about-map-core-label" x="215" y="169" textAnchor="middle">
          {isPersian ? "قابلیت" : "Feature"}
        </text>
      </svg>

      <p className="mt-1 min-h-6 text-center text-xs text-[var(--ink-faint)]" aria-live="polite">
        {activeNode ? copy.descriptions[activeNode] : copy.idle}
      </p>
      <span className="mt-1 block text-center text-[10px] text-[var(--ink-faint)] opacity-70">
        {copy.hint}
      </span>

      <style>{`
        .about-system-map .about-map-orbit {
          fill: none;
          stroke: var(--line-strong);
          stroke-width: 1;
          stroke-dasharray: 3 7;
          opacity: .8;
        }
        .about-system-map .about-map-links path {
          fill: none;
          stroke: var(--line-strong);
          stroke-width: 1.35;
          opacity: .8;
          transition: stroke .25s ease, stroke-width .25s ease, opacity .25s ease;
        }
        .about-system-map .about-map-links path.is-active {
          stroke: var(--accent-strong);
          stroke-width: 2.3;
          opacity: 1;
        }
        .about-system-map .about-map-particles circle {
          fill: var(--accent-strong);
          filter: drop-shadow(0 0 3px var(--accent-strong));
        }
        .about-system-map .about-map-node { cursor: pointer; outline: none; }
        .about-system-map .about-map-orbit-inner {
          opacity: .38;
          stroke-dasharray: 1 7;
        }
        .about-system-map .about-map-node rect {
          fill: var(--surface, transparent);
          stroke: var(--line-strong);
          stroke-width: 1.35;
          transition: fill .25s ease, stroke .25s ease, stroke-width .25s ease, filter .25s ease;
        }
        .about-system-map .about-map-node rect.is-active,
        .about-system-map .about-map-node:hover rect,
        .about-system-map .about-map-node:focus-visible rect {
          fill: color-mix(in srgb, var(--accent-strong) 10%, var(--surface, transparent));
          stroke: var(--accent-strong);
          stroke-width: 2;
          filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--accent-strong) 13%, transparent));
        }
        .about-system-map .about-map-node-indicator {
          fill: var(--accent-strong);
          opacity: .8;
        }
        .about-system-map .about-map-node text {
          fill: var(--ink);
          font-size: 11.5px;
          font-weight: 600;
          pointer-events: none;
        }
        .about-system-map .about-map-core {
          fill: var(--accent-strong);
          filter: drop-shadow(0 7px 13px color-mix(in srgb, var(--accent-strong) 24%, transparent));
        }
        .about-system-map .about-map-halo {
          fill: none;
          stroke: var(--accent-strong);
          stroke-width: 1;
          opacity: .3;
        }
        .about-system-map .about-map-core-label {
          fill: white;
          font-size: 13px;
          font-weight: 700;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-system-map .about-map-particles { display: none; }
          .about-system-map .about-map-halo animate { display: none; }
          .about-system-map .about-map-links path,
          .about-system-map .about-map-node circle { transition: none; }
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
