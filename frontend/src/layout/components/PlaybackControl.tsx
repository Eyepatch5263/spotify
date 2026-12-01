"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
};

const PlaybackControl = () => {
  const { currentSong, isPlaying, togglePlay, playNextSong, playPreviousSong } = usePlayerStore();
  const [volume, setVolume] = useState(72);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = document.querySelector("audio");
    audioRef.current = audio;
    if (!audio) return;
    const updateTime = () => setCurrentTime(audio.currentTime || 0);
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("loadedmetadata", updateDuration);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("durationchange", updateDuration);
      audio.removeEventListener("loadedmetadata", updateDuration);
    };
  }, [currentSong]);

  const handleSeek = (value: number[]) => {
    const nextTime = value[0];
    setCurrentTime(nextTime);
    if (audioRef.current) audioRef.current.currentTime = nextTime;
  };

  const handleVolume = (value: number[]) => {
    const nextVolume = value[0];
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume / 100;
  };

  return (
    <footer className="player-bar" aria-label="Music player">
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:w-[28%] sm:flex-none">
        {currentSong ? (
          <>
            <img src={currentSong.imageUrl} alt={`${currentSong.title} cover`} className="size-11 shrink-0 rounded-xl object-cover sm:size-12" />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-zinc-100 sm:text-sm">{currentSong.title}</p>
              <p className="mt-0.5 truncate text-[10px] text-zinc-500 sm:text-xs">{currentSong.artist}</p>
            </div>
          </>
        ) : (
          <div className="hidden items-center gap-3 sm:flex">
            <div className="grid size-12 place-items-center rounded-xl bg-white/[0.04] text-zinc-600"><Volume2 className="size-4" /></div>
            <div><p className="text-xs font-semibold text-zinc-400">Nothing playing</p><p className="mt-0.5 text-[10px] text-zinc-600">Pick a track to start</p></div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-1 sm:max-w-[44%] sm:px-5">
        <div className="flex items-center gap-3 sm:gap-5">
          <Button size="icon" variant="ghost" aria-label="Previous track" className="size-8 text-zinc-500 hover:text-white" onClick={playPreviousSong} disabled={!currentSong}><SkipBack className="size-4" /></Button>
          <Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="size-9 rounded-full bg-emerald-300 text-[#08120b] hover:bg-emerald-200" onClick={togglePlay} disabled={!currentSong}>{isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}</Button>
          <Button size="icon" variant="ghost" aria-label="Next track" className="size-8 text-zinc-500 hover:text-white" onClick={playNextSong} disabled={!currentSong}><SkipForward className="size-4" /></Button>
        </div>
        <div className="hidden w-full items-center gap-2 sm:flex">
          <span className="w-8 text-right text-[10px] tabular-nums text-zinc-600">{formatTime(currentTime)}</span>
          <Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} className="flex-1" onValueChange={handleSeek} disabled={!currentSong} />
          <span className="w-8 text-[10px] tabular-nums text-zinc-600">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="hidden w-[28%] items-center justify-end gap-3 sm:flex">
        <Button size="icon" variant="ghost" aria-label={volume === 0 ? "Unmute" : "Mute"} className="size-8 text-zinc-500 hover:text-white" onClick={() => handleVolume([volume === 0 ? 72 : 0])}>{volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}</Button>
        <Slider aria-label="Volume" value={[volume]} max={100} step={1} className="w-24" onValueChange={handleVolume} />
      </div>
    </footer>
  );
};

export default PlaybackControl;
