import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'ApexGarage - Toko Riding Gear & Aksesoris',
  description: 'Etalase perlengkapan riding, aksesoris motor, dan katalog produk',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-800 min-h-screen">
        <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-zinc-950 font-bold text-white text-sm">
                AG
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                ApexGarage
              </span>
            </Link>

            <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
              <Link href="/" className="hover:text-amber-600 transition">
                Beranda
              </Link>
              <Link href="/inventaris" className="hover:text-amber-600 transition">
                Etalase Gear
              </Link>
              <Link href="/katalog-publik" className="hover:text-amber-600 transition">
                Katalog Publik
              </Link>
              <Link
                href="/api/gear"
                target="_blank"
                className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition"
              >
                API JSON
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl w-full px-5 py-8">{children}</main>
      </body>
    </html>
  );
}
