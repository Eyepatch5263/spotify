"use client";

import type { ReactNode } from "react";
import Topbar from "@/components/Topbar";
import AudioPlayer from "./components/AudioPlayer";
import PlaybackControl from "./components/PlaybackControl";
import NowPlayingScreen from "./components/NowPlayingScreen";
import { usePlayerStore } from "@/stores/usePlayerStore";

export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  const isNowPlayingOpen = usePlayerStore((state) => state.isNowPlayingOpen);

  return (
    <div className="app-shell">
      <AudioPlayer />
      <Topbar />
      <main className={`music-main${isNowPlayingOpen ? " is-now-playing" : ""}`} id="main-content" tabIndex={-1}>
        {isNowPlayingOpen ? <NowPlayingScreen /> : children}
      </main>
      <PlaybackControl />
    </div>
  );
}
