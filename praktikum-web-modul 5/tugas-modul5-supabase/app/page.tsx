import {
  createTask,
  deleteTask,
  getTasks,
  toggleTaskStatus,
  updateTask,
} from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const keyword = params.q?.trim() || "";
  const tasks = await getTasks(keyword);

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Daftar Tugas Kuliah
      </h1>

      <form action={createTask} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Tugas Baru</h2>
        <input
          name="title"
          placeholder="Nama tugas (misal: Laporan Modul 5)..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <input
          name="course"
          placeholder="Mata kuliah (misal: Praktikum Pemrograman Web)..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Tugas
        </button>
      </form>

      <form method="GET" className="flex gap-2">
        <input
          name="q"
          defaultValue={keyword}
          placeholder="Cari nama tugas atau mata kuliah..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white px-4 py-2 rounded text-sm"
        >
          Cari
        </button>
        {keyword && (
          <a
            href="/"
            className="border px-3 py-2 rounded text-sm flex items-center"
          >
            Reset
          </a>
        )}
      </form>

      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Tugas ({tasks.length})
          {keyword ? ` — hasil pencarian "${keyword}"` : ""}
        </h2>

        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500">
            Tidak ada tugas yang ditemukan.
          </p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="border p-4 rounded space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`px-2 py-0.5 rounded font-medium ${
                    task.isDone
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {task.isDone ? "Selesai" : "Belum Selesai"}
                </span>
                <span className="text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString("id-ID")}
                </span>
              </div>

              <form action={updateTask} className="space-y-2">
                <input type="hidden" name="id" value={task.id} />
                <input
                  name="title"
                  defaultValue={task.title}
                  className="w-full font-semibold border-b pb-1 text-sm"
                />
                <input
                  name="course"
                  defaultValue={task.course}
                  className="w-full text-sm border p-2 rounded"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              <div className="flex items-center gap-4 pt-1">
                <form action={toggleTaskStatus}>
                  <input type="hidden" name="id" value={task.id} />
                  <input
                    type="hidden"
                    name="isDone"
                    value={String(task.isDone)}
                  />
                  <button
                    type="submit"
                    className="text-xs bg-gray-200 px-3 py-1 rounded"
                  >
                    {task.isDone ? "Tandai Belum Selesai" : "Tandai Selesai"}
                  </button>
                </form>

                <form action={deleteTask}>
                  <input type="hidden" name="id" value={task.id} />
                  <button
                    type="submit"
                    className="text-red-600 text-xs underline"
                  >
                    Hapus Tugas
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
