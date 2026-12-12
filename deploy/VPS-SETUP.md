# Panduan Setup & Deploy di VPS Ubuntu (`intoi` / `43.173.6.165`)

Dokumen ini menjelaskan cara menjalankan portofolio di root domain `teukuriskirinaldi.cv` sekaligus menyiapkan routing subdomain untuk aplikasi-aplikasi lain di container/port terpisah.

## 1. Konfigurasi DNS di Cloudflare (`teukuriskirinaldi.cv`)

Tambahkan record berikut di menu **DNS > Records** pada Cloudflare:

| Type | Name | Content | Proxy Status |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `43.173.6.165` | Proxied |
| `A` | `www` | `43.173.6.165` | Proxied |
| `A` | `worktrack` | `43.173.6.165` | Proxied |
| `A` | `dapurpetisah` | `43.173.6.165` | Proxied |
| `A` | `intoi` | `43.173.6.165` | Proxied |

Pada menu **SSL/TLS > Overview**, pilih mode **Full (strict)** jika Caddy menerbitkan sertifikat otomatis via port 80/443, atau **Full**.

## 2. Hardening Dasar & Instalasi Docker + Caddy di VPS

Login ke VPS via SSH:

```bash
ssh ubuntu@43.173.6.165
```

Aktifkan firewall UFW:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

Install Docker & Docker Compose plugin (jika belum terpasang), lalu install Caddy:

```bash
sudo apt update
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install -y caddy
```

## 3. Deploy Portofolio (Root Domain Port `3000`)

```bash
mkdir -p ~/apps && cd ~/apps
git clone https://github.com/rizkyyr/portfolio.git
cd portfolio
cp .env.example .env
docker compose up -d --build
```

## 4. Aktifkan Reverse Proxy Subdomain dengan Caddy

Salin konfigurasi `deploy/Caddyfile` ke `/etc/caddy/Caddyfile`:

```bash
sudo cp ~/apps/portfolio/deploy/Caddyfile /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

## 5. Menambah Project Baru di Masa Depan

1. Jalankan container project baru di localhost pada port berikutnya (misalnya `127.0.0.1:3004`).
2. Tambahkan record `A` baru di Cloudflare yang mengarah ke `43.173.6.165`.
3. Tambahkan blok reverse proxy baru di `/etc/caddy/Caddyfile` lalu `sudo systemctl reload caddy`.
4. Tambahkan entry aplikasi tersebut di `src/data/portfolio.ts` pada array `VPS_APPS` dan rebuild container `portfolio`.
