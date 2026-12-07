import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  // Validasi notFound() jika ID resep tidak ditemukan (404)
  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep dari API publik DummyJSON.');
  }

  const resep = await res.json();

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/inspirasi"
          className="text-sm font-semibold text-stone-800 underline hover:text-stone-950"
        >
          &larr; Kembali ke Daftar Inspirasi
        </Link>
        <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-700">
          {resep.cuisine} &bull; {resep.difficulty}
        </span>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">{resep.name}</h1>
          <p className="mt-1 text-sm text-stone-600">
            Waktu Persiapan: {resep.prepTimeMinutes} menit | Waktu Masak:{' '}
            {resep.cookTimeMinutes} menit | Rating: {resep.rating} ({resep.reviewCount} ulasan)
          </p>
        </div>

        {/* Daftar Bahan (Ingredients) */}
        <div className="border-t border-stone-100 pt-4">
          <h2 className="text-base font-bold text-stone-900 mb-3">
            Daftar Bahan (Ingredients)
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
            {resep.ingredients?.map((bahan, index) => (
              <li key={index}>{bahan}</li>
            ))}
          </ul>
        </div>

        {/* Langkah Pembuatan (Instructions) */}
        {resep.instructions && (
          <div className="border-t border-stone-100 pt-4">
            <h2 className="text-base font-bold text-stone-900 mb-3">
              Langkah Pembuatan
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-stone-700">
              {resep.instructions.map((langkah, index) => (
                <li key={index}>{langkah}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}