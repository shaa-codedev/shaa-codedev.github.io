"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePrintPdf = () => {
    setMobileMenuOpen(false);
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Monogram */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2.5 rounded-xl px-2 font-mono text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
          aria-label="E. Shanmugam — Back to Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm font-bold text-[var(--accent-primary)]">
            {PORTFOLIO_DATA.profile.monogram}
          </span>
          <span className="hidden text-sm font-sans font-semibold tracking-normal sm:inline">
            {PORTFOLIO_DATA.profile.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex md:items-center md:gap-1">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-[var(--border-subtle)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex md:items-center md:gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>

        {/* Mobile Controls (< md) */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <div
        id="mobile-nav-drawer"
        hidden={!mobileMenuOpen}
        className={`border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden ${
          mobileMenuOpen ? "block" : "hidden"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                  isActive
                    ? "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[var(--text-secondary)]">#{link.id}</span>
              </a>
            );
          })}

          <div className="mt-2 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
