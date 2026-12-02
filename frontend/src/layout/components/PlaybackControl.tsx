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
  const { currentSong, isPlaying, togglePlay, playNextSong, playPreviousSong, openNowPlaying } = usePlayerStore();
  const [volume, setVolume] = useState(72);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = document.querySelector("audio");
    audioRef.current = audio;
    if (!audio) return;
    audio.volume = volume / 100;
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
  }, [currentSong, volume]);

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
      <button type="button" className="player-identity" onClick={openNowPlaying} aria-label={currentSong ? `Open now playing: ${currentSong.title} by ${currentSong.artist}` : "Open now playing"}>
        {currentSong ? <img src={currentSong.imageUrl} alt="" /> : <span className="player-placeholder"><Volume2 aria-hidden="true" /></span>}
        <span className="player-track-meta">
          <strong>{currentSong?.title ?? "Nothing playing"}</strong>
          <small>{currentSong?.artist ?? "Choose a track to begin"}</small>
        </span>
      </button>

      <div className="player-center">
        <div className="player-controls">
          <Button size="icon" variant="ghost" aria-label="Previous track" className="transport-button" onClick={playPreviousSong} disabled={!currentSong}><SkipBack className="size-4" /></Button>
          <Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="transport-play" onClick={togglePlay} disabled={!currentSong}>{isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}</Button>
          <Button size="icon" variant="ghost" aria-label="Next track" className="transport-button" onClick={playNextSong} disabled={!currentSong}><SkipForward className="size-4" /></Button>
        </div>
        <div className="player-progress">
          <span className="progress-time">{formatTime(currentTime)}</span>
          <Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} className="progress-slider" onValueChange={handleSeek} disabled={!currentSong} />
          <span className="progress-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <Button size="icon" variant="ghost" aria-label={volume === 0 ? "Unmute" : "Volume options"} aria-expanded={volumeOpen} aria-controls="volume-control" className="volume-button" onClick={() => volume === 0 ? handleVolume([72]) : setVolumeOpen((open) => !open)}>
          {volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </Button>
        <div id="volume-control" className="volume-slider-wrap" data-open={volumeOpen}>
          <Slider aria-label="Volume" value={[volume]} max={100} step={1} className="volume-slider" onValueChange={handleVolume} />
          <span className="volume-value">{volume}%</span>
        </div>
      </div>
    </footer>
  );
};

export default PlaybackControl;
