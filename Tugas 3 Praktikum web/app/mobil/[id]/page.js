import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarMobil } from '@/data/mobil';
import TombolWishlist from '@/components/TombolWishlist';

export function generateStaticParams() {
  return daftarMobil.map((mobil) => ({ id: mobil.id }));
}

export default async function DetailMobilPage({ params }) {
  const { id } = await params;
  const mobil = daftarMobil.find((item) => item.id === id);

  if (!mobil) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/mobil"
        className="inline-block text-sm font-semibold text-slate-700 hover:underline"
      >
        &larr; Kembali ke Showroom
      </Link>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="h-64 w-full bg-slate-100 sm:h-80">
          <img
            src={mobil.gambar}
            alt={mobil.nama}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              {mobil.kategori}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                mobil.status === 'Tersedia'
                  ? 'bg-emerald-100 text-emerald-800'
                  : mobil.status === 'Unit Terbatas'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {mobil.status}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {mobil.nama}
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {mobil.merek} &middot; Tahun {mobil.tahun} &middot;{' '}
            <span className="font-bold text-red-600">{mobil.harga}</span>
          </p>

          <p className="mt-6 leading-relaxed text-slate-700">{mobil.deskripsi}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Konfigurasi Mesin</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{mobil.mesin}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Tenaga Maksimal</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{mobil.tenaga}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Kecepatan Puncak</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{mobil.topSpeed}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Akselerasi</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{mobil.akselerasi}</p>
            </div>
          </div>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <TombolWishlist namaMobil={mobil.nama} />
          </div>
        </div>
      </article>
    </div>
  );
}