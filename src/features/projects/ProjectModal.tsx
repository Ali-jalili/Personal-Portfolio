/** @format */
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  Sparkles,
  GitBranch,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import type { Project } from "../../types/project";
import { useEffect, useId, useRef } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { translations } from "../../i18n/translations";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language } = useLanguage();
  const isPersian = language === "fa";
  const copy = translations[language].projects.modal;
  const titleId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const isOpen = Boolean(project);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    modalRef.current?.focus({ preventScroll: true });

    const getFocusableElements = () => {
      const container = modalRef.current;
      if (!container) return [];

      return Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (element) =>
          !element.hasAttribute("hidden") &&
          getComputedStyle(element).display !== "none" &&
          getComputedStyle(element).visibility !== "hidden",
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const container = modalRef.current;
      if (!container) return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (
          active === first ||
          active === container ||
          !container.contains(active)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        active === last ||
        active === container ||
        !container.contains(active)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (!project) return null;

  return createPortal(
    <>
      {/* 
        ۱. z-[9999] باعث می‌شود ۱۰۰٪ بالای نوبار بیفتد.
        ۲. overflow-hidden روی ظرف بیرونی مانع از اسکرول خوردن لایه‌ی تاریک می‌شود.
        ۳. flex items-center justify-center مودال را دقیقا وسط صفحه نگه می‌دارد.
      */}
      <div
        onClick={onClose}
        style={{ transform: "translateZ(0)" }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-md overflow-hidden"
      >
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          style={{ willChange: "opacity, transform" }}
          /* 
            max-h-[85vh] و overflow-y-auto اسکرول را فقط به داخلِ باکسِ مودال محدود می‌کند.
          */
          className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6 md:p-8 shadow-2xl focus:outline-none"
        >
          {/* Close Button - کاملا شناور روی محتوای داخلی مودال */}
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="sticky top-0 float-end z-30 rounded-full border border-[var(--line)] bg-[var(--surface-soft)] p-2 text-[var(--ink-muted)] hover:text-[var(--ink)] shadow-md transition"
          >
            <X size={18} />
          </button>

          {/* Modal Header */}
          <div className="mb-6 pe-10">
            <span
              className={`${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-xs uppercase tracking-[0.2em]"
              } text-[var(--accent-strong)]`}
            >
              {copy.caseStudyArchitecture}
            </span>
            <h2
              id={titleId}
              className={`${
                isPersian
                  ? "text-heading"
                  : "text-2xl md:text-3xl font-semibold tracking-tight"
              } text-[var(--ink)] mt-1`}
            >
              {project.title}
            </h2>
            <p
              className={`${
                isPersian ? "text-sm" : "text-sm leading-relaxed"
              } text-[var(--ink-muted)] mt-2`}
            >
              {project.overview}
            </p>
          </div>

          {/* Grid Information */}
          <div
            className={`mb-8 grid gap-5 ${
              isPersian ? "lg:grid-cols-3" : "md:grid-cols-3"
            }`}
          >
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 flex flex-col justify-between">
              <div>
                <span
                  className={`${
                    isPersian
                      ? "fa-meta"
                      : "font-mono text-[10px] uppercase tracking-wider"
                  } text-[var(--ink-faint)] block mb-1`}
                >
                  {copy.coreChallenge}
                </span>
                <p
                  className={`${
                    isPersian ? "text-sm" : "text-xs leading-6"
                  } text-[var(--ink-muted)]`}
                >
                  {project.problem}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
              <span
                className={`${
                  isPersian
                    ? "fa-meta"
                    : "font-mono text-[10px] uppercase tracking-wider"
                } text-[var(--ink-faint)] block mb-2`}
              >
                {copy.engineeringFocus}
              </span>
              <div className="grid gap-2">
                {project.focus.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2 ${
                      isPersian ? "text-sm" : "text-xs"
                    } text-[var(--ink-muted)]`}
                  >
                    <CheckCircle2
                      size={13}
                      className="text-[var(--ok)] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
              <span
                className={`${
                  isPersian
                    ? "fa-meta"
                    : "font-mono text-[10px] uppercase tracking-wider"
                } text-[var(--ink-faint)] block mb-2`}
              >
                {copy.keyFeatures}
              </span>
              <div className="grid gap-2">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2 ${
                      isPersian ? "text-sm" : "text-xs"
                    } text-[var(--ink-muted)]`}
                  >
                    <Sparkles
                      size={13}
                      className="text-[var(--accent-strong)] shrink-0 mt-0.5"
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <span
              className={`${
                isPersian
                  ? "fa-meta"
                  : "font-mono text-[10px] uppercase tracking-wider"
              } text-[var(--ink-faint)] block mb-2`}
            >
              {copy.technologiesUsed}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-1 font-mono text-xs text-[var(--ink-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end pt-6 border-t border-[var(--line)]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-ghost ${isPersian ? "text-sm" : "text-xs"}`}
              >
                <GitBranch size={14} /> {copy.sourceCode}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-primary ${isPersian ? "text-sm" : "text-xs"}`}
              >
                <Globe size={14} /> {copy.liveWorkspace}{" "}
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </>,
    document.body,
  );
}
