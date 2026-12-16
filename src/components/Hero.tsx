"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Database,
  Layers,
  Layout,
  Server,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const stageIcons = {
  sql: Database,
  dotnet: Server,
  react: Layout,
  powerbi: BarChart3,
} as const;

export function Hero() {
  const [selectedStageId, setSelectedStageId] = useState<string>(
    PORTFOLIO_DATA.pipelineStages[0].id
  );

  const activeStage =
    PORTFOLIO_DATA.pipelineStages.find((stage) => stage.id === selectedStageId) ??
    PORTFOLIO_DATA.pipelineStages[0];

  return (
    <section
      id="home"
      className="scroll-mt-20 relative overflow-hidden border-b border-[var(--border-subtle)] bg-engineering-grid"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Executive Trust Copy & CTAs */}
          <div className="min-w-0 lg:col-span-6">
            {/* Live Status Pill */}
            <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 shadow-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-live)] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--status-live)]" />
              </span>
              <span className="truncate font-mono text-xs font-medium text-[var(--text-primary)] sm:text-xs">
                {PORTFOLIO_DATA.profile.liveStatus}
              </span>
            </div>

            {/* Identity & Fluid Headline */}
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] sm:text-sm">
              {PORTFOLIO_DATA.profile.name} • {PORTFOLIO_DATA.profile.headlineRole}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.12]">
              {PORTFOLIO_DATA.profile.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PORTFOLIO_DATA.profile.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs (44px+ tap target) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#resume"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Explore Resume &amp; Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-6 sm:gap-6">
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Experience
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {PORTFOLIO_DATA.profile.experienceYears}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Enterprise Scale
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {PORTFOLIO_DATA.profile.modulesScaled}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Delivery Scope
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {PORTFOLIO_DATA.profile.coreStackCount}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive End-to-End Architecture Pipeline */}
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-sm sm:p-6">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      End-to-End Architecture Matrix
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Select any layer to inspect production responsibilities
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--status-live)]">
                  Production Ready
                </span>
              </div>

              {/* 4 Clickable Pipeline Nodes */}
              <div
                role="tablist"
                aria-label="End-to-End Architecture Layers"
                className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {PORTFOLIO_DATA.pipelineStages.map((stage, index) => {
                  const Icon = stageIcons[stage.id as keyof typeof stageIcons];
                  const isSelected = stage.id === activeStage.id;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`pipeline-panel-${stage.id}`}
                      id={`pipeline-tab-${stage.id}`}
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`group flex min-h-[56px] w-full items-center justify-between gap-2 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[var(--accent-primary)] bg-[var(--bg-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]/60"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                            isSelected
                              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                              : "border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] text-[var(--text-secondary)]">
                            Stage {stage.step}
                          </span>
                          <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                            {stage.title}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isSelected
                            ? "text-[var(--accent-primary)] translate-x-0.5"
                            : "text-[var(--text-secondary)] opacity-60 group-hover:opacity-100"
                        }`}
                        aria-hidden="true"
                      />
                      {index < PORTFOLIO_DATA.pipelineStages.length - 1 ? null : null}
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Inspector Panel */}
              <div
                role="tabpanel"
                id={`pipeline-panel-${activeStage.id}`}
                aria-labelledby={`pipeline-tab-${activeStage.id}`}
                className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {activeStage.step} • {activeStage.layer}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {activeStage.title}
                    </h3>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-right">
                    <span className="block font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                      {activeStage.metricLabel}
                    </span>
                    <span className="block font-mono text-xs font-bold text-[var(--text-primary)]">
                      {activeStage.metricValue}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeStage.summary}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {activeStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-live)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                  {activeStage.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
