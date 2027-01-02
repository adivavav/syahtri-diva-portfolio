export type Lang = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface CompetencyTile {
  id: string;
  title: LocalizedText;
  detail: string;
  variant: "terracotta" | "white" | "charcoal" | "violet" | "slate";
  icon: "web" | "design" | "database" | "data" | "language";
}

export interface EducationItem {
  id: string;
  period: LocalizedText;
  institution: string;
  program: LocalizedText;
  location: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  summary: LocalizedText;
}

export type SoftwareLogoId =
  | "nextjs"
  | "react"
  | "typescript"
  | "laravel"
  | "php"
  | "mysql"
  | "postgresql"
  | "python"
  | "rust"
  | "threejs"
  | "nodejs"
  | "figma"
  | "vscode"
  | "androidstudio"
  | "kotlin";

export interface SoftwareItem {
  id: SoftwareLogoId;
  name: string;
  category: LocalizedText;
}

export type DemoDeviceLayout = "monitor-and-phone" | "monitor" | "phone";
export type ProjectGroupId =
  | "brand-profile"
  | "office-saas"
  | "pos-business"
  | "service-platform"
  | "data-analysis"
  | "android-app";

export interface ProjectItem {
  id: string;
  title: string;
  category: "web" | "android";
  group: ProjectGroupId;
  projectType: LocalizedText;
  typeKeywords: string[];
  demoDevices: DemoDeviceLayout;
  url: string;
  liveUrl?: string;
  demoVideo?: string;
  demoMobileVideo?: string;
  demoPoster?: string;
  demoMobilePoster?: string;
  demoTagline: LocalizedText;
  demoCallouts: [LocalizedText, LocalizedText];
  featuredBadge?: LocalizedText;
  featuredMetric?: LocalizedText;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
  };
  description: LocalizedText;
  details: LocalizedText;
  technologies: string[];
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
  };
}

export interface ContactChannel {
  id: "email" | "linkedin" | "github";
  label: string;
  handle: string;
  displayUrl: string;
  url: string;
  summary: LocalizedText;
}

export interface PortfolioData {
  profile: {
    name: string;
    location: string;
    role: LocalizedText;
    major: LocalizedText;
    gpa: {
      value: string;
      max: string;
      percent: number;
    };
    portrait: {
      src: string;
      width: number;
      height: number;
      alt: LocalizedText;
    };
    bio: LocalizedText;
    bioExtra: LocalizedText;
  };
  competencies: CompetencyTile[];
  education: EducationItem[];
  experiences?: ExperienceItem[];
  software: SoftwareItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  contacts: ContactChannel[];
}

