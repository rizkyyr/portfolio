import React from "react";
import { CORE_FOCUS, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b py-12 sm:py-16 lg:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        <div className="reveal-enter lg:col-span-7">
          <p
            className="font-mono-meta mb-3 text-xs font-medium tracking-wide sm:text-sm"
            style={{ color: "var(--accent-text)" }}
          >
            {PROFILE.role}
          </p>

          <h1
            id="hero-heading"
            className="font-bold tracking-tight"
            style={{
              fontSize: "clamp(2.125rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              color: "var(--text)",
            }}
          >
            {PROFILE.name}
          </h1>

          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--text-muted)" }}
          >
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Lihat Studi Kasus
            </a>
            <a href="#contact" className="btn-secondary">
              Hubungi Saya
            </a>
          </div>
        </div>

        <aside
          aria-label="Ringkasan fokus kerja"
          className="surface-card reveal-enter p-5 sm:p-6 lg:col-span-5"
        >
          <div
            className="border-b pb-3.5"
            style={{ borderColor: "var(--border)" }}
          >
            <h2 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
              Fokus Operasional & Rekayasa
            </h2>
          </div>

          <ul className="mt-3 divide-y" style={{ borderColor: "var(--border)" }}>
            {CORE_FOCUS.map((item) => (
              <li key={item.index} className="py-3.5 first:pt-1 last:pb-0">
                <div className="flex items-start gap-3">
                  <span
                    className="font-mono-meta mt-0.5 text-xs font-medium"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
