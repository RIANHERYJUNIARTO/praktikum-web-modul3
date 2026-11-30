import Link from 'next/link';
import { daftarMobil } from '@/data/mobil';

export default function HomePage() {
  const unitUnggulan = daftarMobil.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-slate-950 p-8 text-white shadow-lg sm:p-10">
        <span className="inline-block rounded-full bg-red-600/20 px-3.5 py-1 text-xs font-semibold text-red-400">
          Private Hypercar &amp; Supercar Gallery
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
          Performa Tanpa Batas di Garasi Impianmu
        </h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Jelajahi kurasi hypercar dan supercar edisi terbatas dari Ferrari,
          Koenigsegg, Pagani, hingga McLaren lengkap dengan spesifikasi mesin dan
          estimasi harga.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/mobil"
            className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Jelajahi Showroom
          </Link>
          <Link
            href="/tentang"
            className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Layanan Konsultasi VIP
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Unit Sorotan Bulan Ini</h2>
          <Link
            href="/mobil"
            className="text-sm font-semibold text-red-600 hover:underline"
          >
            Lihat Semua Unit &rarr;
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {unitUnggulan.map((mobil) => (
            <Link
              key={mobil.id}
              href={`/mobil/${mobil.id}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-400 hover:shadow-md"
            >
              <div className="h-40 w-full overflow-hidden bg-slate-100">
                <img
                  src={mobil.gambar}
                  alt={mobil.nama}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase text-red-600">
                  {mobil.merek}
                </p>
                <h3 className="mt-0.5 font-bold text-slate-900 group-hover:text-red-600">
                  {mobil.nama}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {mobil.harga}
                </p>
                <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {mobil.tenaga} &middot; {mobil.topSpeed}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}