/** @format */

import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { Menu, X } from "lucide-react";

import ThemeToggle from "../components/ThemeToggle";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../i18n/LanguageContext";
import { translations } from "../i18n/translations";

const navItems = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "process", href: "#how-i-work" },
  { key: "resume", href: "#resume" },
] as const;
const sectionIds = navItems.map((item) => item.href.slice(1));

const ease = [0.23, 1, 0.32, 1] as const;

function Navbar() {
  const { language, setLanguage } = useLanguage();
  const copy = translations[language];
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useActiveSection(sectionIds);

  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (href: string) => {
    setActiveSection(href.slice(1));
    closeMenu();
  };

  const renderLanguageSwitcher = (compact = false) => (
    <div
      role="group"
      aria-label={copy.nav.languageSelection}
      dir="ltr"
      className="inline-flex shrink-0 items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-0.5"
    >
      <button
        type="button"
        aria-label={copy.nav.englishLanguage}
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className={`${compact ? "h-7 min-w-7 px-1.5 text-[10px]" : "h-8 min-w-8 px-2 text-[11px]"} rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)] ${
          language === "en"
            ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        aria-label={copy.nav.persianLanguage}
        aria-pressed={language === "fa"}
        onClick={() => setLanguage("fa")}
        className={`${compact ? "h-7 min-w-7 px-1.5 text-[10px]" : "h-8 min-w-8 px-2 text-[11px]"} rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)] ${
          language === "fa"
            ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
        }`}
      >
        FA
      </button>
    </div>
  );

  // Close the mobile menu when Escape is pressed. The keydown listener is
  // only attached while the menu is open and is cleaned up on close/unmount,
  // so there is no global listener listening when the menu is closed.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeMenu();
    };
    const handleScroll = () => closeMenu();
    const handleResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease,
      }}
      className="fixed inset-x-0 top-0 z-50 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] py-3 sm:px-6 sm:py-4"
    >
      <div className="container">
        <nav
          ref={navRef}
          className="
            relative
            flex
            items-center
            justify-between
            rounded-full
            border
            border-[var(--line)]
            bg-[color:var(--surface)]/92
            px-4
            py-2.5
            sm:px-5
            sm:py-3
            shadow-[0_8px_30px_rgba(0,0,0,0.04)]
          "
        >
          {/* Brand */}

          <a
            href="#hero"
            onClick={closeMenu}
            className="
              font-sans
              text-[16px]
              font-semibold
              tracking-[-0.02em]
              text-[var(--ink)]
              transition-colors
              duration-300
              hover:text-[var(--accent)]
            "
          >
            <span dir="ltr">
              Ali Jalili<span className="text-[var(--accent)]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`
                  relative
                  rounded-full
                  px-2
                  py-1.5
                  font-sans
                  text-[14px]
                  font-medium
                  text-[var(--ink-muted)]
                  transition-colors
                  duration-300
                  hover:text-[var(--ink)]
                  ${language === "fa" ? "tracking-normal" : "tracking-[-0.01em]"}
                  ${
                    activeSection === item.href.slice(1)
                      ? "text-[var(--accent-strong)]"
                      : ""
                  }
                `}
              >
                {activeSection === item.href.slice(1) && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-soft)]"
                  />
                )}
                <span className="relative z-10">{copy.nav[item.key]}</span>
              </a>
            ))}
          </div>

          {/* Desktop Actions */}

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            {renderLanguageSwitcher()}

            <a
              href="#contact"
              className="
                rounded-full
                border
                border-[var(--line-strong)]
                bg-[var(--surface-soft)]
                px-4
                py-2
                font-sans
                text-[14px]
                font-medium
                text-[var(--ink)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-[var(--accent)]
                hover:bg-[var(--accent-soft)]
                hover:text-[var(--accent-strong)]
              "
            >
              {copy.nav.contact}
            </a>
          </div>

          {/* Mobile Controls */}

          <div className="flex items-center gap-1.5 lg:hidden">
            <ThemeToggle />
            {renderLanguageSwitcher(true)}

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((prev) => !prev)}
              className="
                grid
                h-9
                w-9
                place-items-center
                rounded-full
                border
                border-[var(--line)]
                text-[var(--ink-muted)]
                transition-all
                duration-200
                hover:border-[var(--line-strong)]
                hover:text-[var(--ink)]
              "
            >
              {isOpen ? (
                <X size={17} strokeWidth={1.5} />
              ) : (
                <Menu size={17} strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}

          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="mobile-navigation"
                initial={{
                  opacity: 0,
                  y: -8,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  scale: 0.98,
                }}
                transition={{
                  duration: 0.25,
                  ease,
                }}
                className="
                  absolute
                  left-0
                  right-0
                  top-[calc(100%+8px)]
                  rounded-2xl
                  border
                  border-[var(--line)]
                  bg-[color:var(--surface)]/95
                  p-3
                  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                  backdrop-blur-xl
                  lg:hidden
                "
              >
                <div className="flex flex-col">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        px-4
                        py-3
                        font-sans
                        text-sm
                        font-medium
                        text-[var(--ink-muted)]
                        transition-colors
                        hover:bg-[var(--surface-soft)]
                        hover:text-[var(--ink)]
                      "
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          activeSection === item.href.slice(1)
                            ? "bg-[var(--accent)]"
                            : "bg-transparent"
                        }`}
                      />
                      {copy.nav[item.key]}
                    </a>
                  ))}

                  <div className="my-2 h-px bg-[var(--line)]" />

                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="
                      mt-2
                      rounded-xl
                      bg-[var(--accent-soft)]
                      px-4
                      py-3
                      font-sans
                      text-sm
                      font-medium
                      text-[var(--accent-strong)]
                      transition-colors
                      hover:bg-[var(--accent)]
                      hover:text-white
                    "
                  >
                    {copy.nav.contact}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </motion.header>
  );
}

export default Navbar;
