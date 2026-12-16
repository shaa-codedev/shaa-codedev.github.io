"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Code2,
  Database,
  Layout,
  Server,
  Ticket,
} from "lucide-react";
import { PORTFOLIO_DATA, type BiFilterPreset } from "@/data/portfolio";

const pillarIcons = {
  server: Server,
  layout: Layout,
  database: Database,
  barChart: BarChart3,
} as const;

export function About() {
  const [selectedPresetId, setSelectedPresetId] = useState<BiFilterPreset["id"]>("all");

  const activePreset =
    PORTFOLIO_DATA.biPresets.find((preset) => preset.id === selectedPresetId) ??
    PORTFOLIO_DATA.biPresets[0];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Section Heading & Engineering Narrative */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              02 / Engineering Philosophy &amp; Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              Full-stack rigor paired with enterprise business intelligence
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {PORTFOLIO_DATA.profile.aboutSummary}
            </p>
          </div>
        </div>

        {/* 4-Pillar Bento Skill Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {PORTFOLIO_DATA.skillPillars.map((pillar) => {
            const Icon = pillarIcons[pillar.iconName];
            return (
              <article
                key={pillar.id}
                className="print-card min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-colors hover:border-[var(--accent-primary)]/60 lg:col-span-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">{pillar.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Featured Work & Interactive SQL-to-Power BI Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Project: e-Tickets */}
          <article className="print-card min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                  <Ticket className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Featured Architecture
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {PORTFOLIO_DATA.featuredProject.name}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                {PORTFOLIO_DATA.featuredProject.badge}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
              {PORTFOLIO_DATA.featuredProject.subtitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {PORTFOLIO_DATA.featuredProject.summary}
            </p>

            {/* eCommerce Workflow Steps */}
            <ol className="mt-5 space-y-2.5">
              {PORTFOLIO_DATA.featuredProject.workflowSteps.map((item, idx) => (
                <li
                  key={item.stage}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-primary)] font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      {item.stage}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
              {PORTFOLIO_DATA.featuredProject.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Interactive SQL-to-Power BI KPI Widget */}
          <article className="print-card min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--status-live)]">
                    Interactive BI Preview
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Enterprise SQL-to-Power BI Telemetry
                  </h3>
                </div>
              </div>

              {/* Filter Tabs (44px+ minimum height) */}
              <div
                role="tablist"
                aria-label="Filter BI telemetry domain"
                className="no-print flex flex-wrap gap-1.5"
              >
                {PORTFOLIO_DATA.biPresets.map((preset) => {
                  const isActive = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[var(--accent-primary)] text-white"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* KPI Summary Row */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activePreset.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    {kpi.label}
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)]">
                    {kpi.value}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--status-live)]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{kpi.delta}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Lightweight Custom SVG Bar & Target Chart */}
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Module Readiness vs. Benchmark (%)
                </span>
                <div className="flex items-center gap-4 text-[11px] font-mono text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    Delivered
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-sm bg-[var(--status-live)]"
                      aria-hidden="true"
                    />
                    Target SLA
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 500 180"
                className="h-44 w-full overflow-visible"
                role="img"
                aria-label={`Power BI metric chart for ${activePreset.label}`}
              >
                {/* Horizontal Reference Lines */}
                {[25, 50, 75, 100].map((tick) => {
                  const y = 145 - (tick / 100) * 120;
                  return (
                    <g key={tick}>
                      <line
                        x1="34"
                        y1={y}
                        x2="490"
                        y2={y}
                        stroke="var(--border-subtle)"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                      <text
                        x="26"
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--text-secondary)"
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Bars + Benchmark Markers */}
                {activePreset.series.map((item, idx) => {
                  const groupWidth = 88;
                  const x = 48 + idx * groupWidth;
                  const barHeight = (item.value / 100) * 120;
                  const barY = 145 - barHeight;
                  const targetY = 145 - (item.target / 100) * 120;

                  return (
                    <g key={item.name}>
                      {/* Background Track */}
                      <rect
                        x={x}
                        y={25}
                        width="44"
                        height="120"
                        rx="6"
                        fill="var(--bg-surface)"
                        stroke="var(--border-subtle)"
                        strokeWidth="1"
                      />
                      {/* Actual Bar */}
                      <rect
                        x={x}
                        y={barY}
                        width="44"
                        height={barHeight}
                        rx="6"
                        fill="var(--accent-primary)"
                        className="transition-all duration-300"
                      />
                      {/* Target Marker Line */}
                      <line
                        x1={x - 4}
                        y1={targetY}
                        x2={x + 48}
                        y2={targetY}
                        stroke="var(--status-live)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      {/* Value Label */}
                      <text
                        x={x + 22}
                        y={barY - 6}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                      >
                        {item.value}%
                      </text>
                      {/* X-Axis Category */}
                      <text
                        x={x + 22}
                        y={166}
                        textAnchor="middle"
                        fill="var(--text-secondary)"
                        fontSize="11"
                        fontFamily="var(--font-sans)"
                      >
                        {item.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Simulated Query Preview */}
            <div className="mt-4 flex items-center gap-2.5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5">
              <Code2
                className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <code className="whitespace-nowrap font-mono text-xs text-[var(--text-secondary)]">
                {activePreset.queryNote}
              </code>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
