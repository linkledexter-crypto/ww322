import { tracks } from "@/lib/data";
import TrackCard from "@/components/TrackCard";

export default function DiscoverPage() {
  const genres = Array.from(new Set(tracks.map((t) => t.genre)));

  return (
    <div className="flex flex-col gap-10">
      <header>
        <h1 className="text-3xl font-bold mb-2">Открыть</h1>
        <p className="text-muted text-sm">
          Все треки, загруженные артистами платформы за последние месяцы.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <span className="px-3 py-1 rounded-full text-xs bg-white text-bg font-semibold">все</span>
        {genres.map((g) => (
          <span key={g} className="px-3 py-1 rounded-full text-xs border border-white/10 text-white/70">
            {g}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {tracks.map((t) => (
          <TrackCard key={t.id} track={t} />
        ))}
      </div>
    </div>
  );
}
