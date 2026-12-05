"use client";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef } from "react";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const currentSong = usePlayerStore((state) => state.currentSong);
  const volume = usePlayerStore((state) => state.volume);
  const muted = usePlayerStore((state) => state.muted);
  const repeatMode = usePlayerStore((state) => state.repeatMode);
  const playNextSong = usePlayerStore((state) => state.playNextSong);
  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime);
  const setDuration = usePlayerStore((state) => state.setDuration);
  const setMuted = usePlayerStore((state) => state.setMuted);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const setAudioElement = usePlayerStore((state) => state.setAudioElement);
  const setPlaybackError = usePlayerStore((state) => state.setPlaybackError);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioElement(audio);
    const onEnded = () => playNextSong();
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onVolume = () => { setVolume(Math.round(audio.volume * 100)); setMuted(audio.muted); };
    const onError = () => setPlaybackError("This track’s audio file could not be loaded. Try another track.");
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("durationchange", onDuration);
    audio.addEventListener("loadedmetadata", onDuration);
    audio.addEventListener("volumechange", onVolume);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("durationchange", onDuration);
      audio.removeEventListener("loadedmetadata", onDuration);
      audio.removeEventListener("volumechange", onVolume);
      audio.removeEventListener("error", onError);
      setAudioElement(null);
    };
  }, [playNextSong, setAudioElement, setCurrentTime, setDuration, setMuted, setPlaybackError, setVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = repeatMode === "one";
  }, [repeatMode]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!currentSong) {
      audio.pause();
      audio.removeAttribute("src");
      return;
    }
    if (audio.src !== currentSong.audioUrl) {
      audio.src = currentSong.audioUrl;
      audio.currentTime = 0;
    }
    audio.volume = volume / 100;
    audio.muted = muted;
    if (isPlaying) {
      setPlaybackError(null);
      void audio.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setPlaybackError("Playback could not start. Check the audio source and try again.");
      });
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying, muted, setPlaybackError, volume]);

  return <audio ref={audioRef} className="sr-only" preload="metadata" />;
};
export default AudioPlayer;
