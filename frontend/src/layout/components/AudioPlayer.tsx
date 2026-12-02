"use client";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef } from "react";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { isPlaying, currentSong, volume, muted, playNextSong, setCurrentTime, setDuration, setMuted, setVolume } = usePlayerStore();
  useEffect(() => {
    const audio = audioRef.current; if (!audio) return;
    const onEnded = () => playNextSong();
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onVolume = () => { setVolume(Math.round(audio.volume * 100)); setMuted(audio.muted); };
    audio.addEventListener("ended", onEnded); audio.addEventListener("timeupdate", onTime); audio.addEventListener("durationchange", onDuration); audio.addEventListener("loadedmetadata", onDuration); audio.addEventListener("volumechange", onVolume);
    return () => { audio.removeEventListener("ended", onEnded); audio.removeEventListener("timeupdate", onTime); audio.removeEventListener("durationchange", onDuration); audio.removeEventListener("loadedmetadata", onDuration); audio.removeEventListener("volumechange", onVolume); };
  }, [playNextSong, setCurrentTime, setDuration, setMuted, setVolume]);
  useEffect(() => { const audio = audioRef.current; if (!audio) return;
    if (!currentSong) { audio.pause(); audio.removeAttribute("src"); return; }
    if (audio.src !== currentSong.audioUrl) { audio.src = currentSong.audioUrl; audio.currentTime = 0; }
    audio.volume = volume / 100; audio.muted = muted;
    if (isPlaying) void audio.play().catch((error: unknown) => { if (error instanceof DOMException && error.name !== "AbortError") console.warn("Audio playback needs a user gesture or a valid audio URL.", error); }); else audio.pause();
  }, [currentSong, isPlaying, volume, muted]);
  return <audio ref={audioRef} className="sr-only" preload="metadata" />;
};
export default AudioPlayer;
