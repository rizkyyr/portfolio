"use client";

import React from "react";
import { IconCheck, IconClose } from "./Icons";

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-[10px] border px-4 py-3 text-sm font-medium"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--accent)",
        color: "var(--text)",
        boxShadow: "var(--shadow-modal)",
      }}
    >
      <span style={{ color: "var(--accent-text)" }}>
        <IconCheck className="h-4 w-4" />
      </span>
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-transparent hover:border-[var(--border-strong)]"
        style={{ color: "var(--text-muted)" }}
      >
        <IconClose className="h-4 w-4" />
      </button>
    </div>
  );
}
