import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailKatalogPublikPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail unit dari API publik.');
  }

  const item = await res.json();

  return (
    <section className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Link
          href="/katalog-publik"
          className="text-sm font-semibold text-slate-700 underline hover:text-slate-950"
        >
          &larr; Kembali ke Katalog Publik
        </Link>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase text-amber-800">
          {item.brand || item.category}
        </span>
      </div>

      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex justify-center rounded-xl bg-slate-50 p-6">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="h-56 object-contain"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">{item.title}</h1>
            <span className="text-xl font-bold text-amber-600">
              ${item.price.toLocaleString('en-US')}
            </span>
          </div>
          <p className="text-sm text-slate-600">{item.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-sm">
          <div>
            <p className="text-xs text-slate-400">Rating</p>
            <p className="font-semibold text-slate-800">&#9733; {item.rating}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Ketersediaan</p>
            <p className="font-semibold text-slate-800">{item.stock} unit</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Garansi</p>
            <p className="font-semibold text-slate-800">{item.warrantyInformation || '-'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}