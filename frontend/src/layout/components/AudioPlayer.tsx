"use client";

import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef } from "react";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const previousUrl = useRef<string | null>(null);
  const { isPlaying, currentSong, playNextSong } = usePlayerStore();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => playNextSong();
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [playNextSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (previousUrl.current !== currentSong.audioUrl) {
      audio.src = currentSong.audioUrl;
      audio.currentTime = 0;
      previousUrl.current = currentSong.audioUrl;
    }

    if (isPlaying) {
      void audio.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name !== "AbortError") {
          console.warn("Audio playback needs a user gesture or a valid audio URL.", error);
        }
      });
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying]);

  return <audio ref={audioRef} className="sr-only" preload="metadata" />;
};

export default AudioPlayer;
