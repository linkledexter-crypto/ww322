import Link from "next/link";
import { tracks, artists, playlists } from "@/lib/data";
import TrackCard from "@/components/TrackCard";

export default function HomePage() {
  const fresh = tracks.slice(0, 6);
  const featuredArtists = artists.slice(0, 4);

  return (
    <div className="flex flex-col gap-12">
      <section className="glass rounded-2xl p-8 md:p-12 overflow-hidden relative">
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: "radial-gradient(60% 60% at 80% 20%, #a855f7 0%, transparent 60%), radial-gradient(40% 40% at 20% 80%, #22d3ee 0%, transparent 60%)" }}
        />
        <div className="relative max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-accent2 mb-3">
            Resonance · MVP
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Молодая музыка,<br/>пока её не нашли остальные.
          </h1>
          <p className="text-white/70 mb-6">
            Платформа для независимых артистов 16–25 лет. Слушай, поддерживай, делись — без алгоритмов мейджоров.
          </p>
          <div className="flex gap-3">
            <Link href="/discover" className="px-5 py-2.5 rounded-full bg-white text-bg font-semibold text-sm hover:scale-[1.02] transition">
              Открыть для себя
            </Link>
            <Link href="/upload" className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 transition">
              Я артист
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-xl font-semibold">Свежие треки</h2>
          <Link href="/discover" className="text-xs text-muted hover:text-white">
            смотреть все →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {fresh.map((t) => (
            <TrackCard key={t.id} track={t} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-xl font-semibold">Плейлисты команды</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {playlists.map((p) => (
            <div key={p.id} className="glass rounded-xl p-5 flex gap-4 items-center hover:bg-white/[0.03] transition">
              <div className="w-20 h-20 rounded-lg shrink-0" style={{ background: p.cover }} />
              <div className="min-w-0">
                <div className="font-semibold">{p.title}</div>
                <div className="text-xs text-muted mt-1">{p.description}</div>
                <div className="text-[11px] text-muted mt-2">{p.trackIds.length} треков</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-xl font-semibold">Артисты, на которых стоит подписаться</h2>
          <Link href="/artists" className="text-xs text-muted hover:text-white">
            все артисты →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredArtists.map((a) => (
            <Link key={a.id} href={`/artists/${a.id}`} className="glass rounded-xl p-4 hover:bg-white/[0.03] transition">
              <div className="aspect-square rounded-full mb-3" style={{ background: a.cover }} />
              <div className="font-semibold text-sm">{a.name}</div>
              <div className="text-xs text-muted">{a.city}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
