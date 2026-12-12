import React from "react";
import { PROFILE, VPS_APPS } from "@/data/portfolio";
import { IconExternal, IconServer } from "./Icons";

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
            <a href="#ecosystem" className="btn-primary">
              Buka Ekosistem VPS
            </a>
            <a href="#projects" className="btn-secondary">
              Lihat Studi Kasus
            </a>
          </div>
        </div>

        <aside
          aria-label="Direktori cepat subdomain VPS"
          className="surface-card reveal-enter p-5 sm:p-6 lg:col-span-5"
        >
          <div
            className="flex items-center justify-between gap-3 border-b pb-3.5"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--accent-text)" }}>
                <IconServer className="h-4 w-4" />
              </span>
              <h2 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                Hub Subdomain VPS ({PROFILE.vpsName})
              </h2>
            </div>
            <span className="font-mono-meta text-xs" style={{ color: "var(--text-muted)" }}>
              Root: {PROFILE.domain}
            </span>
          </div>

          <ul className="mt-3 divide-y" style={{ borderColor: "var(--border)" }}>
            {VPS_APPS.map((app) => (
              <li key={app.id} className="py-3 first:pt-1 last:pb-0">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[6px] px-2 py-1.5 transition-colors hover:bg-[var(--surface-2)]"
                >
                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-semibold group-hover:underline"
                      style={{ color: "var(--text)" }}
                    >
                      {app.name}
                    </p>
                    <p
                      className="font-mono-meta truncate text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {app.subdomain}
                    </p>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium"
                    style={{ color: "var(--accent-text)" }}
                  >
                    <span>Buka</span>
                    <IconExternal className="h-3.5 w-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className="mt-4 border-t pt-3.5 text-xs"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            Setiap proyek berjalan pada container dan port terpisah di VPS Ubuntu melalui reverse
            proxy dan Cloudflare SSL.
          </div>
        </aside>
      </div>
    </section>
  );
}
