import { tracks } from "@/lib/data";
import TrackRow from "@/components/TrackRow";

export default function LibraryPage() {
  const liked = tracks.slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Библиотека</h1>
        <p className="text-muted text-sm">
          Здесь будут собираться треки, которые ты лайкаешь и плейлисты, которые сохраняешь.
        </p>
      </header>

      <section className="glass rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-4">Понравившиеся треки</h2>
        <div className="flex flex-col">
          {liked.map((t, i) => (
            <TrackRow key={t.id} track={t} index={i} />
          ))}
        </div>
      </section>

      <section className="glass rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-4">Сохранённые плейлисты</h2>
        <p className="text-sm text-muted">
          Пока пусто. Зайди на главную и сохрани что-нибудь.
        </p>
      </section>
    </div>
  );
}
