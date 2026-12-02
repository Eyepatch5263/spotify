"use client";

import type { ReactNode } from "react";
import Topbar from "@/components/Topbar";
import AudioPlayer from "./components/AudioPlayer";
import PlaybackControl from "./components/PlaybackControl";

export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="app-shell">
      <AudioPlayer />
      <Topbar />
      <PlaybackControl />
      <main className="music-main" id="main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
