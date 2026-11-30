import { daftarMobil } from '@/data/mobil';
import FilterMobil from '@/components/FilterMobil';

export default function ShowroomPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Showroom</h1>
      <p className="mt-1 text-sm text-slate-600">
        Filter berdasarkan kategori performa atau pilih unit untuk melihat detail
        mesin dan akselerasi.
      </p>

      <FilterMobil mobilList={daftarMobil} />
    </div>
  );
}