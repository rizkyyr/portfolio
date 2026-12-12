import { NextRequest, NextResponse } from "next/server";
import { VPS_APPS, type VpsApp } from "@/data/portfolio";

export type ProbeStatus = "online" | "standby" | "unchecked";

export interface EcosystemAppItem extends VpsApp {
  liveStatus: ProbeStatus;
  latencyMs: number | null;
}

const DEFAULT_TIMEOUT_MS = 2500;
const MAX_LIMIT = 20;

async function probeSubdomain(url: string, timeoutMs: number): Promise<{
  liveStatus: ProbeStatus;
  latencyMs: number | null;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = Date.now();

  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "manual",
      signal: controller.signal,
      cache: "no-store",
    });

    const elapsed = Date.now() - startedAt;
    if (response.status >= 200 && response.status < 500) {
      return { liveStatus: "online", latencyMs: elapsed };
    }
    return { liveStatus: "standby", latencyMs: elapsed };
  } catch {
    return { liveStatus: "standby", latencyMs: null };
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "Semua";
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const shouldProbe = searchParams.get("probe") === "1";
  const rawLimit = Number(searchParams.get("limit") ?? MAX_LIMIT);
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(1, Math.floor(rawLimit)), MAX_LIMIT)
    : MAX_LIMIT;

  const filtered = VPS_APPS.filter((app) => {
    const matchesCategory = category === "Semua" || app.category === category;
    const matchesQuery =
      query.length === 0 ||
      app.name.toLowerCase().includes(query) ||
      app.subdomain.toLowerCase().includes(query) ||
      app.summary.toLowerCase().includes(query) ||
      app.stack.some((item) => item.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  }).slice(0, limit);

  const timeoutMs = Number(process.env.ECOSYSTEM_PROBE_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS;

  const items: EcosystemAppItem[] = shouldProbe
    ? await Promise.all(
        filtered.map(async (app) => {
          const probe = await probeSubdomain(app.url, timeoutMs);
          return { ...app, ...probe };
        })
      )
    : filtered.map((app) => ({
        ...app,
        liveStatus: "unchecked",
        latencyMs: null,
      }));

  return NextResponse.json(
    {
      host: "teukuriskirinaldi.cv",
      checkedAt: new Date().toISOString(),
      probed: shouldProbe,
      total: items.length,
      items,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": shouldProbe
          ? "no-store"
          : "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
