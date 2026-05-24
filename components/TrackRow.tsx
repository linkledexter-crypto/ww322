"use client";

import Link from "next/link";
import type { Track } from "@/lib/data";
import { formatPlays } from "@/lib/data";
import { usePlayer } from "./PlayerContext";

export default function TrackRow({ track, index }: { track: Track; index: number }) {
  const { play, current, isPlaying } = usePlayer();
  const active = current?.id === track.id;

  return (
    <button
      onClick={() => play(track)}
      className={`w-full grid grid-cols-[24px_48px_1fr_140px_60px] gap-3 items-center px-3 py-2 rounded-md text-left hover:bg-white/5 transition ${
        active ? "text-accent2" : ""
      }`}
    >
      <span className="text-xs text-muted">
        {active && isPlaying ? "♪" : index + 1}
      </span>
      <div
        className="w-10 h-10 rounded"
        style={{ background: track.cover }}
      />
      <div className="min-w-0">
        <div className="text-sm font-medium truncate">{track.title}</div>
        <Link
          href={`/artists/${track.artistId}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs text-muted hover:text-white truncate block"
        >
          {track.artist}
        </Link>
      </div>
      <div className="text-xs text-muted truncate">
        {formatPlays(track.plays)} прослушиваний
      </div>
      <div className="text-xs text-muted text-right">{track.duration}</div>
    </button>
  );
}
