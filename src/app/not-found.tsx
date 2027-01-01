import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 text-center">
        <p className="text-xs font-bold text-[#364C84]">404</p>
        <h1 className="mt-1 text-xl font-bold text-[#333333]">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-[#475161]">
          Tautan yang dibuka tidak tersedia di portofolio ini.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex min-h-[44px] items-center rounded-[10px] bg-[#364C84] px-5 text-sm font-semibold text-white hover:bg-[#283A68]"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
