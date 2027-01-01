"use client";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 text-center">
        <h1 className="text-xl font-bold text-[#333333]">
          Terjadi kesalahan saat memuat halaman
        </h1>
        <p className="mt-2 text-sm text-[#475161]">
          Silakan muat ulang halaman ini untuk mencoba kembali.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-[10px] bg-[#364C84] px-5 text-sm font-semibold text-white hover:bg-[#283A68]"
        >
          Coba lagi
        </button>
      </div>
    </main>
  );
}
