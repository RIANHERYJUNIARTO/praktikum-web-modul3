export default function LoadingKatalogPublik() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Memuat referensi katalog dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-32 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
