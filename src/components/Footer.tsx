import React from "react";
import { NAV_ITEMS, PROFILE, VPS_APPS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <p className="font-mono-meta text-sm font-semibold" style={{ color: "var(--text)" }}>
            {PROFILE.domain}
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
            {PROFILE.name}, {PROFILE.role}.
          </p>
          <p className="mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
            Di-host pada VPS Ubuntu ({PROFILE.vpsName}) dengan Cloudflare DNS & SSL.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:col-span-7">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Navigasi Halaman
            </h2>
            <ul className="mt-2.5 space-y-1">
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
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Subdomain VPS
            </h2>
            <ul className="mt-2.5 space-y-1">
              {VPS_APPS.map((app) => (
                <li key={app.id}>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-meta inline-flex min-h-[36px] items-center text-xs hover:underline sm:text-sm"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {app.subdomain}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
