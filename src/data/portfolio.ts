export interface NavItem {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  scope: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string[];
  stack: string[];
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: "Teuku Riski Rinaldi",
  role: "IT Support Supervisor & Full-Stack / System Operations Engineer",
  domain: "teukuriskirinaldi.cv",
  email: "teukuriskirinaldi@gmail.com",
  githubUsername: "rizkyyr",
  githubUrl: "https://github.com/rizkyyr",
  repoUrl: "https://github.com/rizkyyr/portfolio",
  summary:
    "Memimpin operasional infrastruktur IT, administrasi server dan jaringan enterprise, manajemen database HRIS, serta pengembangan aplikasi web dan mobile internal dari perancangan hingga deployment produksi.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Studi Kasus", href: "#projects" },
  { label: "Keahlian", href: "#skills" },
  { label: "Kontak", href: "#contact" },
];

export const CORE_FOCUS = [
  {
    index: "01",
    title: "Operasional Infrastruktur & Jaringan",
    detail: "Administrasi Linux/Windows Server, MikroTik VLAN & VPN, Active Directory, dan Enterprise NAS.",
  },
  {
    index: "02",
    title: "Aplikasi Web & Mobile Internal",
    detail: "Pengembangan Next.js, React, TypeScript, Laravel, serta pengujian dan rilis Android & iOS.",
  },
  {
    index: "03",
    title: "Database, IoT & Otomasi AI",
    detail: "Optimasi PostgreSQL/MySQL, integrasi sensor Tuya IoT, OCR KTP, dan RAG Chatbot SOP IT.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "carefast-operation-app",
    index: "01",
    title: "Carefast Operation App (Web, Android & iOS)",
    scope: "Operasional Internal Multi-Platform",
    featured: true,
    summary:
      "Memimpin redesain UI/UX, penyusunan spesifikasi fitur, dan alur deployment aplikasi operasional internal perusahaan untuk tim lapangan dan manajemen.",
    challenge:
      "Proses absensi lapangan, verifikasi identitas karyawan baru, dan pelaporan operasional sebelumnya membutuhkan banyak langkah manual yang rawan selisih data.",
    solution: [
      "Merancang ulang alur UI/UX lintas platform (Web, Android, dan iOS) agar tim lapangan dapat menyelesaikan absensi dan laporan harian dengan langkah minimal.",
      "Mengintegrasikan absensi geofencing dan verifikasi wajah untuk validasi kehadiran di lokasi kerja.",
      "Membangun alur otomatisasi ekstraksi data KTP berbasis OCR menggunakan Google Cloud Vision API.",
      "Mengelola pengujian hingga distribusi rilis aplikasi mobile (Android & iOS via Xcode/TestFlight) dan dashboard manajemen real-time.",
    ],
    stack: [
      "Web Dashboard",
      "Android & iOS",
      "Xcode / TestFlight",
      "Geofencing",
      "Face Verification",
      "Google Cloud Vision OCR",
    ],
  },
  {
    id: "smart-restroom-iot",
    index: "02",
    title: "Smart Restroom Occupancy IoT System",
    scope: "Integrasi Sensor IoT & Mobile Alert",
    summary:
      "Mengintegrasikan sensor okupansi Tuya IoT ke dalam ekosistem aplikasi Android untuk mengirimkan peringatan fasilitas secara real-time kepada supervisor lapangan.",
    challenge:
      "Supervisor lapangan kesulitan memantau intensitas penggunaan fasilitas secara akurat untuk menjadwalkan pembersihan dan pengecekan tepat waktu.",
    solution: [
      "Menghubungkan webhook Tuya Smart Sensor ke layanan monitoring untuk membaca perubahan status okupansi secara langsung.",
      "Meneruskan notifikasi peringatan fasilitas langsung ke aplikasi Android supervisor saat ambang penggunaan tercapai.",
      "Menyediakan pencatatan histori event sensor agar evaluasi operasional fasilitas berbasis data lapangan.",
    ],
    stack: ["Tuya Smart Sensor", "Webhook", "Android Integration", "Real-Time Monitoring"],
  },
  {
    id: "it-support-sop-rag",
    index: "03",
    title: "IT Support SOP RAG Chatbot",
    scope: "Otomatisasi Knowledge Base IT",
    summary:
      "Membangun chatbot berbasis Retrieval-Augmented Generation (Langflow dan DataStax Astra DB) untuk mempercepat pencarian SOP dan penanganan tiket teknis IT.",
    challenge:
      "Dokumentasi SOP dan panduan troubleshooting IT tersebar di berbagai file sehingga teknisi membutuhkan waktu lama mencari langkah penanganan yang tepat.",
    solution: [
      "Menyusun pipeline indexing dokumen SOP ke vector database DataStax Astra DB.",
      "Merancang alur retrieval dan prompt grounding di Langflow agar jawaban selalu mengacu pada dokumen SOP internal.",
      "Menyediakan antarmuka pencarian interaktif yang membantu tim IT mempercepat resolusi tiket teknis.",
    ],
    stack: ["Langflow", "DataStax Astra DB", "RAG Pipeline", "IT SOP Automation"],
  },
  {
    id: "enterprise-network-infra",
    index: "04",
    title: "Enterprise Network & Infrastructure Architecture",
    scope: "Infrastruktur Jaringan, Server & Storage",
    summary:
      "Mengelola konektivitas lintas gedung, VPN, administrasi server Windows dan Linux, serta merancang arsitektur penyimpanan terpusat (NAS).",
    challenge:
      "Operasional lintas gedung membutuhkan segmentasi jaringan yang stabil, akses remote aman, serta penyimpanan data terpusat dengan kontrol hak akses yang jelas.",
    solution: [
      "Mengonfigurasi MikroTik RouterOS untuk segmentasi VLAN, aturan Firewall, Bandwidth Queue, dan tunnel L2TP/PPTP VPN.",
      "Mengelola Active Directory (Windows Server), Linux Ubuntu Server hardening (SSH Key, UFW, Fail2Ban), serta sistem CCTV/NVR Hikvision dan Uniview.",
      "Merancang struktur penyimpanan terpusat berbasis enterprise NAS untuk keamanan dan konsistensi akses data tim.",
    ],
    stack: [
      "MikroTik RouterOS",
      "VLAN & VPN",
      "Ubuntu Server",
      "Windows Server AD",
      "Enterprise NAS",
      "Hikvision / Uniview",
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "infrastructure",
    index: "L1",
    title: "Infrastructure, Server & Cloud",
    subtitle: "Administrasi server produksi, hardening, kontainerisasi, dan edge routing.",
    items: [
      "Linux Ubuntu Server Administration",
      "VPS Management & Hardening (SSH Key, UFW, Fail2Ban)",
      "Docker & Container Isolation",
      "Nginx / Caddy Reverse Proxy",
      "Cloudflare DNS & SSL",
      "AWS",
      "Enterprise NAS",
      "Active Directory (Windows Server)",
    ],
  },
  {
    id: "networking-iot",
    index: "L2",
    title: "Networking & IoT",
    subtitle: "Jaringan enterprise lintas gedung, keamanan perimeter, dan telemetri sensor.",
    items: [
      "MikroTik RouterOS (VLAN, Firewall, Bandwidth Queue)",
      "L2TP / PPTP VPN",
      "CCTV / NVR Systems (Hikvision & Uniview)",
      "Tuya Smart Sensor Webhook & Monitoring",
    ],
  },
  {
    id: "web-mobile",
    index: "L3",
    title: "Web & Mobile Development",
    subtitle: "Pengembangan aplikasi internal end-to-end hingga distribusi mobile.",
    items: [
      "Next.js & React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Laravel / PHP",
      "Prisma ORM",
      "Android & iOS Testing & Deployment (Xcode / TestFlight)",
    ],
  },
  {
    id: "database-ai",
    index: "L4",
    title: "Database & Automation",
    subtitle: "Optimasi kueri HRIS/operasional, pelaporan data, serta integrasi OCR dan RAG.",
    items: [
      "MySQL / MariaDB",
      "PostgreSQL (Supabase)",
      "Redis",
      "Query Optimization & Operational Reporting (DBeaver, Navicat)",
      "Google Cloud Vision API (OCR)",
      "Langflow RAG Chatbot & DataStax Astra DB",
    ],
  },
];
