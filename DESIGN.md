# DESIGN.md: Teuku Riski Rinaldi Portfolio & VPS Ecosystem

## Design Read

Reading this as: Personal engineering and operations portfolio plus VPS ecosystem launcher for technical recruiters, engineering leads, and clients, in an editorial-operations dark/light technical style, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.

## Dial Declaration

- **ENERGY 2 (Balanced):** Crisp hierarchy, confident display headline, clear focal point per viewport, zero decorative noise.
- **RHYTHM 3 (Varied):** Every section uses a distinct composition matching its content: asymmetric two-column hero with live subdomain directory, interactive filterable VPS launcher with featured + secondary layout, flagship full-width case study paired with staggered expandable project rows, horizontal four-layer technical matrix, and a split contact workspace.
- **MOTION 2 (Purposeful):** Smooth theme transition, staggered reveal on scroll for section entries, crisp interactive hover/active feedback, and modal/drawer transitions. All non-essential motion is disabled under `prefers-reduced-motion: reduce`.

## Visual Identity & Anti-Clone Direction

- **Character:** Systems Operations Runbook meets Modern Full-Stack Engineering.
- **Identity Motif:** Architectural section index numbers (`01`, `02`, `03`, `04`), crisp 1px structural rules, and authentic operational metadata (real hostnames, container ports, stack layers).
- **Anti-Clone Stance (R-30):** Takes only the clean engineering rigor of modern developer tools without cloning Linear, Vercel, or terminal-costume tropes (no fake terminal windows, no blue-purple gradients, no decorative pulsing dots, no eyebrow pills above H1).

## Color System (Verified WCAG AA)

Core palette: Neutral Carbon Slate + 1 Deliberate Accent (Operational Emerald).

### Dark Mode (Default)
*Reason (R-21):* Primary audience is technical engineers and infrastructure leads; dark mode reduces glare for long technical reading while reflecting server-operations heritage. A working light mode toggle is shipped alongside it.

- `--bg`: `#0B0F14` (page canvas)
- `--surface`: `#121821` (primary card / panel surface)
- `--surface-2`: `#18212E` (nested surface, active tab background)
- `--border`: `#263244` (structural divider hairline)
- `--border-strong`: `#526680` (interactive input/button borders: 3.27:1 on `#0B0F14`, 3.03:1 on `#121821`)
- `--text`: `#F1F5F9` (primary text: 17.54:1 on `#0B0F14`)
- `--text-muted`: `#A9B7C8` (secondary text: 9.42:1 on `#0B0F14`, 8.74:1 on `#121821`)
- `--accent`: `#10B981` (primary CTA fill, focus rings, key active markers)
- `--accent-text`: `#34D399` (accent links and operational metadata: 10.00:1 on `#0B0F14`, 9.27:1 on `#121821`)
- `--accent-ink`: `#041B12` (text on `--accent` button: 7.07:1)
- `--danger`: `#F87171` (error text/icon paired with explicit message)

### Light Mode (Toggle)
*Reason (R-34):* Full parity for daylight reading and printing/sharing with non-technical stakeholders.

- `--bg`: `#F8FAFC` (page canvas)
- `--surface`: `#FFFFFF` (primary card / panel surface)
- `--surface-2`: `#EFF3F8` (nested surface, active tab background)
- `--border`: `#D6DFEA` (structural divider hairline)
- `--border-strong`: `#64748B` (interactive input/button borders: 4.55:1 on `#F8FAFC`, 4.76:1 on `#FFFFFF`)
- `--text`: `#0F172A` (primary text: 17.06:1 on `#F8FAFC`)
- `--text-muted`: `#475569` (secondary text: 7.24:1 on `#F8FAFC`, 7.58:1 on `#FFFFFF`)
- `--accent`: `#047857` (primary CTA fill and accent text: 5.24:1 on `#F8FAFC`, 5.48:1 on `#FFFFFF`)
- `--accent-text`: `#047857`
- `--accent-ink`: `#FFFFFF` (text on `--accent` button: 5.48:1)
- `--danger`: `#B91C1C` (error text/icon paired with explicit message)

## Typography (R-06)

- **Display & Headings:** `Plus Jakarta Sans` (weights 600, 700). Chosen for geometric clarity and clean Indonesian/English legibility without falling into default Inter/Space Grotesk habits.
- **Body Copy:** `IBM Plex Sans` (weights 400, 500, 600). Chosen for industrial engineering heritage and high readability across dense technical descriptions.
- **Operational Metadata Only:** `IBM Plex Mono` (weights 400, 500). Used strictly for real hostnames (`worktrack.teukuriskirinaldi.cv`), section indices (`01`..`04`), and stack/port labels, never for large display headings.
- **Fluid Scale:** Uses `clamp()` so headlines and spacing reflow naturally from narrow mobile viewports (`360px`) through tablet (`768px`) to desktop (`1280px`).

