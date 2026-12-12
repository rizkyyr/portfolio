"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { contactSchema, type ContactFormInput } from "@/lib/validation";
import { IconCheck, IconCopy, IconExternal } from "./Icons";

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

const TOPICS: ContactFormInput["topic"][] = [
  "Kolaborasi Proyek",
  "Infrastruktur & VPS",
  "Diskusi Karier",
  "Lainnya",
];

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>({
    name: "",
    email: "",
    topic: "Kolaborasi Proyek",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      onNotify("Alamat email berhasil disalin.");
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      onNotify(`Salin manual: ${PROFILE.email}`);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitState({ type: "idle", message: "" });
    const parsed = contactSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setSubmitState({
        type: "error",
        message: "Periksa kembali kolom yang masih belum valid.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        message: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) setFieldErrors(payload.errors);
        setSubmitState({
          type: "error",
          message: payload.message || "Gagal mengirim pesan. Coba lagi beberapa saat.",
        });
        return;
      }

      setSubmitState({ type: "success", message: payload.message });
      onNotify("Pesan berhasil dikirim.");
      setForm({
        name: "",
        email: "",
        topic: "Kolaborasi Proyek",
        message: "",
      });
    } catch {
      setSubmitState({
        type: "error",
        message: "Koneksi terputus saat mengirim pesan. Anda bisa mengirim langsung via email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p
            className="font-mono-meta text-xs font-medium uppercase tracking-wider"
            style={{ color: "var(--accent-text)" }}
          >
            04 / Kontak & Kolaborasi
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-bold"
            style={{ fontSize: "clamp(1.625rem, 3vw, 2.25rem)" }}
          >
            Diskusikan Proyek atau Infrastruktur
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
            Terbuka untuk diskusi seputar pengelolaan server dan jaringan enterprise, pembangunan
            aplikasi operasional internal, maupun integrasi layanan di VPS.
          </p>

          <div className="surface-card mt-6 space-y-4 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                Email Langsung
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono-meta break-all text-sm font-medium underline-offset-4 hover:underline"
                  style={{ color: "var(--text)" }}
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="btn-secondary px-3 text-xs"
                >
                  {emailCopied ? (
                    <>
                      <IconCheck className="h-3.5 w-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <IconCopy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                GitHub & Repositori
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  <span>github.com/{PROFILE.githubUsername}</span>
                  <IconExternal className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={(event) => void handleSubmit(event)}
            noValidate
            className="surface-card space-y-5 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium" style={{ color: "var(--text)" }}>
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                  placeholder="Nama Anda"
                  className="field-input mt-1.5"
                />
                {fieldErrors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs font-medium" style={{ color: "var(--danger)" }}>
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium" style={{ color: "var(--text)" }}>
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  placeholder="nama@perusahaan.com"
                  className="field-input mt-1.5"
                />
                {fieldErrors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs font-medium" style={{ color: "var(--danger)" }}>
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-sm font-medium" style={{ color: "var(--text)" }}>
                Topik Diskusi
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    topic: e.target.value as ContactFormInput["topic"],
                  }))
                }
                className="field-input mt-1.5"
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium" style={{ color: "var(--text)" }}>
                Pesan
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                placeholder="Ceritakan kebutuhan sistem, aplikasi, atau ruang lingkup diskusi..."
                className="field-input mt-1.5 min-h-[120px] resize-y"
              />
              {fieldErrors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs font-medium" style={{ color: "var(--danger)" }}>
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {submitState.type !== "idle" && (
              <div
                role={submitState.type === "error" ? "alert" : "status"}
                className="rounded-[6px] border px-4 py-3 text-sm font-medium"
                style={{
                  backgroundColor:
                    submitState.type === "error" ? "var(--danger-soft)" : "var(--accent-soft)",
                  borderColor: submitState.type === "error" ? "var(--danger)" : "var(--accent)",
                  color: submitState.type === "error" ? "var(--danger)" : "var(--accent-text)",
                }}
              >
                {submitState.message}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Validasi berjalan di sisi klien dan server.
              </p>
              <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
                {submitting ? "Mengirim Pesan..." : "Kirim Pesan"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
