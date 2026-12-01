"use client";

import { Button } from "@/components/ui/button";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Song } from "@/types";
import { Pause, Play } from "lucide-react";

export const PlayButton = ({ song }: { song: Song }) => {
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
      onClick={handlePlay}
      className={`play-fab absolute bottom-2 right-2 z-[2] size-10 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 ${isCurrentSong ? "translate-y-0 opacity-100" : ""}`}
    >
      {isCurrentSong && isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}
    </Button>
  );
};
