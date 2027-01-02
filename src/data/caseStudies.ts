import type { LocalizedText } from "./portfolio";

export interface ProjectCaseStudy {
  role: LocalizedText;
  platform: LocalizedText;
  scope: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  keyFlows: LocalizedText[];
  architecture: LocalizedText;
  highlights: LocalizedText[];
}

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  kelana: {
    role: {
      id: "Full-Stack Developer & System Architect",
      en: "Full-Stack Developer & System Architect",
    },
    platform: {
      id: "Web Responsif (Publik, E-Tiket & Panel Admin)",
      en: "Responsive Web (Public, E-Ticket & Admin Panel)",
    },
    scope: {
      id: "Katalog Open Trip, Booking Atomik, Pembayaran DP/Lunas & Admin",
      en: "Open Trip Catalog, Atomic Booking, DP/Full Payment & Admin",
    },
    problem: {
      id: "Operator open trip yang masih menerima pendaftaran manual via chat sering menghadapi oversell kursi saat peserta memesan bersamaan, pelacakan pelunasan DP yang rawan tercecer, serta rekap manifest peserta yang lambat sebelum keberangkatan.",
      en: "Open trip operators relying on manual chat bookings often face seat overselling during concurrent orders, error-prone deposit tracking, and slow passenger manifest compilation before departure.",
    },
    solution: {
      id: "Kelana menggabungkan katalog destinasi Indonesia, mekanisme kunci kursi atomik dengan hold 30 menit, pembayaran Midtrans Snap 2 tahap (DP 30% dan pelunasan), e-tiket siap cetak ber-barcode, serta dashboard admin operasional.",
      en: "Kelana combines an Indonesian destination catalog, atomic seat locking with 30-minute holds, 2-stage Midtrans Snap payments (30% deposit and balance settlement), printable barcode e-tickets, and an operational admin dashboard.",
    },
    keyFlows: [
      {
        id: "Pengunjung menjelajah 6 destinasi Indonesia di /destinasi dengan filter wilayah, durasi, harga, galeri Lightbox, dan FAQ per trip.",
        en: "Travelers explore 6 Indonesian destinations on /destinasi with region, duration, and price filters, Lightbox gallery, and per-trip FAQs.",
      },
      {
        id: "Saat booking, sistem mengunci kuota secara atomik (anti-oversell) selama 30 menit, mendukung kode promo serta opsi Bayar Penuh atau DP 30% (DP_PAID) dengan tombol pelunasan sisa.",
        en: "During checkout, the system atomically locks seats for 30 minutes to prevent overselling, supporting promo codes and Full or 30% DP payments with balance settlement.",
      },
      {
        id: "Peserta mengakses /booking/[token] yang membatasi data sensitif, lalu mencetak/unduh PDF e-tiket ber-barcode setelah status PAID.",
        en: "Travelers open privacy-guarded /booking/[token] links and print or download PDF e-tickets with barcodes once status reaches PAID.",
      },
      {
        id: "Admin mengelola booking dan pelunasan DP, jadwal keberangkatan, ekspor CSV manifest, destinasi, rute, promo, upload foto (@vercel/blob), dan audit log.",
        en: "Admins manage bookings and DP settlements, departure schedules, CSV manifest exports, destinations, routes, promos, photo uploads (@vercel/blob), and audit logs.",
      },
    ],
    architecture: {
      id: "Dibangun dengan Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Prisma + PostgreSQL, GSAP + Lenis, Midtrans Snap (verifikasi webhook SHA-512), Vercel Blob, Cron /api/cron/cleanup, rate limiting berbasis DB, CSP/HSTS/CSRF, dan unit test Vitest.",
      en: "Built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Prisma + PostgreSQL, GSAP + Lenis, Midtrans Snap (SHA-512 webhook verification), Vercel Blob, Cron /api/cron/cleanup, DB-backed rate limiting, CSP/HSTS/CSRF, and Vitest automated tests.",
    },
    highlights: [
      {
        id: "Kunci kursi atomik + hold 30 menit otomatis dibersihkan via Vercel Cron",
        en: "Atomic seat locking with 30-minute hold automatically cleaned via Vercel Cron",
      },
      {
        id: "Pembayaran 2 tahap (DP 30% & pelunasan) dengan verifikasi SHA-512 webhook Midtrans",
        en: "Two-stage payment (30% DP & balance) with SHA-512 Midtrans webhook verification",
      },
      {
        id: "Pengujian otomatis Vitest, audit log admin, dan ekspor CSV manifest keberangkatan",
        en: "Automated Vitest test suite, admin audit logs, and departure CSV manifest export",
      },
    ],
  },

  "cafe-kuva": {
    role: {
      id: "Full-Stack Developer & UI Designer",
      en: "Full-Stack Developer & UI Designer",
    },
    platform: {
      id: "Web Responsif (Desktop & Mobile)",
      en: "Responsive Web (Desktop & Mobile)",
    },
    scope: {
      id: "Menu QR Pelanggan, Kasir POS, Dapur & Pemilik",
      en: "QR Customer Menu, Cashier POS, Kitchen & Owner",
    },
    problem: {
      id: "Kafe yang masih mencatat pesanan secara manual sering mengalami antrean kasir menumpuk, catatan pesanan ke dapur keliru, dan pemilik kesulitan merekap omzet harian per menu.",
      en: "Cafes relying on manual order slips often face cashier bottlenecks, misread kitchen tickets, and slow end-of-day revenue reconciliation.",
    },
    solution: {
      id: "Cafe Kuva menyatukan pemesanan mandiri lewat QR meja, antrean kasir dan layar dapur untuk staf, serta dashboard analitik pemilik dalam satu alur data yang sinkron.",
      en: "Cafe Kuva unifies table QR self-ordering, cashier and kitchen queues for staff, and an owner analytics dashboard inside one synchronized data flow.",
    },
    keyFlows: [
      {
        id: "Pelanggan memindai QR meja, menjelajah 15 menu dalam 5 kategori, kustomisasi pesanan, dan memantau status dalam bahasa ID/EN.",
        en: "Customers scan a table QR code, browse 15 items across 5 categories, customize orders, and track status in ID/EN.",
      },
      {
        id: "Kasir (/staf) memverifikasi pesanan masuk, memproses pembayaran, dan meneruskan tiket ke layar dapur secara langsung.",
        en: "Cashiers (/staf) verify incoming orders, process payments, and route tickets directly to the kitchen display.",
      },
      {
        id: "Tim dapur memperbarui status pengerjaan pesanan hingga siap diantar tanpa kertas tiket terpisah.",
        en: "Kitchen staff update preparation status through ready-to-serve without separate paper tickets.",
      },
      {
        id: "Pemilik (/owner) memantau ringkasan omzet, performa menu terlaris, dan kelola katalog harga.",
        en: "Owners (/owner) monitor daily revenue summaries, top-selling items, and menu pricing controls.",
      },
    ],
    architecture: {
      id: "Frontend dibangun dengan Next.js untuk antarmuka cepat di ponsel pelanggan maupun monitor kasir, terhubung ke backend REST Laravel (PHP) dan basis data relasional MySQL.",
      en: "The frontend uses Next.js for responsive customer and cashier screens, backed by a Laravel (PHP) REST API and relational MySQL storage.",
    },
    highlights: [
      {
        id: "Pemisahan hak akses jelas antara pelanggan, staf kasir/dapur, dan pemilik",
        en: "Clear role separation across customers, cashier/kitchen staff, and owners",
      },
      {
        id: "Dukungan dwibahasa ID/EN langsung di menu QR meja",
        en: "Built-in ID/EN language switching on the table QR menu",
      },
      {
        id: "Alur satu sumber data dari meja hingga laporan keuangan",
        en: "Single source of truth from table order to owner reporting",
      },
    ],
  },

  "kavia-graduation": {
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    platform: {
      id: "Web Responsif (Publik & Panel Admin)",
      en: "Responsive Web (Public & Admin Panel)",
    },
    scope: {
      id: "Portofolio, Pricelist, Reservasi & Keuangan",
      en: "Portfolio, Pricelist, Booking & Finance",
    },
    problem: {
      id: "Jasa fotografi wisuda sering menerima pemesanan lewat chat yang rawan bentrok jadwal (double-booking), daftar harga tidak konsisten, dan pencatatan DP tersebar di banyak catatan.",
      en: "Graduation photography studios booking over chat frequently face schedule double-bookings, inconsistent pricelists, and scattered deposit records.",
    },
    solution: {
      id: "Kavia Graduation menyediakan etalase portofolio dan pricelist resmi beserta formulir reservasi dengan validasi jadwal otomatis, terhubung langsung ke panel admin operasional dan keuangan.",
      en: "Kavia Graduation pairs an official portfolio and pricelist with conflict-checked booking forms connected directly to an operations and finance admin panel.",
    },
    keyFlows: [
      {
        id: "Calon klien menelusuri galeri hasil foto, paket harga resmi, dan cakupan area Yogyakarta, Solo, serta Semarang.",
        en: "Prospective clients browse photo galleries, official packages, and coverage across Yogyakarta, Solo, and Semarang.",
      },
      {
        id: "Alur reservasi memeriksa ketersediaan tanggal dan sesi agar tidak terjadi jadwal ganda.",
        en: "The reservation flow validates date and session availability to prevent double-booking.",
      },
      {
        id: "Admin (/admin) mengelola konfirmasi booking, jadwal fotografer, serta status pembayaran dan pelunasan.",
        en: "Admins (/admin) manage booking confirmations, photographer schedules, and deposit/settlement statuses.",
      },
      {
        id: "Rekap pemasukan dan operasional tercatat rapi dalam satu dashboard keuangan.",
        en: "Income and operational records stay organized inside one finance dashboard.",
      },
    ],
    architecture: {
      id: "Antarmuka TypeScript dan Blade dikombinasikan dengan backend Laravel (PHP) serta deployment cepat di Cloudflare Pages untuk halaman publik.",
      en: "TypeScript and Blade views paired with a Laravel (PHP) backend and fast Cloudflare Pages delivery for public pages.",
    },
    highlights: [
      {
        id: "Validasi jadwal anti double-booking sebelum reservasi disimpan",
        en: "Anti double-booking schedule validation before saving reservations",
      },
      {
        id: "Pemisahan tegas antara halaman publik dan panel admin keuangan",
        en: "Clean separation between public showcase and finance admin panel",
      },
      {
        id: "Tersedia live deployment untuk pratinjau langsung klien",
        en: "Live deployment available for direct client walkthroughs",
      },
    ],
  },

  karya: {
    role: {
      id: "Full-Stack Developer & Product Designer",
      en: "Full-Stack Developer & Product Designer",
    },
    platform: {
      id: "Web App SaaS Responsif",
      en: "Responsive SaaS Web App",
    },
    scope: {
      id: "Workspace Freelancer, Proyek & Superadmin",
      en: "Freelancer Workspace, Projects & Superadmin",
    },
    problem: {
      id: "Pekerja kreatif dan freelancer sering berpindah antara spreadsheet, catatan tugas, dan dokumen klien yang terpisah sehingga pelacakan progres proyek mudah tercecer.",
      en: "Creative freelancers often juggle separate spreadsheets, task notes, and client docs, making project progress hard to track in one place.",
    },
    solution: {
      id: "KARYA menghadirkan ruang kerja SaaS terpadu bagi freelancer untuk mengatur klien, daftar proyek, alur kerja, hingga pengelolaan pengguna oleh superadmin dalam satu aplikasi web.",
      en: "KARYA provides a unified SaaS workspace for freelancers to organize clients, projects, and workflows alongside a superadmin management panel.",
    },
    keyFlows: [
      {
        id: "Pengguna masuk ke /workspace untuk mengelola proyek aktif, status pengerjaan, dan catatan operasional.",
        en: "Users sign in to /workspace to manage active projects, deliverables, and operational notes.",
      },
      {
        id: "Antarmuka responsif memudahkan pengecekan ringkasan pekerjaan baik dari laptop maupun ponsel.",
        en: "Responsive layouts let freelancers review project summaries cleanly across desktop and mobile.",
      },
      {
        id: "Panel /superadmin menyediakan kontrol akun, pemantauan workspace, dan manajemen data sistem.",
        en: "The /superadmin panel provides account control, workspace monitoring, and system data management.",
      },
      {
        id: "Transisi halaman yang halus menjaga kenyamanan saat berpindah antar modul kerja.",
        en: "Smooth UI transitions keep switching between workspace modules comfortable.",
      },
    ],
    architecture: {
      id: "Dibangun dengan Next.js 16, React 19, dan TypeScript, didukung penyimpanan Cloudflare D1 SQL serta animasi interaktif GSAP + Lenis.",
      en: "Built on Next.js 16, React 19, and TypeScript, backed by Cloudflare D1 SQL storage and GSAP + Lenis motion.",
    },
    highlights: [
      {
        id: "Arsitektur full-stack Next.js 16 + Cloudflare D1 SQL",
        en: "Full-stack Next.js 16 + Cloudflare D1 SQL architecture",
      },
      {
        id: "Alur terpisah untuk freelancer (/workspace) dan pengelola (/superadmin)",
        en: "Dedicated flows for freelancers (/workspace) and administrators (/superadmin)",
      },
      {
        id: "Sudah dideploy aktif di Vercel untuk akses cepat",
        en: "Actively deployed on Vercel for instant access",
      },
    ],
  },

  "mekdi-3d": {
    role: {
      id: "Frontend & Creative Web Developer",
      en: "Frontend & Creative Web Developer",
    },
    platform: {
      id: "Web Interaktif 3D (Desktop & Mobile)",
      en: "Interactive 3D Web (Desktop & Mobile)",
    },
    scope: {
      id: "Showcase Menu 3D, Navigasi Rel & Keranjang",
      en: "3D Menu Showcase, Ticket Rail Nav & Cart",
    },
    problem: {
      id: "Halaman promosi kuliner umumnya hanya menampilkan banner statis sehingga kurang memberi pengalaman eksplorasi produk yang berkesan bagi pengunjung.",
      en: "Food promo microsites usually rely on static banners that rarely create memorable product exploration.",
    },
    solution: {
      id: "Mekdi 3D menggabungkan visual 3D interaktif, navigasi bergaya rel struk dapur, dan keranjang cepat mengapung dengan fitur Undo dalam satu halaman promosi yang ringan.",
      en: "Mekdi 3D combines interactive 3D visuals, a kitchen ticket rail navigation bar, and a floating quick cart with Undo inside one responsive promo experience.",
    },
    keyFlows: [
      {
        id: "Pengunjung menjelajah paket menu dengan animasi scroll terkoordinasi antara DOM dan objek 3D.",
        en: "Visitors explore meal bundles through scroll-linked choreography between DOM sections and 3D scenes.",
      },
      {
        id: "Navigasi rel struk dapur memudahkan lompat cepat ke bagian menu tertentu.",
        en: "The kitchen ticket rail navbar allows quick jumps between menu sections.",
      },
      {
        id: "Keranjang cepat mengapung memungkinkan tambah/kurang item instan lengkap dengan aksi Undo.",
        en: "A floating quick cart supports instant item updates with one-click Undo.",
      },
      {
        id: "State keranjang tetap konsisten di seluruh bagian halaman tanpa muat ulang.",
        en: "Cart state stays consistent across the entire page without reloads.",
      },
    ],
    architecture: {
      id: "Menggunakan Next.js 16, React 19, TypeScript, dan Tailwind CSS yang dipadukan dengan Three.js untuk visual 3D, GSAP ScrollTrigger + Lenis untuk alur scroll, serta Zustand untuk state keranjang.",
      en: "Uses Next.js 16, React 19, TypeScript, and Tailwind CSS paired with Three.js for 3D rendering, GSAP ScrollTrigger + Lenis for scroll motion, and Zustand for cart state.",
    },
    highlights: [
      {
        id: "Koreografi scroll GSAP ScrollTrigger terintegrasi dengan kanvas Three.js",
        en: "GSAP ScrollTrigger choreography integrated with Three.js canvas",
      },
      {
        id: "Keranjang mengapung dengan fitur Undo berbasis Zustand",
        en: "Floating quick cart with Zustand-powered Undo support",
      },
      {
        id: "Navigasi tematik rel struk dapur yang tetap mudah dipahami",
        en: "Thematic kitchen ticket rail navigation that stays intuitive",
      },
    ],
  },

  "roselle-lip-lab": {
    role: {
      id: "Frontend & 3D Web Developer",
      en: "Frontend & 3D Web Developer",
    },
    platform: {
      id: "Web E-Commerce 3D (Desktop & Mobile)",
      en: "3D E-Commerce Web (Desktop & Mobile)",
    },
    scope: {
      id: "Inspeksi 3D PBR, Virtual Try-On & Order WA",
      en: "3D PBR Inspection, Virtual Try-On & WA Order",
    },
    problem: {
      id: "Pembeli kosmetik daring sering ragu memilih shade lipstik karena foto datar tidak menunjukkan tekstur kilap atau bayangan warna secara jelas.",
      en: "Online cosmetic shoppers often hesitate on lipstick shades because flat photos do not show finish texture or realistic color depth.",
    },
    solution: {
      id: "Roselle Lip Lab menghadirkan inspeksi model lipstik 3D PBR langsung di browser, simulasi Virtual Try-On makro untuk membandingkan shade, serta tombol pesan langsung ke WhatsApp.",
      en: "Roselle Lip Lab delivers in-browser PBR 3D lipstick inspection, a macro Virtual Try-On shade comparison, and direct WhatsApp checkout.",
    },
    keyFlows: [
      {
        id: "Pengunjung memutar dan memeriksa detail kemasan serta warna lipstik 3D PBR secara interaktif.",
        en: "Shoppers orbit and inspect 3D PBR lipstick packaging and finish interactively.",
      },
      {
        id: "Mode Virtual Try-On makro membantu membandingkan pilihan shade sebelum memilih produk.",
        en: "Macro Virtual Try-On helps compare shades side-by-side before choosing.",
      },
      {
        id: "Pilihan produk dirangkum otomatis ke format pesan WhatsApp siap kirim.",
        en: "Selected shades format automatically into a ready-to-send WhatsApp order message.",
      },
      {
        id: "Halaman berjalan ringan di browser desktop maupun seluler berkat bundling Vite.",
        en: "Pages load lightweight across desktop and mobile browsers via Vite bundling.",
      },
    ],
    architecture: {
      id: "Dibangun tanpa framework berat menggunakan Vite, JavaScript modular, Three.js dengan RoomEnvironment untuk pantulan material realistis, serta GSAP dan Lenis.",
      en: "Built lightweight with Vite, modular JavaScript, Three.js with RoomEnvironment realistic reflections, GSAP, and Lenis.",
    },
    highlights: [
      {
        id: "Material 3D PBR prosedural dengan refleksi RoomEnvironment",
        en: "Procedural PBR 3D materials with RoomEnvironment reflections",
      },
      {
        id: "Virtual Try-On makro langsung di browser tanpa instalasi aplikasi",
        en: "Browser-based macro Virtual Try-On with zero app install",
      },
      {
        id: "Integrasi pesan cepat ke WhatsApp dan live di GitHub Pages",
        en: "Direct WhatsApp order handoff and live GitHub Pages hosting",
      },
    ],
  },

  tilik: {
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    platform: {
      id: "Web App Internal (Desktop & Mobile)",
      en: "Internal Web App (Desktop & Mobile)",
    },
    scope: {
      id: "Portal Pemohon, Antrean Helpdesk & SLA",
      en: "Requester Portal, Helpdesk Queue & SLA",
    },
    problem: {
      id: "Permintaan bantuan internal kantor yang dikirim lewat pesan instan sering terlewat, tidak punya batas waktu penanganan jelas, dan status penyelesaiannya sulit dilacak.",
      en: "Internal office support requests sent via chat are easily missed, lack response deadlines, and leave requesters unsure whether an issue is resolved.",
    },
    solution: {
      id: "Tilik memusatkan seluruh tiket bantuan dalam satu antrean terstruktur lengkap dengan penugasan staf, tenggat SLA, dan konfirmasi pemohon sebelum tiket ditutup.",
      en: "Tilik centralizes support tickets into one structured queue with agent assignment, SLA deadlines, and requester confirmation before ticket closure.",
    },
    keyFlows: [
      {
        id: "Pemohon mengajukan tiket baru dengan kategori, prioritas, dan detail kendala.",
        en: "Requesters submit tickets with category, priority, and issue details.",
      },
      {
        id: "Tim layanan melihat antrean tiket terpusat dan menugaskan penanggung jawab.",
        en: "Support staff review the unified ticket queue and assign owners.",
      },
      {
        id: "Sistem menandai tenggat respons dan penyelesaian (SLA) untuk menjaga ketepatan layanan.",
        en: "The system tracks response and resolution SLA deadlines to maintain service reliability.",
      },
      {
        id: "Admin meminta konfirmasi dari pemohon sebelum tiket berstatus selesai secara permanen.",
        en: "Agents request requester confirmation before permanently closing a ticket.",
      },
    ],
    architecture: {
      id: "Menggunakan Next.js, React, dan TypeScript di sisi frontend, terhubung dengan API backend Laravel (PHP) dan basis data MySQL untuk pencatatan tiket serta riwayat SLA.",
      en: "Built with Next.js, React, and TypeScript on the frontend, paired with a Laravel (PHP) API and MySQL database for ticket and SLA tracking.",
    },
    highlights: [
      {
        id: "Pemantauan SLA respons dan penyelesaian di setiap tiket",
        en: "Response and resolution SLA tracking on every ticket",
      },
      {
        id: "Alur konfirmasi dua arah sebelum tiket ditutup",
        en: "Two-way confirmation flow before closing resolved tickets",
      },
      {
        id: "Antrean terpusat dengan pencarian cepat tiket dan pemohon",
        en: "Centralized queue with fast ticket and requester search",
      },
    ],
  },

  "event-ticket": {
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    platform: {
      id: "Web Platform Tiket (Publik & Admin)",
      en: "Web Ticketing Platform (Public & Admin)",
    },
    scope: {
      id: "Katalog Acara, Checkout Midtrans & Admin",
      en: "Event Catalog, Midtrans Checkout & Admin",
    },
    problem: {
      id: "Pendaftaran acara kampus atau komunitas secara manual lewat formulir terpisah menyulitkan validasi bukti transfer dan pencatatan kuota tiket secara real-time.",
      en: "Manual event registration via separate forms makes payment proof verification and real-time seat quota tracking error-prone.",
    },
    solution: {
      id: "AmikomEventHub (Event Ticket) menyediakan katalog acara dengan filter kategori, pemesanan tiket terintegrasi Midtrans, pelacakan status transaksi, serta dashboard admin.",
      en: "AmikomEventHub (Event Ticket) offers category-filtered event discovery, Midtrans-integrated ticket checkout, live payment status tracking, and an admin panel.",
    },
    keyFlows: [
      {
        id: "Pengunjung menelusuri daftar acara dan menyaring berdasarkan kategori yang diminati.",
        en: "Visitors browse event listings and filter by category.",
      },
      {
        id: "Peserta memesan tiket dan menyelesaikan pembayaran melalui integrasi Midtrans.",
        en: "Attendees reserve tickets and complete payment via Midtrans checkout.",
      },
      {
        id: "Status transaksi dan riwayat tiket dapat dipantau langsung dari akun peserta.",
        en: "Transaction status and ticket history remain visible directly from the attendee account.",
      },
      {
        id: "Admin (/admin) mengelola data acara, kuota, serta memantau seluruh transaksi masuk.",
        en: "Admins (/admin) manage events, ticket quotas, and incoming transaction records.",
      },
    ],
    architecture: {
      id: "Dibangun menggunakan Laravel (PHP) dan Blade dengan basis data MySQL serta integrasi payment gateway Midtrans.",
      en: "Built with Laravel (PHP) and Blade templates backed by MySQL and Midtrans payment gateway integration.",
    },
    highlights: [
      {
        id: "Integrasi alur pembayaran otomatis dengan Midtrans",
        en: "Integrated checkout flow powered by Midtrans",
      },
      {
        id: "Filter kategori acara dan pemantauan status transaksi langsung",
        en: "Category filtering and live transaction status visibility",
      },
      {
        id: "Panel admin terpadu untuk manajemen acara dan transaksi",
        en: "Unified admin dashboard for event and transaction management",
      },
    ],
  },

  kitabantu: {
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    platform: {
      id: "Web Platform Donasi (Donatur & Admin)",
      en: "Web Donation Platform (Donor & Admin)",
    },
    scope: {
      id: "Kampanye Donasi, Riwayat Donatur & Admin",
      en: "Campaigns, Donor History & Admin Panel",
    },
    problem: {
      id: "Penggalangan donasi sosial membutuhkan transparansi progres kampanye bagi donatur sekaligus pencatatan program dan pembayaran yang tertib bagi pengelola.",
      en: "Social fundraising needs transparent campaign progress for donors alongside structured program and payment management for organizers.",
    },
    solution: {
      id: "KITABANTU memisahkan pengalaman donatur dan administrator secara rapi: donatur mudah menelusuri program dan riwayat donasi, sementara admin mengelola kampanye, pengguna, serta pembayaran.",
      en: "KITABANTU cleanly separates donor and admin experiences: donors browse campaigns and review donation history while admins manage programs, users, and payments.",
    },
    keyFlows: [
      {
        id: "Donatur menjelajahi program donasi aktif beserta target dan capaian dana terkumpul.",
        en: "Donors browse active campaigns with clear funding targets and progress.",
      },
      {
        id: "Pengguna dapat berdonasi dan melihat riwayat kontribusi di halaman akun.",
        en: "Users submit donations and track their contribution history.",
      },
      {
        id: "Administrator (/admin/dashboard) memantau ringkasan program, donatur, dan total donasi.",
        en: "Administrators (/admin/dashboard) monitor program summaries, donors, and total funds.",
      },
      {
        id: "Controller terpisah menjaga keamanan dan keteraturan pengelolaan program serta pembayaran.",
        en: "Dedicated controllers keep campaign, user, and payment administration cleanly isolated.",
      },
    ],
    architecture: {
      id: "Dibangun dengan Laravel 12 (PHP), Blade, Tailwind CSS, dan basis data MySQL dengan pemisahan rute dan controller khusus donatur serta admin.",
      en: "Built on Laravel 12 (PHP), Blade, Tailwind CSS, and MySQL with separated donor and administrator routes and controllers.",
    },
    highlights: [
      {
        id: "Berbasis Laravel 12 dengan struktur controller terpisah per peran",
        en: "Laravel 12 foundation with role-separated controller architecture",
      },
      {
        id: "Riwayat donasi transparan bagi donatur",
        en: "Transparent donation history for donors",
      },
      {
        id: "Dashboard admin lengkap untuk kampanye, pengguna, dan pembayaran",
        en: "Complete admin dashboard for campaigns, users, and payment records",
      },
    ],
  },

  grocerly: {
    role: {
      id: "Android Developer",
      en: "Android Developer",
    },
    platform: {
      id: "Aplikasi Android Native (Offline-First)",
      en: "Native Android App (Offline-First)",
    },
    scope: {
      id: "Daftar Belanja, Anggaran & Ringkasan Insights",
      en: "Grocery Lists, Budget & Insights Summary",
    },
    problem: {
      id: "Saat berbelanja kebutuhan harian, pembeli sering melebihi anggaran karena tidak mencatat estimasi harga barang secara langsung dan koneksi internet di toko tidak selalu stabil.",
      en: "Daily grocery shoppers frequently overshoot budgets when item prices are not tracked live and in-store connectivity is unreliable.",
    },
    solution: {
      id: "Grocerly adalah aplikasi Android lokal (offline-first) untuk mencatat daftar belanja beserta jumlah dan harga, menandai barang terbeli, serta memantau total pengeluaran lewat layar Insights.",
      en: "Grocerly is an offline-first Android app for logging grocery items with quantities and prices, checking off purchases, and reviewing spending in the Insights screen.",
    },
    keyFlows: [
      {
        id: "Pengguna menambahkan barang belanja lengkap dengan jumlah dan estimasi harga satuan.",
        en: "Users log grocery items with quantity and unit price.",
      },
      {
        id: "Menandai barang yang sudah dibeli secara langsung saat berbelanja di toko.",
        en: "Check off purchased items directly while shopping in-store.",
      },
      {
        id: "Menetapkan batas anggaran belanja agar pengeluaran tetap terkendali.",
        en: "Set spending budgets to keep grocery totals under control.",
      },
      {
        id: "Layar Insights merangkum kategori dan total pengeluaran dari riwayat belanja lokal.",
        en: "The Insights screen summarizes spending totals and trends from local history.",
      },
    ],
    architecture: {
      id: "Dikembangkan native untuk Android menggunakan Kotlin, Android SDK, layout XML, dan penyimpanan lokal Room di atas SQLite agar tetap cepat tanpa ketergantungan internet.",
      en: "Built natively for Android using Kotlin, Android SDK, XML layouts, and local Room SQLite persistence for instant offline-first operation.",
    },
    highlights: [
      {
        id: "Penyimpanan lokal Room SQLite, cepat dan bekerja tanpa internet",
        en: "Local Room SQLite persistence that works reliably offline",
      },
      {
        id: "Layar Insights untuk memantau ringkasan pengeluaran belanja",
        en: "Insights screen summarizing grocery spending at a glance",
      },
      {
        id: "Antarmuka Android native ringan berbasis Kotlin dan XML",
        en: "Lightweight native Android UI built with Kotlin and XML",
      },
    ],
  },

  "shopping-trends": {
    role: {
      id: "Data Analyst & Dashboard Designer",
      en: "Data Analyst & Dashboard Designer",
    },
    platform: {
      id: "Dashboard Interaktif (Looker Studio)",
      en: "Interactive Dashboard (Looker Studio)",
    },
    scope: {
      id: "3.900 Transaksi, KPI, Segmentasi & Tabel Ringkasan",
      en: "3,900 Transactions, KPIs, Segmentation & Summary Table",
    },
    problem: {
      id: "Data transaksi ritel mentah dalam format CSV sulit dibaca secara cepat untuk mengetahui kategori terlaris, pola pembelian lintas musim, pengaruh diskon, dan segmen usia pelanggan.",
      en: "Raw retail transaction data in CSV format is hard to scan quickly for top-performing categories, seasonal trends, discount impact, and customer age segments.",
    },
    solution: {
      id: "Dashboard Shopping Trends mengolah 3.900 catatan transaksi menjadi ringkasan KPI, grafik komparatif, serta filter silang Kategori, Season, dan Gender agar pola belanja langsung terlihat dalam satu layar.",
      en: "Dashboard Shopping Trends transforms 3,900 transaction records into clear KPI cards, comparative charts, and interactive Category, Season, and Gender cross-filters in a single view.",
    },
    keyFlows: [
      {
        id: "Filter dinamis berdasarkan Kategori, Season, dan Gender untuk mempersempit segmen analisis secara langsung.",
        en: "Interactive filtering by Category, Season, and Gender to isolate customer segments on demand.",
      },
      {
        id: "Ringkasan KPI menampilkan Total Record (3.900), rata-rata Purchase Amount ($59,76), dan rata-rata Review Rating (3,75).",
        en: "KPI cards highlight Total Records (3,900), average Purchase Amount ($59.76), and average Review Rating (3.75).",
      },
      {
        id: "Visualisasi jumlah record dan total belanja per kategori (Clothing $104.264, Accessories $74.200, Footwear $36.093, Outerwear $18.524).",
        en: "Category volume and spend breakdowns (Clothing $104,264, Accessories $74,200, Footwear $36,093, Outerwear $18,524).",
      },
      {
        id: "Analisis demografi gender (68% pria, 32% wanita), distribusi kelompok usia (tertinggi 55-70), proporsi diskon (43%), serta tabel ringkasan terurut.",
        en: "Demographic splits by gender (68% male, 32% female), age groups (peaking at 55-70), 43% discount usage ratio, and a sortable summary table.",
      },
    ],
    architecture: {
      id: "Dataset shopping_trends.csv dibersihkan dan dieksplorasi menggunakan Python lalu divisualisasikan ke dalam dashboard interaktif Google Looker Studio dengan tata letak terstruktur.",
      en: "The shopping_trends.csv dataset was explored and prepared with Python, then modeled into an interactive Google Looker Studio dashboard.",
    },
    highlights: [
      {
        id: "Mengolah 3.900 transaksi ritel menjadi 6 visualisasi komparatif dan 1 tabel ringkasan",
        en: "Turns 3,900 retail transactions into 6 comparative charts and 1 summary table",
      },
      {
        id: "Mendukung filter multi-dimensi (Kategori, Season, Gender) secara langsung",
        en: "Supports live multi-dimensional filtering across Category, Season, and Gender",
      },
      {
        id: "Menampilkan metrik bisnis inti (nilai pembelian, rating ulasan, dan penggunaan diskon)",
        en: "Surfaces core business metrics including spend, review ratings, and discount adoption",
      },
    ],
  },
};
