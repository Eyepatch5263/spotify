"use client";

import type { ReactNode } from "react";
import Topbar from "@/components/Topbar";
import MobileNavigation from "@/components/MobileNavigation";
import AudioPlayer from "./components/AudioPlayer";
import PlaybackControl from "./components/PlaybackControl";
import NowPlayingScreen from "./components/NowPlayingScreen";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useLocalLibraryStore } from "@/stores/useLocalLibraryStore";
import { useEffect } from "react";

export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  const isNowPlayingOpen = usePlayerStore((state) => state.isNowPlayingOpen);
  useEffect(() => { useLocalLibraryStore.getState().hydrate(); }, []);

  return (
    <div className={`app-shell${isNowPlayingOpen ? " is-now-playing" : ""}`}>
      <AudioPlayer />
      <Topbar />
      <main className={`music-main${isNowPlayingOpen ? " is-now-playing" : ""}`} id="main-content" tabIndex={-1}>
        {isNowPlayingOpen ? <NowPlayingScreen /> : children}
      </main>
      <PlaybackControl />
      <MobileNavigation />
    </div>
  );
}
