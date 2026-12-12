"use client";

import React, { useCallback, useEffect, useState } from "react";
import { VPS_APPS, type VpsApp } from "@/data/portfolio";
import type { EcosystemAppItem, ProbeStatus } from "@/app/api/ecosystem/route";
import { IconCheck, IconCopy, IconExternal, IconRefresh, IconSearch } from "./Icons";

const CATEGORIES = ["Semua", "Produktivitas", "E-Commerce", "HR & API"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

interface VpsEcosystemSectionProps {
  onNotify: (message: string) => void;
}

function toInitialItems(apps: VpsApp[]): EcosystemAppItem[] {
  return apps.map((app) => ({
    ...app,
    liveStatus: "unchecked" as ProbeStatus,
    latencyMs: null,
  }));
}

export function VpsEcosystemSection({ onNotify }: VpsEcosystemSectionProps) {
  const [apps, setApps] = useState<EcosystemAppItem[]>(() => toInitialItems(VPS_APPS));
  const [category, setCategory] = useState<CategoryFilter>("Semua");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [probedAt, setProbedAt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchEcosystem = useCallback(
    async (opts: { probe?: boolean; cat?: CategoryFilter; q?: string } = {}) => {
      const targetCategory = opts.cat ?? category;
      const targetQuery = opts.q ?? query;
      const probe = opts.probe ?? false;

      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (targetCategory !== "Semua") params.set("category", targetCategory);
        if (targetQuery.trim()) params.set("q", targetQuery.trim());
        if (probe) params.set("probe", "1");

        const res = await fetch(`/api/ecosystem?${params.toString()}`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Server gagal memuat daftar aplikasi VPS.");
        }

        const data = (await res.json()) as {
          items: EcosystemAppItem[];
          checkedAt: string;
          probed: boolean;
        };

        setApps(data.items);
        if (data.probed) {
          setProbedAt(new Date(data.checkedAt).toLocaleTimeString("id-ID"));
          onNotify("Pengecekan status subdomain VPS selesai.");
        }
      } catch {
        setError("Gagal mengambil status ekosistem VPS. Periksa koneksi lalu coba lagi.");
      } finally {
        setLoading(false);
      }
    },
    [category, onNotify, query]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchEcosystem({ probe: false, cat: category, q: query });
    }, 180);
    return () => clearTimeout(timer);
  }, [category, query, fetchEcosystem]);

  const handleCopy = async (app: EcosystemAppItem) => {
    try {
      await navigator.clipboard.writeText(app.url);
      setCopiedId(app.id);
      onNotify(`URL ${app.subdomain} disalin ke clipboard.`);
      setTimeout(() => setCopiedId((prev) => (prev === app.id ? null : prev)), 2000);
    } catch {
      onNotify(`Salin manual: ${app.url}`);
    }
  };

  const resetFilters = () => {
    setCategory("Semua");
    setQuery("");
  };

  const renderStatusText = (app: EcosystemAppItem) => {
    if (app.liveStatus === "online") {
      return app.latencyMs !== null ? `Aktif (${app.latencyMs} ms)` : "Aktif";
    }
    if (app.liveStatus === "standby") {
      return "Standby / Belum Terpublikasi";
    }
    return `Port :${app.port}`;
  };

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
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
              01 / Ekosistem VPS
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-2 font-bold"
              style={{ fontSize: "clamp(1.625rem, 3vw, 2.25rem)" }}
            >
              Sub-Menu Aplikasi di Subdomain VPS
            </h2>
            <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
              Portofolio ini menjadi pintu utama di root domain{" "}
              <span className="font-mono-meta" style={{ color: "var(--text)" }}>
                teukuriskirinaldi.cv
              </span>
              , sementara proyek lain dijalankan terisolasi pada container dan subdomain masing-masing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchEcosystem({ probe: true })}
              disabled={loading}
              className="btn-secondary"
            >
              <IconRefresh className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>{loading ? "Memeriksa..." : "Cek Status Subdomain"}</span>
            </button>
            {probedAt && (
              <span className="font-mono-meta text-xs" style={{ color: "var(--text-muted)" }}>
                Diperiksa {probedAt}
              </span>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori aplikasi VPS"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className="inline-flex min-h-[44px] items-center rounded-[6px] border px-3.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: active ? "var(--accent-soft)" : "var(--surface)",
                    borderColor: active ? "var(--accent)" : "var(--border-strong)",
                    color: active ? "var(--accent-text)" : "var(--text)",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:max-w-xs">
            <label htmlFor="ecosystem-search" className="sr-only">
              Cari aplikasi atau teknologi
            </label>
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-muted)" }}
            >
              <IconSearch className="h-4 w-4" />
            </span>
            <input
              id="ecosystem-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama, subdomain, atau stack..."
              className="field-input pl-9"
            />
          </div>
        </div>

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 grid gap-5 md:grid-cols-2"
          >
            <span className="sr-only">Memuat daftar aplikasi VPS...</span>
            {[0, 1].map((item) => (
              <div
                key={item}
                className="surface-card h-56 animate-pulse p-6"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div
                  className="h-4 w-32 rounded"
                  style={{ backgroundColor: "var(--surface-2)" }}
                />
                <div
                  className="mt-4 h-6 w-2/3 rounded"
                  style={{ backgroundColor: "var(--surface-2)" }}
                />
                <div
                  className="mt-3 h-14 w-full rounded"
                  style={{ backgroundColor: "var(--surface-2)" }}
                />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="surface-card mt-8 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center"
            style={{ borderColor: "var(--danger)" }}
          >
            <div>
              <h3 className="text-base font-semibold" style={{ color: "var(--danger)" }}>
                Tidak dapat memuat data ekosistem VPS
              </h3>
              <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
                {error}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void fetchEcosystem({ probe: false })}
              className="btn-secondary shrink-0"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && apps.length === 0 && (
          <div className="surface-card mt-8 p-8 text-center">
            <h3 className="text-base font-semibold" style={{ color: "var(--text)" }}>
              Tidak ada aplikasi yang cocok dengan pencarian
            </h3>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              Ubah kata kunci atau kembalikan filter kategori ke Semua untuk melihat seluruh
              subdomain VPS.
            </p>
            <div className="mt-5">
              <button type="button" onClick={resetFilters} className="btn-secondary">
                Reset Filter
              </button>
            </div>
          </div>
        )}

        {!loading && !error && apps.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {apps.map((app) => {
              const isFeatured = Boolean(app.featured) && category === "Semua" && !query.trim();
              return (
                <article
                  key={app.id}
                  className={`surface-card surface-card-interactive flex flex-col justify-between p-6 ${
                    isFeatured ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="font-mono-meta rounded-[6px] border px-2.5 py-1 text-xs"
                        style={{
                          backgroundColor: "var(--surface-2)",
                          borderColor: "var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {app.category}
                      </span>
                      <span
                        className="font-mono-meta rounded-[6px] border px-2.5 py-1 text-xs font-medium"
                        style={{
                          backgroundColor:
                            app.liveStatus === "online" ? "var(--accent-soft)" : "var(--surface-2)",
                          borderColor:
                            app.liveStatus === "online" ? "var(--accent)" : "var(--border)",
                          color:
                            app.liveStatus === "online"
                              ? "var(--accent-text)"
                              : "var(--text-muted)",
                        }}
                      >
                        {renderStatusText(app)}
                      </span>
                    </div>

                    <div className={isFeatured ? "mt-4 grid gap-6 lg:grid-cols-12" : "mt-4"}>
                      <div className={isFeatured ? "lg:col-span-7" : ""}>
                        <h3 className="text-xl font-bold" style={{ color: "var(--text)" }}>
                          {app.name}
                        </h3>
                        <p
                          className="font-mono-meta mt-1 break-all text-xs sm:text-sm"
                          style={{ color: "var(--accent-text)" }}
                        >
                          {app.subdomain}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                          {app.summary}
                        </p>
                      </div>

                      <div className={isFeatured ? "lg:col-span-5 lg:border-l lg:pl-6" : "mt-4"} style={isFeatured ? { borderColor: "var(--border)" } : undefined}>
                        <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                          Arsitektur Host
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                          {app.architecture}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Stack ${app.name}`}>
                          {app.stack.map((tech) => (
                            <li
                              key={tech}
                              className="font-mono-meta rounded-[6px] border px-2 py-0.5 text-xs"
                              style={{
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
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center gap-3 border-t pt-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm"
                    >
                      <span>Buka Subdomain</span>
                      <IconExternal className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopy(app)}
                      className="btn-secondary text-sm"
                    >
                      {copiedId === app.id ? (
                        <>
                          <IconCheck className="h-4 w-4" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <IconCopy className="h-4 w-4" />
                          <span>Salin URL</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
