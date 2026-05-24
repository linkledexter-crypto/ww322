import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Player from "@/components/Player";
import { PlayerProvider } from "@/components/PlayerContext";

export const metadata: Metadata = {
  title: "Resonance — youth music platform",
  description: "Открывай молодых артистов. Слушай, сохраняй, делись.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="font-sans">
        <PlayerProvider>
          <div className="min-h-screen flex flex-col">
            <div className="flex flex-1">
              <Sidebar />
              <main className="flex-1 p-6 md:p-10 pb-32 max-w-7xl mx-auto w-full">
                {children}
              </main>
            </div>
            <Player />
          </div>
        </PlayerProvider>
      </body>
    </html>
  );
}
