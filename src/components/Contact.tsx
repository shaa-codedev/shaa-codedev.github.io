"use client";

import { useState } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older or restricted clipboard environments
      const textArea = document.createElement("textarea");
      textArea.value = PORTFOLIO_DATA.profile.email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <section id="contact" className="scroll-mt-20 bg-[var(--bg-primary)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              04 / Direct Channels
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              Let&apos;s build reliable systems together
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Available for architecture discussions, full-stack .NET &amp; React engineering
              opportunities, and enterprise Power BI &amp; SQL analytics initiatives.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            {/* Email Card with One-Click Copy */}
            <article className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm lg:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                {copied && (
                  <span
                    role="status"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-semibold text-[var(--status-live)]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied!
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">Email</h3>
              <p className="mt-1 break-all font-mono text-sm text-[var(--text-secondary)]">
                {PORTFOLIO_DATA.profile.email}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  aria-label="Open email client to send message to E. Shanmugam"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">Send Email</span>
                </a>
              </div>
            </article>

            {/* Phone Card (tel: tap-to-call) */}
            <article className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm lg:col-span-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">Phone</h3>
              <p className="mt-1 font-mono text-sm text-[var(--text-secondary)]">
                {PORTFOLIO_DATA.profile.phoneDisplay}
              </p>
              <div className="mt-5">
                <a
                  href={PORTFOLIO_DATA.profile.phoneHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Direct</span>
                </a>
              </div>
            </article>

            {/* LinkedIn Card */}
            <article className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm lg:col-span-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] font-mono text-sm font-bold text-[var(--accent-primary)]">
                in
              </span>
              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">LinkedIn</h3>
              <p className="mt-1 truncate font-mono text-sm text-[var(--text-secondary)]">
                {PORTFOLIO_DATA.profile.linkedinHandle}
              </p>
              <div className="mt-5">
                <a
                  href={PORTFOLIO_DATA.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Location Card */}
            <article className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm lg:col-span-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">Location</h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                {PORTFOLIO_DATA.profile.locationShort}
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--status-live)]">
                IST (UTC+5:30)
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Minimal Footer with Back-to-Top */}
      <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <span className="font-mono text-sm font-bold text-[var(--accent-primary)]">
              {PORTFOLIO_DATA.profile.monogram}
            </span>
            <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
              {PORTFOLIO_DATA.profile.name} • Full-Stack .NET, React.js, SQL &amp; Power BI
            </p>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:text-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
