"use client";

import React, { useState } from "react";
import { SKILL_DOMAINS } from "@/data/portfolio";

export function SkillsMatrixSection() {
  const [activeLayer, setActiveLayer] = useState<string>("all");

  const visibleDomains =
    activeLayer === "all"
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === activeLayer);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b py-14 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className="font-mono-meta text-xs font-medium uppercase tracking-wider"
              style={{ color: "var(--accent-text)" }}
            >
              02 / Keahlian & Arsitektur Teknis
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-bold"
              style={{ fontSize: "clamp(1.625rem, 3vw, 2.25rem)" }}
            >
              Matriks Lapisan Operasional & Pengembangan
            </h2>
            <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
              Kompetensi lintas lapisan dari infrastruktur server dan jaringan fisik hingga
              pengembangan aplikasi web, mobile, dan otomasi database.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lapisan keahlian"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLayer === "all"}
              onClick={() => setActiveLayer("all")}
              className="inline-flex min-h-[44px] items-center rounded-[6px] border px-3.5 text-sm font-medium"
              style={{
                backgroundColor: activeLayer === "all" ? "var(--accent-soft)" : "var(--surface)",
                borderColor: activeLayer === "all" ? "var(--accent)" : "var(--border-strong)",
                color: activeLayer === "all" ? "var(--accent-text)" : "var(--text)",
              }}
            >
              Semua Lapisan
            </button>
            {SKILL_DOMAINS.map((domain) => {
              const active = activeLayer === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLayer(domain.id)}
                  className="inline-flex min-h-[44px] items-center rounded-[6px] border px-3.5 text-sm font-medium"
                  style={{
                    backgroundColor: active ? "var(--accent-soft)" : "var(--surface)",
                    borderColor: active ? "var(--accent)" : "var(--border-strong)",
                    color: active ? "var(--accent-text)" : "var(--text)",
                  }}
                >
                  {domain.index}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {visibleDomains.map((domain) => (
            <div
              key={domain.id}
              className="surface-card grid gap-5 p-6 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-4">
                <span
                  className="font-mono-meta text-xs font-medium"
                  style={{ color: "var(--accent-text)" }}
                >
                  LAPISAN {domain.index}
                </span>
                <h3 className="mt-1.5 text-lg font-bold" style={{ color: "var(--text)" }}>
                  {domain.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {domain.subtitle}
                </p>
              </div>

              <ul
                className="grid gap-2.5 sm:grid-cols-2 lg:col-span-8"
                aria-label={`Daftar keahlian ${domain.title}`}
              >
                {domain.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-[6px] border px-3.5 py-2.5 text-sm font-medium"
                    style={{
                      backgroundColor: "var(--surface-2)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
