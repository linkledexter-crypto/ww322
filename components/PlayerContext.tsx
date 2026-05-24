"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { Track } from "@/lib/data";

type PlayerState = {
  current: Track | null;
  isPlaying: boolean;
  play: (track: Track) => void;
  toggle: () => void;
};

const Ctx = createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function play(track: Track) {
    setCurrent(track);
    setIsPlaying(true);
  }

  function toggle() {
    if (!current) return;
    setIsPlaying((p) => !p);
  }

  return (
    <Ctx.Provider value={{ current, isPlaying, play, toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export function usePlayer() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePlayer must be used inside PlayerProvider");
  return v;
}
