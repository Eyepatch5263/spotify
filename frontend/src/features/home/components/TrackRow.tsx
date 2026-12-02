"use client";

import type { Song } from "@/types";
import { PlayButton } from "./PlayButton";

type Props = { song: Song; index: number; context: "pick" | "shelf" };

const formatDuration = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "—:—";
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
};

export default function TrackRow({ song, index, context }: Props) {
  return (
    <li className={`soundroom-track-row ${context === "pick" ? "is-pick" : "is-shelf"}`}>
      <span className="soundroom-track-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <img src={song.imageUrl} alt="" loading="lazy" />
      <span className="soundroom-track-meta"><strong>{song.title}</strong><small>{song.artist}</small></span>
      <time className="soundroom-track-duration" dateTime={`PT${Math.max(0, Math.floor(song.duration || 0))}S`}>{formatDuration(song.duration)}</time>
      <PlayButton song={song} placement="inline" />
    </li>
  );
}