## Radii, Elevation & Effects (R-10, R-11, R-12, R-13)

- **Radii:** Deliberate two-step system: `6px` for buttons, inputs, and tags; `12px` for primary cards and dialogs. No uniform pill-everything styling.
- **Glassmorphism (Dose Cap: 1):** Applied only to the sticky top navigation bar (`backdrop-filter: blur(12px)`) so scrolled content remains softly visible underneath without competing with links.
- **Elevation / Shadow:** Cards sit flat on the grid with crisp borders; shadow is reserved strictly for modals/drawers and toast notifications to indicate top-layer elevation.
- **Glow:** None used as decoration. Focus rings use high-contrast solid 2px outlines (`outline-offset: 2px`) for keyboard visibility.

## Page Architecture & Section Rhythm

1. **Header (`<header>`):** Wordmark (`teukuriskirinaldi.cv`), 4 real section links (`Ekosistem VPS`, `Studi Kasus`, `Keahlian`, `Kontak`), Theme Toggle (`Dark`/`Light`), and labeled Mobile Menu button (`Menu`) on narrow screens.
2. **Hero (`#top`):** Asymmetric 2-column split. Left column: Name, role (`IT Support Supervisor & Full-Stack / System Operations Engineer`), concise factual summary, and 2 specific CTAs (`Buka Ekosistem VPS`, `Lihat Studi Kasus`). Right column: Compact **VPS Quick-Launcher** panel listing `teukuriskirinaldi.cv` plus direct links to the 3 hosted subdomains (`worktrack`, `dapurpetisah`, `intoi`) so visitors immediately see the multi-project VPS hub.
3. **01 / Ekosistem VPS (`#ecosystem`):** Dedicated sub-menu launcher for projects hosted on VPS `intoi` (`43.173.6.165`). Includes live status check button (`/api/ecosystem`), category filter tabs (`Semua`, `Produktivitas`, `E-Commerce`, `HR & API`), search input, featured card for `WorkTrack Pro` + secondary cards for `Dapur Petisah` and `Intoi HR & Attendance API`, copy-subdomain button with toast confirmation, plus real **Loading**, **Empty**, and **Error** states (with Retry / Reset CTA).
4. **02 / Studi Kasus Proyek Nyata (`#projects`):** Flagship full-width editorial breakdown for **Carefast Operation App (Web, Android & iOS)**, followed by 3 staggered engineering case cards (**Smart Restroom Occupancy IoT System**, **IT Support SOP RAG Chatbot**, **Enterprise Network & Infrastructure Architecture**). Clicking any project opens a keyboard-accessible detail modal (closable with `Escape`) detailing tantangan, arsitektur solusi, dan teknologi yang digunakan.
5. **03 / Keahlian & Arsitektur Teknis (`#skills`):** Four-layer horizontal operations matrix (not identical icon cards) covering: Infrastructure & Cloud, Networking & IoT, Web & Mobile Development, and Database & AI Automation. Includes interactive layer filter buttons.
6. **04 / Kontak & Kolaborasi (`#contact`):** Two-column layout: direct channels (Email with one-click copy + `mailto:`, GitHub `github.com/rizkyyr`, domain `teukuriskirinaldi.cv`) paired with a functional contact form backed by `/api/contact` with client + server validation, disabled submit button while sending, and explicit Loading / Success / Error states.
7. **Footer (`<footer>`):** Compact two-group layout (Owner identity & VPS root info + direct anchors & subdomain links).

## One-Line Purpose Record (R-31)

- **Color:** Deep carbon slate (`#0B0F14`) + crisp off-white (`#F8FAFC`) with single emerald accent (`#10B981` / `#047857`) signals live operational readiness without decorative neon.
- **Layout:** Asymmetric hero + varied section structures reflect real hierarchy between live VPS apps, flagship case study, and technical stack layers.
- **Typography:** Plus Jakarta Sans + IBM Plex Sans + IBM Plex Mono separates human narrative from real infrastructure hostnames.
- **Spacing:** 4px/8px scale with tighter mobile register keeps reading density balanced on both phones and wide monitors.
- **Icons:** Minimal custom inline SVGs (server, external link, copy, theme sun/moon, close, search) only where they clarify an interactive action or subdomain launch.
