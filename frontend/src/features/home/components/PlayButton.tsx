"use client";

import { Button } from "@/components/ui/button";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Song } from "@/types";
import { Pause, Play } from "lucide-react";

export const PlayButton = ({ song, placement = "overlay" }: { song: Song; placement?: "overlay" | "inline" }) => {
  const { currentSong, isPlaying, setCurrentSong, togglePlay } = usePlayerStore();
  const isCurrentSong = currentSong?._id === song._id;

  const handlePlay = () => {
    if (isCurrentSong) togglePlay();
    else setCurrentSong(song);
  };

  return (
    <Button
      size="icon"
      aria-label={`${isCurrentSong && isPlaying ? "Pause" : "Play"} ${song.title}`}
      title={`${isCurrentSong && isPlaying ? "Pause" : "Play"} ${song.title}`}
      aria-pressed={isCurrentSong && isPlaying}
      data-playing={isCurrentSong && isPlaying}
      onClick={handlePlay}
      className={`play-fab ${placement === "inline" ? "play-fab-inline" : "play-fab-overlay"} ${isCurrentSong ? "is-current" : ""}`}
    >
      {isCurrentSong && isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}
    </Button>
  );
};
