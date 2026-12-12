import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format data permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Periksa kembali kolom yang masih belum sesuai.",
        errors: fieldErrors,
      },
      { status: 422 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "teukuriskirinaldi.cv",
          submittedAt: new Date().toISOString(),
          ...parsed.data,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Pesan gagal diteruskan ke layanan notifikasi. Silakan kirim langsung via email.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Koneksi ke layanan notifikasi melampaui batas waktu. Silakan coba lagi atau gunakan email langsung.",
        },
        { status: 504 }
      );
    } finally {
      clearTimeout(timer);
    }
  }

  return NextResponse.json(
    {
      ok: true,
      deliveredVia: webhookUrl ? "webhook" : "validated",
      message: webhookUrl
        ? "Pesan berhasil dikirim. Terima kasih sudah menghubungi."
        : "Pesan tervalidasi. Anda juga dapat langsung mengirim via email jika membutuhkan balasan cepat.",
    },
    { status: 200 }
  );
}
