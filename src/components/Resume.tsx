"use client";

import { useState } from "react";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Printer,
} from "lucide-react";
import { PORTFOLIO_DATA, type SkillCategoryFilter } from "@/data/portfolio";
import { BrandLogo } from "@/components/BrandLogo";
import { withBasePath } from "@/lib/utils";

const FILTERS: SkillCategoryFilter[] = ["All", ".NET", "React.js", "SQL", "Power BI"];

export function Resume() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryFilter>("All");

  const filteredExperience =
    activeFilter === "All"
      ? PORTFOLIO_DATA.experience
      : PORTFOLIO_DATA.experience.filter((item) =>
          (item.tags as readonly string[]).includes(activeFilter)
        );

  return (
    <section
      id="resume"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Print-Only Resume Identity Banner */}
        <div className="hidden print-only mb-6 border-b border-slate-300 pb-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="icon" className="h-10 w-10 shrink-0" decorative />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{PORTFOLIO_DATA.profile.name}</h1>
              <p className="text-sm font-medium text-slate-700">
                {PORTFOLIO_DATA.profile.headlineRole}
              </p>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            {PORTFOLIO_DATA.profile.email} | {PORTFOLIO_DATA.profile.phoneDisplay} |{" "}
            {PORTFOLIO_DATA.profile.locationShort} | {PORTFOLIO_DATA.profile.linkedinHandle}
          </p>
        </div>

        {/* Section Header + Print & Download Action Bar */}
        <div className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              03 / Experience, Education &amp; Credentials
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              Production Engineering Track Record
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              Filter experience by technology pillar or export a print-ready PDF and Markdown resume.
            </p>
          </div>

          <div className="no-print flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
            <a
              href={withBasePath("/resume.md")}
              download="E_Shanmugam_Resume.md"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Download resume.md</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Skill Filter Pills (44px+ touch targets) */}
        <div className="no-print mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            Filter Stack:
          </span>
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? "bg-[var(--accent-primary)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Experience Timeline */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Work Experience</h3>
            </div>

            <ol className="relative space-y-5 border-l-2 border-[var(--border-subtle)] pl-5 sm:pl-6">
              {filteredExperience.map((job) => (
                <li key={job.id} className="relative">
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-surface)] sm:-left-[33px] ${
                      job.isCurrent ? "bg-[var(--status-live)]" : "bg-[var(--accent-primary)]"
                    }`}
                  />

                  <article className="print-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                            {job.company}
                          </h4>
                          {job.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--status-live)]">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]"
                                aria-hidden="true"
                              />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--accent-primary)]">
                          {job.role}
                        </p>
                      </div>

                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                        {job.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                      {job.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          {/* Education & Certifications Column */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            {/* Education */}
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <GraduationCap
                  className="h-5 w-5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Education</h3>
              </div>

              <div className="space-y-3">
                {PORTFOLIO_DATA.education.map((edu) => (
                  <article
                    key={edu.id}
                    className="print-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {edu.degree}
                      </h4>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                        {edu.score}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                      {edu.institution}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                      {edu.period}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Certifications</h3>
              </div>

              <div className="space-y-3">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="print-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 shadow-sm"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {cert.issuer}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cert.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cert.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
