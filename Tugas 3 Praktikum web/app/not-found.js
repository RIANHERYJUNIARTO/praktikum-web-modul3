import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
      <p className="text-5xl font-extrabold text-red-600">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">
        Unit atau Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Maaf, halaman yang kamu tuju tidak tersedia atau unit mobil tersebut
        tidak ada di katalog showroom kami.
      </p>
      <Link
        href="/mobil"
        className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
      >
        Kembali ke Showroom
      </Link>
    </div>
  );
}