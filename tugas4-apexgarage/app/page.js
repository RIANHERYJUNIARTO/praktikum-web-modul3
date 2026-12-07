import Link from 'next/link';
import { getSemuaGear } from '@/lib/gearStore';

export default function HomePage() {
  const daftarGear = getSemuaGear();
  const totalTersedia = daftarGear.filter((item) => item.tersedia).length;
  const totalHabis = daftarGear.length - totalTersedia;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-amber-500 p-8 text-white shadow-sm">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-amber-300">
            ApexGarage Riding Gear Store
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Perlengkapan Riding &amp; Aksesoris Touring Siap Pakai
          </h1>
          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
            Temukan helm, intercom, sarung tangan, hingga peralatan perawatan motor pilihan dengan stok yang selalu ter-update setiap hari.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/inventaris"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-sm hover:bg-amber-300 transition"
            >
              Kelola Etalase Gear &rarr;
            </Link>
            <Link
              href="/katalog-publik"
              className="rounded-lg border border-white/30 bg-zinc-900/70 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition"
            >
              Lihat Katalog Publik
            </Link>
          </div>
        </div>
      </section>

      {/* Ringkasan Statistik */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Total Produk Gear
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{daftarGear.length} Item</p>
          <p className="mt-1 text-xs text-slate-500">Tersedia di etalase toko</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Ready Stock
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">{totalTersedia} Item</p>
          <p className="mt-1 text-xs text-slate-500">Siap kirim hari ini</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Sold Out
          </p>
          <p className="mt-2 text-2xl font-bold text-rose-600">{totalHabis} Item</p>
          <p className="mt-1 text-xs text-slate-500">Menunggu restock gudang</p>
        </div>
      </section>

      {/* Galeri Card Produk Gear */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Koleksi Gear Pilihan</h2>
            <p className="text-sm text-slate-500">
              Produk perlengkapan berkendara terbaru dari etalase kami
            </p>
          </div>
          <Link
            href="/inventaris"
            className="text-sm font-semibold text-amber-600 hover:underline"
          >
            Kelola Semua Gear &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftarGear.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    className="h-full w-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-600">
                    <span className="uppercase">{item.kategori}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] ${
                        item.tersedia
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {item.tersedia ? 'Ready Stock' : 'Sold Out'}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{item.nama}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{item.deskripsi}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-4 py-3 flex items-center justify-between bg-slate-50/50">
                <span className="text-sm font-bold text-slate-900">{item.harga}</span>
                <span className="text-xs text-slate-500">Stok: {item.stok} pcs</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
