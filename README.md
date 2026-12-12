# Teuku Riski Rinaldi | Portfolio & VPS Ecosystem Hub

Portofolio web dan pintu masuk utama (root domain `teukuriskirinaldi.cv`) untuk ekosistem proyek yang di-host di VPS Ubuntu (`intoi`).

## Fitur Utama

- **VPS Ecosystem Sub-Menu (`#ecosystem`):** Direktori interaktif untuk subdomain proyek (`worktrack.teukuriskirinaldi.cv`, `dapurpetisah.teukuriskirinaldi.cv`, `intoi.teukuriskirinaldi.cv`) dengan filter kategori, pencarian, salin URL, dan pengecekan status subdomain (`/api/ecosystem`).
- **Studi Kasus Proyek Nyata (`#projects`):** Rincian arsitektur untuk Carefast Operation App, Smart Restroom Occupancy IoT System, IT Support SOP RAG Chatbot, dan Enterprise Network & Infrastructure Architecture.
- **Matriks Keahlian Teknis (`#skills`):** 4 lapisan kompetensi (Infrastructure & Cloud, Networking & IoT, Web & Mobile Development, Database & Automation) dengan filter interaktif.
- **Formulir Kontak Tervalidasi (`#contact`):** Validasi klien dan server menggunakan Zod (`/api/contact`) dengan dukungan forwarding webhook opsional.
- **Mode Gelap & Terang:** Default dark mode dengan toggle light mode penuh dan rasio kontras terverifikasi WCAG AA.
- **Siap Produksi di VPS:** Dilengkapi `Dockerfile` (Next.js standalone), `docker-compose.yml`, `deploy/Caddyfile`, dan `deploy/VPS-SETUP.md`.

## Menjalankan Secara Lokal

```bash
cp .env.example .env
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build Produksi

```bash
npm run typecheck
npm run build
npm run start
```

## Deploy ke VPS Ubuntu

Lihat panduan lengkap konfigurasi DNS Cloudflare, Docker Compose, dan Caddy Reverse Proxy di [deploy/VPS-SETUP.md](./deploy/VPS-SETUP.md).
