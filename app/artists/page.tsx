import Link from "next/link";
import { artists, formatPlays } from "@/lib/data";

export default function ArtistsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Артисты</h1>
        <p className="text-muted text-sm">
          {artists.length} молодых артистов на платформе. От Берлина до Тбилиси.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {artists.map((a) => (
          <Link
            key={a.id}
            href={`/artists/${a.id}`}
            className="glass rounded-xl p-5 hover:bg-white/[0.03] transition flex gap-4"
          >
            <div
              className="w-20 h-20 rounded-full shrink-0"
              style={{ background: a.cover }}
            />
            <div className="min-w-0">
              <div className="font-semibold">{a.name}</div>
              <div className="text-xs text-muted">{a.city}</div>
              <div className="text-xs text-muted mt-2">
                {formatPlays(a.followers)} подписчиков
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
