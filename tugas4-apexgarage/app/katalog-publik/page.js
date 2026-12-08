import Link from 'next/link';

export default async function KatalogPublikPage() {
  const res = await fetch('https://dummyjson.com/products/category/vehicle?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal memuat daftar unit kendaraan dari API publik.');
  }

  const data = await res.json();
  const daftarUnit = data.products || [];

  return (
    <section className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Katalog Unit Kendaraan</h1>
          <p className="mt-1 text-xs text-slate-500">
            Pilihan unit kendaraan terbaik lengkap dengan spesifikasi dan harga terbaru
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          &larr; Kembali ke Beranda
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {daftarUnit.map((item) => (
          <Link
            key={item.id}
            href={`/katalog-publik/${item.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-amber-400 hover:shadow-md"
          >
            <div>
              <div className="flex h-40 items-center justify-center rounded-xl bg-slate-50 p-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-32 object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                  {item.brand || 'Vehicle'}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  &#9733; {item.rating}
                </span>
              </div>

              <h2 className="mt-1 text-base font-bold text-slate-900 group-hover:text-amber-600">
                {item.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {item.description}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">
                  ${item.price.toLocaleString('en-US')}
                </span>
                <span className="text-[11px] text-slate-400">
                  Tersedia: {item.stock} unit
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-amber-600">
                Lihat Detail Unit &rarr;
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}