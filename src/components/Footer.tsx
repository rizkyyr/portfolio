import React from "react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-meta text-sm font-semibold" style={{ color: "var(--text)" }}>
            {PROFILE.domain}
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
            {PROFILE.name}, {PROFILE.role}.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
            Navigasi Halaman
          </h2>
          <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-sm hover:underline"
                  style={{ color: "var(--text)" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
