import Link from 'next/link';

export default async function KatalogPublikPage() {
  const res = await fetch('https://dummyjson.com/products/category/vehicle?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal memuat katalog unit kendaraan.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm border border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Katalog Unit Kendaraan</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Pilihan unit kendaraan terbaik lengkap dengan spesifikasi dan harga terbaru
          </p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          &larr; Kembali ke Beranda
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {daftarProduk.map((produk) => (
          <article
            key={produk.id}
            className="overflow-hidden rounded-xl bg-white shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition"
          >
            <div>
              <div className="h-44 w-full bg-slate-100 overflow-hidden">
                <img
                  src={produk.thumbnail}
                  alt={produk.title}
                  className="h-full w-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-amber-600 uppercase">
                    {produk.brand || 'Kendaraan'}
                  </span>
                  <span className="text-slate-500">★ {produk.rating}</span>
                </div>
                <h2 className="mt-1 text-base font-bold text-slate-900">{produk.title}</h2>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {produk.description}
                </p>
              </div>
            </div>

            <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-sm">
              <span className="font-bold text-slate-900">
                ${produk.price.toLocaleString('en-US')}
              </span>
              <span className="text-xs text-slate-500">Tersedia: {produk.stock} unit</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
