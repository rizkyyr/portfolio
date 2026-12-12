"use client";

import React, { useEffect, useState } from "react";
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";
import { IconClose } from "./Icons";

export function CaseStudiesSection() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const flagship = CASE_STUDIES.find((item) => item.featured);
  const supporting = CASE_STUDIES.filter((item) => !item.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b py-14 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
            <p
              className="font-mono-meta text-xs font-medium uppercase tracking-wider"
              style={{ color: "var(--accent-text)" }}
            >
              01 / Studi Kasus Proyek Nyata
            </p>
          <h2
            id="projects-heading"
            className="mt-2 font-bold"
            style={{ fontSize: "clamp(1.625rem, 3vw, 2.25rem)" }}
          >
            Implementasi Sistem Produksi & Operasional
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
            Rekam jejak proyek yang dikerjakan langsung mulai dari analisis alur operasional,
            integrasi perangkat keras/AI, hingga manajemen infrastruktur produksi.
          </p>
        </div>

        {flagship && (
          <article className="surface-card mt-8 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="font-mono-meta text-xs font-medium"
                    style={{ color: "var(--accent-text)" }}
                  >
                    PROYEK UTAMA / {flagship.index}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {flagship.scope}
                  </span>
                </div>
                <h3
                  className="mt-3 font-bold"
                  style={{ fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)" }}
                >
                  {flagship.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
                  {flagship.summary}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                    Tantangan Operasional
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                    {flagship.challenge}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelected(flagship)}
                    className="btn-secondary"
                  >
                    Baca Rincian Arsitektur
                  </button>
                </div>
              </div>

              <div
                className="flex flex-col justify-between border-t pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                    Ruang Lingkup Solusi
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm" style={{ color: "var(--text-muted)" }}>
                    {flagship.solution.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul
                  className="mt-6 flex flex-wrap gap-1.5 border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                  aria-label="Teknologi Carefast Operation App"
                >
                  {flagship.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-meta rounded-[6px] border px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        borderColor: "var(--border)",
                        color: "var(--text)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )}

        <div className="mt-6 divide-y rounded-[12px] border" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
          {supporting.map((project) => (
            <article
              key={project.id}
              className="grid gap-4 p-6 transition-colors hover:bg-[var(--surface-2)] md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-2">
                <span className="font-mono-meta text-sm font-medium" style={{ color: "var(--accent-text)" }}>
                  {project.index}
                </span>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                  {project.scope}
                </p>
              </div>

              <div className="md:col-span-7">
                <h3 className="text-lg font-bold" style={{ color: "var(--text)" }}>
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {project.summary}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-meta rounded-[6px] border px-2 py-0.5 text-xs"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3 md:text-right">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="btn-secondary w-full md:w-auto"
                >
                  Detail Studi Kasus
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "var(--overlay-bg)" }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[12px] border p-6 sm:p-8"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-modal)",
            }}
          >
            <div
              className="flex items-start justify-between gap-4 border-b pb-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <p className="font-mono-meta text-xs" style={{ color: "var(--accent-text)" }}>
                  STUDI KASUS {selected.index} / {selected.scope}
                </p>
                <h3
                  id="case-study-dialog-title"
                  className="mt-1.5 text-xl font-bold"
                  style={{ color: "var(--text)" }}
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail studi kasus"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border hover:bg-[var(--surface-2)]"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--text)",
                }}
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                  Ringkasan
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                  {selected.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                  Tantangan
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {selected.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                  Langkah Implementasi
                </h4>
                <ul className="mt-2 space-y-2 text-sm" style={{ color: "var(--text)" }}>
                  {selected.solution.map((step) => (
                    <li key={step} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                  Teknologi & Perangkat
                </h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-meta rounded-[6px] border px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        borderColor: "var(--border)",
                        color: "var(--text)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <button type="button" onClick={() => setSelected(null)} className="btn-primary">
                Tutup Ringkasan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
