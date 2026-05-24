"use client";

import Link from "next/link";
import type { Track } from "@/lib/data";
import { formatPlays } from "@/lib/data";
import { usePlayer } from "./PlayerContext";

export default function TrackCard({ track }: { track: Track }) {
  const { play, current, isPlaying } = usePlayer();
  const active = current?.id === track.id && isPlaying;

  return (
    <div className="group glass rounded-xl p-4 hover:bg-white/[0.03] transition flex flex-col gap-3">
      <div
        className="aspect-square rounded-lg relative overflow-hidden"
        style={{ background: track.cover }}
      >
        <button
          onClick={() => play(track)}
          aria-label={`Играть ${track.title}`}
          className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-white text-bg flex items-center justify-center font-bold opacity-0 group-hover:opacity-100 transition shadow-lg hover:scale-105"
        >
          {active ? "❚❚" : "▶"}
        </button>
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold truncate">{track.title}</div>
        <Link
          href={`/artists/${track.artistId}`}
          className="text-xs text-muted hover:text-white truncate block"
        >
          {track.artist}
        </Link>
      </div>
      <div className="flex justify-between text-[11px] text-muted">
        <span>{track.genre}</span>
        <span>{formatPlays(track.plays)} прослушиваний</span>
      </div>
    </div>
  );
}
