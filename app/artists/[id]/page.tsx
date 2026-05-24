import { notFound } from "next/navigation";
import { getArtist, getTracksByArtist, artists, formatPlays } from "@/lib/data";
import TrackRow from "@/components/TrackRow";

export function generateStaticParams() {
  return artists.map((a) => ({ id: a.id }));
}

export default function ArtistPage({ params }: { params: { id: string } }) {
  const artist = getArtist(params.id);
  if (!artist) notFound();
  const artistTracks = getTracksByArtist(artist.id);

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col md:flex-row gap-6 items-start md:items-end">
        <div
          className="w-40 h-40 rounded-2xl shrink-0"
          style={{ background: artist.cover }}
        />
        <div>
          <div className="text-xs uppercase tracking-widest text-muted mb-2">
            Артист
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{artist.name}</h1>
          <p className="text-white/70 max-w-xl">{artist.bio}</p>
          <div className="text-xs text-muted mt-3">
            {artist.city} · {formatPlays(artist.followers)} подписчиков
          </div>
        </div>
      </header>

      <div className="flex gap-3">
        <button className="px-5 py-2.5 rounded-full bg-white text-bg font-semibold text-sm hover:scale-[1.02] transition">
          Подписаться
        </button>
        <button className="px-5 py-2.5 rounded-full border border-white/15 text-sm hover:bg-white/5 transition">
          Поделиться
        </button>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-4">Треки</h2>
        <div className="flex flex-col">
          {artistTracks.map((t, i) => (
            <TrackRow key={t.id} track={t} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
