import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama maksimal 100 karakter."),
  email: z
    .string()
    .trim()
    .email("Format alamat email tidak valid.")
    .max(150, "Alamat email terlalu panjang."),
  topic: z.enum(["Kolaborasi Proyek", "Infrastruktur & Server", "Diskusi Karier", "Lainnya"]),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter agar konteksnya jelas.")
    .max(2000, "Pesan maksimal 2000 karakter."),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
