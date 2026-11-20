"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FileText, Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import Button from "@/components/ui/Button";
import ResumeModal from "@/components/ui/ResumeModal";
import ThemeToggle from "@/components/ui/ThemeToggle";

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + 120;
      for (const { sectionId } of navLinks) {
        const section = document.getElementById(sectionId);
        if (section && marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight) {
          setActiveSection(sectionId);
          return;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const navigateTo = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const navigation = (mobile = false) => (
    <nav aria-label={mobile ? "Mobile navigation" : "Main navigation"}>
      <ul className={mobile ? "grid grid-cols-2 gap-1" : "flex items-center gap-0.5"}>
        {navLinks.map(({ label, href, sectionId }) => (
          <li key={sectionId}>
            <a
              href={href}
              onClick={(event) => navigateTo(event, sectionId)}
              aria-current={activeSection === sectionId ? "location" : undefined}
              className={`inline-flex min-h-10 items-center rounded-md px-2.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg ${
                activeSection === sectionId
                  ? "text-accent-teal"
                  : "text-muted hover:bg-dark-surface hover:text-primary"
              } ${mobile ? "w-full px-3" : "whitespace-nowrap"}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-dark-border bg-dark-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-[68px] w-full max-w-[1536px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-14 xl:px-20">
          <a
            href="#home"
            onClick={(event) => navigateTo(event, "home")}
            aria-label={`${personalInfo.name}, home`}
            className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
          >
            <span className="block text-[15px] font-semibold tracking-tight text-primary">{personalInfo.name}</span>
            <span className="block text-[11px] text-muted">{personalInfo.role}</span>
          </a>

          <div className="hidden xl:block">{navigation()}</div>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <ThemeToggle />
            <Button
              onClick={() => setIsResumeModalOpen(true)}
              variant="ghost"
              size="sm"
              className="rounded-md px-3 text-[13px]"
              icon={<FileText className="h-4 w-4" />}
            >
              Resume
            </Button>
            <a
              href="#contact"
              onClick={(event) => navigateTo(event, "contact")}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent-teal px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-accent-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
            >
              Contact <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-dark-border text-primary transition-colors hover:bg-dark-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 cursor-default bg-black/40 xl:hidden"
            />
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="fixed left-0 right-0 top-[68px] z-50 border-b border-dark-border bg-dark-bg px-4 pb-5 pt-3 shadow-lg sm:px-8 xl:hidden"
            >
              {navigation(true)}
              <div className="mt-3 flex gap-2 border-t border-dark-border pt-4">
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    setIsResumeModalOpen(true);
                  }}
                  variant="outline"
                  size="sm"
                  className="min-h-10 flex-1 rounded-md"
                  icon={<FileText className="h-4 w-4" />}
                >
                  Resume
                </Button>
                <a
                  href="#contact"
                  onClick={(event) => navigateTo(event, "contact")}
                  className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md bg-accent-teal px-3 text-sm font-semibold text-white hover:bg-accent-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
                >
                  Contact <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
    </>
  );
};

export default Navbar;
