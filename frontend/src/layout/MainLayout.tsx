"use client";

import type { ReactNode } from "react";
import LeftSideBar from "./components/LeftSideBar";
import FriendsActivity from "./components/FriendsActivity";
import AudioPlayer from "./components/AudioPlayer";
import PlaybackControl from "./components/PlaybackControl";

export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="app-shell">
      <AudioPlayer />
      <div className="app-frame">
        <aside className="left-rail" aria-label="Main navigation">
          <LeftSideBar />
        </aside>
        <main className="music-main">{children}</main>
        <aside className="activity-rail" aria-label="Friends listening activity">
          <FriendsActivity />
        </aside>
      </div>
      <PlaybackControl />
    </div>
  );
}
