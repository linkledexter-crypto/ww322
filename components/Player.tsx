"use client";

import { usePlayer } from "./PlayerContext";

export default function Player() {
  const { current, isPlaying, toggle } = usePlayer();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-md shrink-0"
          style={{ background: current?.cover ?? "linear-gradient(135deg,#1f1f29,#2a2a37)" }}
        />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">
            {current?.title ?? "Ничего не играет"}
          </div>
          <div className="text-xs text-muted truncate">
            {current?.artist ?? "выбери трек в каталоге →"}
          </div>
        </div>
        <button
          onClick={toggle}
          disabled={!current}
          className="w-11 h-11 rounded-full bg-white text-bg flex items-center justify-center text-lg font-bold disabled:opacity-30 hover:scale-105 transition"
          aria-label={isPlaying ? "Пауза" : "Играть"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
      </div>
      <div className="h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent2 transition-all"
          style={{ width: current ? (isPlaying ? "62%" : "12%") : "0%" }}
        />
      </div>
    </div>
  );
}