export const portfolioData = {
  profile: {
    name: "Syahtri Diva",
    location: "Yogyakarta, Indonesia",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    major: {
      id: "S1 Sistem Informasi",
      en: "B.Sc. Information Systems",
    },
    gpa: {
      value: "3.91",
      max: "4.00",
      percent: 97.75,
    },
    portrait: {
      src: "/images/diva-portrait.webp",
      width: 1086,
      height: 1448,
      alt: {
        id: "Foto potret Syahtri Diva",
        en: "Portrait photo of Syahtri Diva",
      },
    },
    bio: {
      id: "Mahasiswa S1 Sistem Informasi Universitas Amikom Yogyakarta (IPK 3,91) dan Asisten Praktikum 3 mata kuliah inti. Berfokus pada pengembangan web full-stack menggunakan Next.js, TypeScript, Laravel, dan PostgreSQL/MySQL dengan 5+ aplikasi ter-deploy langsung.",
      en: "Information Systems undergraduate at Universitas Amikom Yogyakarta (GPA 3.91) and Practicum Assistant for 3 core CS courses. Focused on full-stack web engineering with Next.js, TypeScript, Laravel, and PostgreSQL/MySQL with 5+ live deployed applications.",
    },
    bioExtra: {
      id: "Terbiasa merancang alur frontend responsif hingga arsitektur backend, skema basis data relasional, integrasi pembayaran Midtrans, pengujian otomatis, serta analisis data menggunakan Python dan Looker Studio.",
      en: "Experienced across responsive frontend engineering, relational backend architecture, Midtrans payment integration, automated testing, and data analysis using Python and Looker Studio.",
    },
  },

  competencies: [
    {
      id: "fullstack",
      title: { id: "Full-Stack Web", en: "Full-Stack Web" },
      detail: "Next.js · Laravel",
      variant: "terracotta",
      icon: "web",
    },
    {
      id: "uiux",
      title: { id: "Desain UI/UX", en: "UI/UX Design" },
      detail: "Figma",
      variant: "white",
      icon: "design",
    },
    {
      id: "database",
      title: { id: "Database", en: "Database" },
      detail: "PostgreSQL · MySQL",
      variant: "charcoal",
      icon: "database",
    },
    {
      id: "data",
      title: { id: "Olah Data", en: "Data Analysis" },
      detail: "Python · Looker",
      variant: "violet",
      icon: "data",
    },
    {
      id: "english",
      title: { id: "Bahasa Inggris", en: "English" },
      detail: "Global English",
      variant: "slate",
      icon: "language",
    },
  ] satisfies CompetencyTile[],

  education: [
    {
      id: "amikom",
      period: { id: "2024 - Sekarang", en: "2024 - Present" },
      institution: "Universitas Amikom Yogyakarta",
      program: {
        id: "S1 Sistem Informasi · IPK 3,91/4,00",
        en: "Bachelor's in Information Systems · GPA 3.91/4.00",
      },
      location: "Yogyakarta",
    },
    {
      id: "smkn7",
      period: { id: "2021 - 2024", en: "2021 - 2024" },
      institution: "SMK Negeri 7 Yogyakarta",
      program: {
        id: "Administrasi Perkantoran",
        en: "Office Administration",
      },
      location: "Yogyakarta",
    },
  ] satisfies EducationItem[],

  experiences: [
    {
      id: "asisten-praktikum-amikom",
      period: { id: "Sep 2026 - Sekarang", en: "Sep 2026 - Present" },
      role: {
        id: "Asisten Praktikum",
        en: "Practicum Assistant",
      },
      organization: "Universitas Amikom Yogyakarta",
      summary: {
        id: "Mendampingi praktikum serta membantu koreksi tugas dan penilaian pada mata kuliah Struktur Data, Sistem Manajemen Basis Data Lanjut, dan Sistem Operasi.",
        en: "Assisting lab practicum sessions, assignment reviews, and grading for Data Structures, Advanced Database Management Systems, and Operating Systems.",
      },
    },
    {
      id: "pkl-disdikpora-diy",
      period: { id: "Jan - Agu 2023", en: "Jan - Aug 2023" },
      role: {
        id: "Praktik Kerja Lapangan (PKL)",
        en: "Office Administration Intern (PKL)",
      },
      organization: "Dinas Pendidikan, Pemuda, dan Olahraga Provinsi DIY",
      summary: {
        id: "Mendukung operasional administrasi perkantoran, pengelolaan dokumen dan arsip surat, serta pencatatan data instansi selama 5 bulan (2 periode).",
        en: "Assisted daily office administration, document and correspondence archiving, and structured administrative data recording across 5 months (2 terms).",
      },
    },
  ] satisfies ExperienceItem[],

  software: [
    { id: "nextjs", name: "Next.js", category: { id: "Frontend", en: "Frontend" } },
    { id: "react", name: "React", category: { id: "UI Library", en: "UI Library" } },
    { id: "typescript", name: "TypeScript", category: { id: "Bahasa", en: "Language" } },
    { id: "laravel", name: "Laravel", category: { id: "Backend", en: "Backend" } },
    { id: "php", name: "PHP", category: { id: "Backend", en: "Backend" } },
    { id: "mysql", name: "MySQL", category: { id: "Database", en: "Database" } },
    { id: "postgresql", name: "PostgreSQL", category: { id: "Database", en: "Database" } },
    { id: "python", name: "Python", category: { id: "Olah Data", en: "Data" } },
    { id: "threejs", name: "Three.js", category: { id: "Web 3D", en: "Web 3D" } },
    { id: "nodejs", name: "Node.js", category: { id: "Runtime", en: "Runtime" } },
    { id: "figma", name: "Figma", category: { id: "UI/UX", en: "UI/UX" } },
    { id: "vscode", name: "VS Code", category: { id: "Editor", en: "Editor" } },
    { id: "androidstudio", name: "Android Studio", category: { id: "Mobile IDE", en: "Mobile IDE" } },
    { id: "kotlin", name: "Kotlin", category: { id: "Android", en: "Android" } },
  ] satisfies SoftwareItem[],

  projects: [
    {
      id: "kelana",
      title: "Kelana",
      category: "web",
      group: "service-platform",
      projectType: {
        id: "Platform Open Trip & Booking",
        en: "Open Trip & Booking Platform",
      },
      typeKeywords: [
        "portal",
        "layanan",
        "service",
        "platform",
        "open trip",
        "wisata",
        "travel",
        "booking",
        "transaksi",
        "midtrans",
        "e-tiket",
      ],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/Kelana",
      liveUrl: "https://kelana-zeta.vercel.app",
      demoVideo: "/videos/projects/kelana-desktop.mp4?v=2",
      demoMobileVideo: "/videos/projects/kelana-mobile.mp4",
      demoPoster: "/videos/posters/kelana-desktop.webp?v=2",
      demoMobilePoster: "/videos/posters/kelana-mobile.webp",
      featuredBadge: {
        id: "Full-Stack Produksi",
        en: "Production Full-Stack",
      },
      featuredMetric: {
        id: "Kunci kursi atomik · Midtrans DP 30% · Vitest",
        en: "Atomic seat lock · Midtrans 30% DP · Vitest",
      },
      demoTagline: {
        id: "Open trip lintas pulau, kunci kursi atomik, DP 30% & Midtrans Snap",
        en: "Multi-island open trips, atomic seat locks, 30% DP & Midtrans Snap",
      },
      demoCallouts: [
        {
          id: "6 destinasi Indonesia, hold kuota 30 menit, DP 30% & e-tiket barcode",
          en: "6 Indonesian destinations, 30-min seat hold, 30% DP & barcode e-ticket",
        },
        {
          id: "Dashboard admin lengkap: manifest CSV, promo, audit log & webhook SHA-512",
          en: "Full admin suite: CSV manifest export, promos, audit log & SHA-512 webhooks",
        },
      ],
      image: {
        src: "/images/projects/kelana.jpg",
        width: 1280,
        height: 720,
        alt: {
          id: "Poster platform open trip lintas pulau Indonesia Kelana",
          en: "Showcase poster of Kelana multi-island Indonesian open trip platform",
        },
      },
      description: {
        id: "Platform pemesanan open trip lintas pulau Indonesia dengan penguncian kursi atomik anti-oversell, opsi bayar penuh atau DP 30%, e-tiket barcode, dan dashboard admin lengkap.",
        en: "An Indonesian multi-island open trip booking platform with atomic anti-oversell seat locks, full or 30% DP payments via Midtrans Snap, barcode e-tickets, and a full admin dashboard.",
      },
      details: {
        id: "Mencakup 6 destinasi Indonesia (Labuan Bajo, Raja Ampat, Gunung Bromo, Danau Toba, Nusa Penida, Yogyakarta), hold kuota 30 menit dengan countdown, kode promo, ekspor CSV manifest, audit log, verifikasi webhook SHA-512, cron cleanup, dan pengujian otomatis Vitest.",
        en: "Covers 6 Indonesian destinations (Labuan Bajo, Raja Ampat, Mount Bromo, Lake Toba, Nusa Penida, Yogyakarta), 30-minute countdown holds, promo codes, CSV manifest export, audit logs, SHA-512 webhook verification, cron cleanup, and automated Vitest tests.",
      },
      technologies: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Midtrans",
        "Vercel Blob",
      ],
    },
    {
      id: "cafe-kuva",
      title: "Cafe Kuva",
      category: "web",
      group: "pos-business",
      projectType: {
        id: "POS & Sistem Kafe",
        en: "POS & Cafe System",
      },
      typeKeywords: ["pos", "kasir", "kafe", "cafe", "qr", "bisnis", "dapur", "f&b", "operasional"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/cafe-kuva",
      liveUrl: "https://cafe-kuva.vercel.app",
      demoVideo: "/videos/projects/cafe-kuva-desktop.mp4",
      demoMobileVideo: "/videos/projects/cafe-kuva-mobile.mp4",
      demoPoster: "/videos/posters/cafe-kuva-desktop.webp",
      demoMobilePoster: "/videos/posters/cafe-kuva-mobile.webp",
      featuredBadge: {
        id: "POS & Operasional",
        en: "POS & Operations",
      },
      featuredMetric: {
        id: "QR Meja · Kasir POS · Layar Dapur · Owner",
        en: "Table QR · Cashier POS · Kitchen · Owner",
      },
      demoTagline: {
        id: "Menu QR meja, kasir POS, layar dapur & laporan pemilik",
        en: "Table QR menu, cashier POS, kitchen display & owner reports",
      },
      demoCallouts: [
        {
          id: "Pelanggan pesan langsung lewat QR di meja",
          en: "Customers browse & order directly via table QR",
        },
        {
          id: "Terhubung ke kasir, dapur, dan laporan pemilik",
          en: "Synced across cashier, kitchen, and owner analytics",
        },
      ],
      image: {
        src: "/images/projects/cafe-kuva.jpg",
        width: 1920,
        height: 1080,
        alt: {
          id: "Tampilan aplikasi Cafe Kuva dengan menu QR, kasir POS, dan dashboard pemilik",
          en: "Showcase of Cafe Kuva featuring QR menu, cashier POS, and owner dashboard",
        },
      },
      description: {
        id: "Aplikasi web kafe yang menghubungkan menu QR pelanggan, kasir POS, layar dapur, dan laporan pemilik dalam satu sistem.",
        en: "A cafe web platform connecting customer QR ordering, cashier POS, kitchen display, and owner financial reports.",
      },
      details: {
        id: "Pelanggan memindai QR di meja untuk memilih 15 menu dalam lima kategori, menyesuaikan pesanan, dan memantau status dalam bahasa Indonesia atau Inggris. Staf menerima pesanan di kasir dan dapur hingga masuk ke laporan pemilik.",
        en: "Customers scan a table QR code to browse 15 items across five categories, customize toppings, and track order status in Indonesian or English, synced live with cashier, kitchen, and owner dashboards.",
      },
      technologies: ["Next.js", "Laravel", "PHP", "MySQL", "JavaScript"],
    },
    {
      id: "kavia-graduation",
      title: "Kavia Graduation",
      category: "web",
      group: "brand-profile",
      projectType: {
        id: "Brand Profile & Reservasi",
        en: "Brand Profile & Booking",
      },
      typeKeywords: ["brand profile", "company profile", "profil", "reservasi", "booking", "fotografi", "landing page"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/KaviaGraduation",
      liveUrl: "https://kaviagraduation.pages.dev",
      demoVideo: "/videos/projects/kavia-graduation-desktop.mp4",
      demoMobileVideo: "/videos/projects/kavia-graduation-mobile.mp4",
      demoPoster: "/videos/posters/kavia-graduation-desktop.webp",
      demoMobilePoster: "/videos/posters/kavia-graduation-mobile.webp",
      featuredBadge: {
        id: "Proyek Klien Nyata",
        en: "Real Client Project",
      },
      featuredMetric: {
        id: "Anti double-booking · Admin & Keuangan",
        en: "Conflict-free booking · Ops & Finance",
      },
      demoTagline: {
        id: "Portofolio fotografi, reservasi anti double-booking & admin",
        en: "Photography showcase, conflict-free booking & admin finance",
      },
      demoCallouts: [
        {
          id: "Pricelist resmi & reservasi anti bentrok jadwal",
          en: "Official pricelist & anti double-booking reservation flow",
        },
        {
          id: "Dashboard admin operasional dan laporan keuangan",
          en: "Operational admin dashboard and financial reports",
        },
      ],
      image: {
        src: "/images/projects/kavia-graduation.png",
        width: 1920,
        height: 1080,
        alt: {
          id: "Tampilan platform Kavia Graduation untuk reservasi dan dashboard admin",
          en: "Showcase of the Kavia Graduation photography booking and admin platform",
        },
      },
      description: {
        id: "Website profil, portofolio, pricelist resmi, sistem reservasi anti double-booking, dan dashboard admin keuangan untuk Kavia Graduation.",
        en: "Portfolio website, official pricelist, conflict-free booking system, and operations/finance admin dashboard for Kavia Graduation.",
      },
      details: {
        id: "Dibangun untuk layanan fotografi wisuda area Yogyakarta, Solo, dan Semarang dengan pemisahan halaman publik, validasi jadwal reservasi, serta panel operasional dan keuangan.",
        en: "Built for graduation photography services across Yogyakarta, Solo, and Semarang with a public showcase, schedule-conflict prevention, and operational finance management.",
      },
      technologies: ["TypeScript", "Laravel", "PHP", "Blade", "Cloudflare"],
    },
    {
      id: "karya",
      title: "KARYA",
      category: "web",
      group: "office-saas",
      projectType: {
        id: "Web App Produktivitas & SaaS",
        en: "Productivity & SaaS Web App",
      },
      typeKeywords: ["web app", "office", "kantor", "saas", "produktivitas", "workspace", "freelancer"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/karya",
      liveUrl: "https://karya-workspace.vercel.app",
      demoVideo: "/videos/projects/karya-desktop.mp4",
      demoMobileVideo: "/videos/projects/karya-mobile.mp4",
      demoPoster: "/videos/posters/karya-desktop.webp",
      demoMobilePoster: "/videos/posters/karya-mobile.webp",
      demoTagline: {
        id: "SaaS Freelancer Toolbox untuk pekerja digital & kreatif",
        en: "All-in-one SaaS toolbox for digital & creative freelancers",
      },
      demoCallouts: [
        {
          id: "Ruang kerja terpadu untuk proyek dan alur freelancer",
          en: "Unified workspace for freelance projects and workflows",
        },
        {
          id: "Didukung Next.js 16, TypeScript & Cloudflare D1 SQL",
          en: "Powered by Next.js 16, TypeScript & Cloudflare D1 SQL",
        },
      ],
      image: {
        src: "/images/projects/karya.jpg",
        width: 1344,
        height: 756,
        alt: {
          id: "Tampilan antarmuka aplikasi SaaS KARYA Freelancer Toolbox",
          en: "Showcase of the KARYA all-in-one SaaS Freelancer Toolbox",
        },
      },
      description: {
        id: "All-in-One SaaS Freelancer Toolbox untuk membantu pekerja digital dan kreatif mengelola pekerjaan dalam satu ruang kerja.",
        en: "An all-in-one SaaS Freelancer Toolbox helping digital and creative freelancers organize work in a single workspace.",
      },
      details: {
        id: "Dibangun dengan Next.js 16, React 19, TypeScript, animasi GSAP + Lenis, dan basis data Cloudflare D1 SQL.",
        en: "Built with Next.js 16, React 19, TypeScript, GSAP + Lenis motion, and Cloudflare D1 SQL storage.",
      },
      technologies: ["Next.js", "React", "TypeScript", "Cloudflare D1", "GSAP"],
    },
    {
      id: "mekdi-3d",
      title: "Mekdi 3D",
      category: "web",
      group: "brand-profile",
      projectType: {
        id: "Brand Showcase 3D",
        en: "3D Brand Showcase",
      },
      typeKeywords: ["brand profile", "brand showcase", "showcase", "3d", "promosi", "landing page", "f&b"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/mcd-paket-hebat-3d",
      demoVideo: "/videos/projects/mekdi-3d-desktop.mp4",
      demoMobileVideo: "/videos/projects/mekdi-3d-mobile.mp4",
      demoPoster: "/videos/posters/mekdi-3d-desktop.webp",
      demoMobilePoster: "/videos/posters/mekdi-3d-mobile.webp",
      demoTagline: {
        id: "Showcase kuliner 3D interaktif dengan Three.js & GSAP",
        en: "Interactive 3D food showcase with Three.js & GSAP",
      },
      demoCallouts: [
        {
          id: "Navigasi rel struk dapur & keranjang cepat dengan Undo",
          en: "Kitchen ticket rail navigation & floating quick cart with Undo",
        },
        {
          id: "Animasi scroll GSAP + Three.js & state Zustand",
          en: "GSAP ScrollTrigger + Three.js visuals with Zustand state",
        },
      ],
      image: {
        src: "/images/projects/mekdi-3d.png",
        width: 1440,
        height: 810,
        alt: {
          id: "Poster showcase interaktif Mekdi 3D Paket HeBat",
          en: "Showcase banner for the Mekdi 3D Paket HeBat interactive web app",
        },
      },
      description: {
        id: "Aplikasi web showcase kuliner 3D interaktif dengan navigasi bergaya rel struk dapur dan keranjang cepat mengapung.",
        en: "An interactive 3D food showcase web app featuring a kitchen ticket rail navbar and a floating quick cart with undo.",
      },
      details: {
        id: "Proyek portofolio interaktif mandiri yang menggabungkan Next.js 16, React 19, Tailwind CSS, GSAP ScrollTrigger, Lenis, Zustand, dan Three.js.",
        en: "A self-contained interactive portfolio showcase combining Next.js 16, React 19, Tailwind CSS, GSAP ScrollTrigger, Lenis, Zustand, and Three.js.",
      },
      technologies: ["Next.js", "React", "TypeScript", "Three.js", "GSAP"],
    },
    {
      id: "roselle-lip-lab",
      title: "Roselle Lip Lab",
      category: "web",
      group: "brand-profile",
      projectType: {
        id: "Brand Profile & E-Commerce 3D",
        en: "Brand Profile & 3D Store",
      },
      typeKeywords: ["brand profile", "e-commerce", "toko online", "kosmetik", "3d", "store", "landing page"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/RoselleLipLab",
      liveUrl: "https://adivavav.github.io/RoselleLipLab/",
      demoVideo: "/videos/projects/roselle-lip-lab-desktop.mp4",
      demoMobileVideo: "/videos/projects/roselle-lip-lab-mobile.mp4",
      demoPoster: "/videos/posters/roselle-lip-lab-desktop.webp",
      demoMobilePoster: "/videos/posters/roselle-lip-lab-mobile.webp",
      demoTagline: {
        id: "E-commerce kosmetik 3D PBR, Virtual Try-On & order WA",
        en: "3D PBR cosmetics store, Virtual Try-On & WhatsApp checkout",
      },
      demoCallouts: [
        {
          id: "Inspeksi model lipstik 3D PBR prosedural di browser",
          en: "Procedural PBR 3D lipstick inspection directly in browser",
        },
        {
          id: "Virtual Try-On makro dan alur pesan ke WhatsApp",
          en: "Macro Virtual Try-On and direct WhatsApp order flow",
        },
      ],
      image: {
        src: "/images/projects/roselle-lip-lab.png",
        width: 1024,
        height: 576,
        alt: {
          id: "Tampilan e-commerce kosmetik 3D Roselle Lip Lab Indonesia",
          en: "Showcase of the Roselle Lip Lab Indonesia 3D cosmetics store",
        },
      },
      description: {
        id: "Website e-commerce kosmetik 3D interaktif dengan inspeksi produk PBR, Virtual Try-On makro, dan alur order WhatsApp.",
        en: "An interactive 3D cosmetics storefront featuring PBR product inspection, macro Virtual Try-On, and WhatsApp order checkout.",
      },
      details: {
        id: "Dibangun ringan menggunakan Vite, Three.js dengan RoomEnvironment, GSAP, dan Lenis tanpa framework berat.",
        en: "Built lightweight with Vite, Three.js with RoomEnvironment reflections, GSAP, and Lenis smooth scrolling.",
      },
      technologies: ["Vite", "Three.js", "GSAP", "Lenis", "JavaScript"],
    },
    {
      id: "tilik",
      title: "Tilik",
      category: "web",
      group: "office-saas",
      projectType: {
        id: "Web App Kantor & Helpdesk",
        en: "Office & Helpdesk Web App",
      },
      typeKeywords: ["web app", "office", "kantor", "helpdesk", "internal", "tiket", "sla"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/tilik",
      demoVideo: "/videos/projects/tilik-desktop.mp4",
      demoMobileVideo: "/videos/projects/tilik-mobile.mp4",
      demoPoster: "/videos/posters/tilik-desktop.webp",
      demoMobilePoster: "/videos/posters/tilik-mobile.webp",
      demoTagline: {
        id: "Antrean tiket & pantau SLA dalam satu portal",
        en: "Ticket queue & SLA tracking in one portal",
      },
      demoCallouts: [
        {
          id: "Penugasan tiket & batas waktu respons (SLA)",
          en: "Ticket assignment & SLA response deadlines",
        },
        {
          id: "Konfirmasi pemohon sebelum tiket ditutup",
          en: "Requester confirmation before closing tickets",
        },
      ],
      image: {
        src: "/images/projects/tilik.jpg",
        width: 891,
        height: 738,
        alt: {
          id: "Tangkapan layar antrean tiket portal helpdesk Tilik",
          en: "Screenshot of the Tilik internal help desk ticket queue",
        },
      },
      description: {
        id: "Portal helpdesk internal untuk mengajukan permintaan bantuan dan memantau tiket dalam satu antrean.",
        en: "An internal help desk portal for submitting requests and tracking tickets in a single queue.",
      },
      details: {
        id: "Tim layanan bisa menugaskan tiket, memantau tenggat respons dan penyelesaian (SLA), serta meminta konfirmasi dari pemohon sebelum tiket ditutup. Tangkapan layar menampilkan antrean dengan data demo.",
        en: "The support team can assign tickets, track response and resolution deadlines, and ask requesters to confirm before closing a ticket. The screenshot shows the queue with demo data.",
      },
      technologies: ["Next.js", "React", "TypeScript", "Laravel", "MySQL"],
    },
    {
      id: "event-ticket",
      title: "Event Ticket",
      category: "web",
      group: "service-platform",
      projectType: {
        id: "Platform Tiket & Acara",
        en: "Event & Ticketing Platform",
      },
      typeKeywords: ["portal", "layanan", "service", "platform", "tiket", "event", "acara", "booking", "transaksi", "midtrans"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/event_ticket",
      demoVideo: "/videos/projects/event-ticket-desktop.mp4",
      demoMobileVideo: "/videos/projects/event-ticket-mobile.mp4",
      demoPoster: "/videos/posters/event-ticket-desktop.webp",
      demoMobilePoster: "/videos/posters/event-ticket-mobile.webp",
      demoTagline: {
        id: "Cari acara, pesan tiket & checkout Midtrans",
        en: "Discover events, book tickets & Midtrans checkout",
      },
      demoCallouts: [
        {
          id: "Filter kategori acara & pantau status transaksi",
          en: "Category filters & live payment status",
        },
        {
          id: "Panel admin kelola acara dan transaksi",
          en: "Admin dashboard for events & transactions",
        },
      ],
      image: {
        src: "/images/projects/event-ticket.jpg",
        width: 1280,
        height: 2610,
        alt: {
          id: "Tangkapan layar halaman daftar acara AmikomEventHub Event Ticket",
          en: "Screenshot of the AmikomEventHub Event Ticket web app",
        },
      },
      description: {
        id: "AmikomEventHub adalah web untuk menemukan acara, memesan tiket, dan melihat status transaksi.",
        en: "AmikomEventHub helps users discover events, book tickets, and check their payment status.",
      },
      details: {
        id: "Acara bisa difilter berdasarkan kategori. Aplikasi juga menyediakan pengelolaan acara dan transaksi untuk admin, serta integrasi checkout Midtrans. Tangkapan layar memakai data acara contoh.",
        en: "Users can filter events by category. The app also includes event and transaction management for admins and a Midtrans checkout integration. The screenshot uses sample event data.",
      },
      technologies: ["Laravel", "PHP", "Blade", "MySQL", "Midtrans"],
    },
    {
      id: "kitabantu",
      title: "KITABANTU",
      category: "web",
      group: "service-platform",
      projectType: {
        id: "Platform Donasi & Sosial",
        en: "Donation & Social Platform",
      },
      typeKeywords: ["portal", "layanan", "service", "platform", "donasi", "sosial", "crowdfunding", "transaksi"],
      demoDevices: "monitor-and-phone",
      url: "https://github.com/adivavav/KITABANTU",
      demoVideo: "/videos/projects/kitabantu-desktop.mp4",
      demoMobileVideo: "/videos/projects/kitabantu-mobile.mp4",
      demoPoster: "/videos/posters/kitabantu-desktop.webp",
      demoMobilePoster: "/videos/posters/kitabantu-mobile.webp",
      demoTagline: {
        id: "Platform donasi Laravel dengan riwayat & dashboard admin",
        en: "Laravel donation platform with donor history & admin panel",
      },
      demoCallouts: [
        {
          id: "Jelajahi program donasi & pantau riwayat donatur",
          en: "Browse donation campaigns & review donation history",
        },
        {
          id: "Dashboard admin kelola kampanye, donatur & pembayaran",
          en: "Admin dashboard for campaigns, donors & payment records",
        },
      ],
      image: {
        src: "/images/projects/kitabantu.png",
        width: 1920,
        height: 1080,
        alt: {
          id: "Tampilan platform donasi KITABANTU berbasis Laravel",
          en: "Showcase of the KITABANTU Laravel donation platform",
        },
      },
      description: {
        id: "Platform donasi berbasis Laravel 12 bagi donatur untuk menelusuri kampanye dan memantau riwayat donasi, lengkap dengan dashboard admin.",
        en: "A Laravel 12 donation platform where donors browse campaigns and review their donations, paired with an admin management dashboard.",
      },
      details: {
        id: "Alur donatur dan administrator dipisahkan dengan jelas melalui controller khusus untuk program donasi, manajemen pengguna, dan pencatatan pembayaran.",
        en: "Separates donor and administrator flows cleanly with dedicated controllers for donation programs, user management, and payment tracking.",
      },
      technologies: ["Laravel", "PHP", "Blade", "MySQL", "Tailwind CSS"],
    },
    {
      id: "grocerly",
      title: "Grocerly",
      category: "android",
      group: "android-app",
      projectType: {
        id: "Aplikasi Android",
        en: "Android Mobile App",
      },
      typeKeywords: ["android", "mobile", "hp", "belanja", "anggaran"],
      demoDevices: "phone",
      url: "https://github.com/adivavav/Grocerly",
      demoVideo: "/videos/projects/grocerly-mobile.mp4",
      demoPoster: "/videos/posters/grocerly-mobile.webp",
      demoTagline: {
        id: "Daftar belanja, anggaran & ringkasan Insights",
        en: "Grocery list, budget & Insights summary",
      },
      demoCallouts: [
        {
          id: "Catat barang, jumlah, harga & tandai selesai",
          en: "Log items, quantity, price & check off",
        },
        {
          id: "Simpan lokal dengan Room SQLite & Insights",
          en: "Local Room SQLite storage & expense Insights",
        },
      ],
      description: {
        id: "Aplikasi Android untuk menyusun daftar belanja, mengatur anggaran, dan melihat ringkasan pengeluaran.",
        en: "An Android app for making grocery lists, setting a budget, and reviewing spending.",
      },
      details: {
        id: "Pengguna bisa mencatat barang, jumlah, dan harga, lalu menandai barang yang sudah dibeli. Data disimpan di perangkat, dan layar Insights merangkum pengeluaran.",
        en: "Users can add items, quantities, and prices, then mark purchases as complete. The app stores data on the device and summarizes expenses in the Insights screen.",
      },
      technologies: ["Kotlin", "Android SDK", "Room", "SQLite", "XML"],
    },
    {
      id: "shopping-trends",
      title: "Dashboard Shopping Trends",
      category: "web",
      group: "data-analysis",
      projectType: {
        id: "Analisis Data & Dashboard",
        en: "Data Analysis & Dashboard",
      },
      typeKeywords: [
        "data",
        "data analysis",
        "analisis data",
        "dashboard",
        "looker studio",
        "visualisasi",
        "shopping trends",
        "csv",
      ],
      demoDevices: "monitor",
      url: "",
      demoPoster: "/images/projects/shopping-trends-monitor.png",
      demoTagline: {
        id: "Eksplorasi 3.900 transaksi pelanggan dengan filter interaktif",
        en: "Interactive exploration of 3,900 customer transactions",
      },
      demoCallouts: [
        {
          id: "KPI utama: 3.900 record, rata-rata $59,76 & rating 3,75",
          en: "Core KPIs: 3,900 records, $59.76 avg purchase & 3.75 rating",
        },
        {
          id: "Filter Kategori, Season & Gender serta proporsi diskon 43%",
          en: "Category, Season & Gender filters plus 43% discount ratio",
        },
      ],
      image: {
        src: "/images/projects/shopping-trends-dashboard.png",
        width: 1440,
        height: 2220,
        alt: {
          id: "Dashboard analisis data Shopping Trends dari 3.900 transaksi pelanggan",
          en: "Shopping Trends data analysis dashboard covering 3,900 customer transactions",
        },
      },
      description: {
        id: "Dashboard analisis data interaktif untuk mengeksplorasi karakteristik pelanggan dan pola pembelian dari dataset shopping_trends.csv (3.900 transaksi).",
        en: "An interactive data analysis dashboard exploring customer demographics and purchasing patterns across 3,900 transactions from shopping_trends.csv.",
      },
      details: {
        id: "Dilengkapi filter Kategori, Season, dan Gender, ringkasan KPI (3.900 transaksi, rata-rata pembelian $59,76, rata-rata rating 3,75), grafik distribusi kategori, gender (68% pria, 32% wanita), musim, kelompok usia, proporsi diskon (43%), serta tabel ringkasan transaksi.",
        en: "Includes Category, Season, and Gender filters, core KPI cards (3,900 records, $59.76 average purchase, 3.75 average review rating), category spend charts, gender split (68% male, 32% female), seasonal and age-group distributions, 43% discount usage ratio, and a summary table.",
      },
      technologies: ["Looker Studio", "Python", "Data Analysis", "CSV"],
    },
  ] satisfies ProjectItem[],

  certificates: [
    {
      id: "stack-gdgoc-itb-hackathon-2026",
      title: {
        id: "Semifinalis STACK GDGoC ITB Hackathon 2026 (Team AADC)",
        en: "Semifinalist STACK GDGoC ITB Hackathon 2026 (Team AADC)",
      },
      issuer: "Google Developer Group on Campus (GDGoC) ITB",
      year: "2026",
      image: {
        src: "/images/certificates/stack-gdgoc-itb-hackathon-2026.jpg",
        width: 1700,
        height: 1202,
        alt: {
          id: "Sertifikat pencapaian Semifinalis STACK GDGoC ITB Hackathon 2026 bersama Team AADC",
          en: "Certificate of Achievement for advancing to the semifinals with Team AADC in STACK GDGoC ITB Hackathon 2026",
        },
      },
    },
    {
      id: "ibm-ai-agent-data-analysis",
      title: {
        id: "Data: AI Agent for Data Analysis",
        en: "Data: AI Agent for Data Analysis",
      },
      issuer: "Hacktiv8 Indonesia × IBM SkillsBuild",
      year: "2026",
      image: {
        src: "/images/certificates/ibm-ai-agent-data-analysis.webp",
        width: 1134,
        height: 642,
        alt: {
          id: "Sertifikat Data: AI Agent for Data Analysis dari Hacktiv8 Indonesia dan IBM SkillsBuild",
          en: "Certificate for Data: AI Agent for Data Analysis from Hacktiv8 Indonesia and IBM SkillsBuild",
        },
      },
    },
    {
      id: "global-english-proficiency-test",
      title: {
        id: "Global English Proficiency Test",
        en: "Global English Proficiency Test",
      },
      issuer: "Global English",
      year: "2025",
      image: {
        src: "/images/certificates/global-english-proficiency-test.webp",
        width: 1030,
        height: 1600,
        alt: {
          id: "Sertifikat Global English Proficiency Test",
          en: "Global English Proficiency Test certificate",
        },
      },
    },
    {
      id: "bnsp-administrasi-perkantoran",
      title: {
        id: "Sertifikat Kompetensi Administrasi Perkantoran",
        en: "Office Administration Competency Certificate",
      },
      issuer: "BNSP · LSP P1 SMKN 7 Yogyakarta",
      year: "2024",
      image: {
        src: "/images/certificates/bnsp-administrasi-perkantoran.webp",
        width: 898,
        height: 1272,
        alt: {
          id: "Sertifikat Kompetensi Administrasi Perkantoran BNSP",
          en: "BNSP Office Administration Competency Certificate",
        },
      },
    },
    {
      id: "praktik-kerja-lapangan",
      title: {
        id: "Sertifikat Praktik Kerja Lapangan",
        en: "Work Placement Certificate",
      },
      issuer: "SMK Negeri 7 Yogyakarta",
      year: "2023",
      image: {
        src: "/images/certificates/praktik-kerja-lapangan.webp",
        width: 830,
        height: 1274,
        alt: {
          id: "Sertifikat Praktik Kerja Lapangan SMK Negeri 7 Yogyakarta",
          en: "Work Placement Certificate from SMK Negeri 7 Yogyakarta",
        },
      },
    },
  ] satisfies CertificateItem[],

  contacts: [
    {
      id: "email",
      label: "Email",
      handle: "syhtdiva2113@gmail.com",
      displayUrl: "syhtdiva2113@gmail.com",
      url: "mailto:syhtdiva2113@gmail.com",
      summary: {
        id: "Kirim pesan langsung untuk diskusi proyek atau kolaborasi.",
        en: "Send a direct message for project inquiries or collaboration.",
      },
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Syahtri Diva",
      displayUrl: "linkedin.com/in/syahtri-diva-b11406397",
      url: "https://www.linkedin.com/in/syahtri-diva-b11406397",
      summary: {
        id: "Terhubung secara profesional dan lihat riwayat lengkap.",
        en: "Connect professionally and view full experience.",
      },
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@adivavav",
      displayUrl: "github.com/adivavav",
      url: "https://github.com/adivavav",
      summary: {
        id: "Jelajahi repositori web full-stack dan aplikasi Android.",
        en: "Explore full-stack web and Android repositories.",
      },
    },
  ] satisfies ContactChannel[],
};
