"use client";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
const formatTime = (seconds: number) => !Number.isFinite(seconds) || seconds < 0 ? "0:00" : `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
const PlaybackControl = () => {
  const { currentSong, isPlaying, currentTime, duration, volume, muted, setCurrentTime, setVolume, toggleMute, togglePlay, playNextSong, playPreviousSong, openNowPlaying } = usePlayerStore();
  const [volumeOpen, setVolumeOpen] = useState(false);
  const seek = (value: number[]) => { const t = value[0]; setCurrentTime(t); const audio = document.querySelector("audio"); if (audio) audio.currentTime = t; };
  return <footer className="player-bar" aria-label="Music player">
    <button type="button" className="player-identity" onClick={openNowPlaying} aria-label={currentSong ? `Open now playing: ${currentSong.title} by ${currentSong.artist}` : "Open now playing"}>
      {currentSong ? <img src={currentSong.imageUrl} alt="" /> : <span className="player-placeholder"><Volume2 aria-hidden="true" /></span>}
      <span className="player-track-meta"><strong>{currentSong?.title ?? "Nothing playing"}</strong><small>{currentSong?.artist ?? "Choose a track to begin"}</small></span>
    </button>
    <div className="player-center"><div className="player-controls">
      <Button size="icon" variant="ghost" aria-label="Previous track" className="transport-button" onClick={playPreviousSong} disabled={!currentSong}><SkipBack className="size-4" /></Button>
      <Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="transport-play" onClick={togglePlay} disabled={!currentSong}>{isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}</Button>
      <Button size="icon" variant="ghost" aria-label="Next track" className="transport-button" onClick={playNextSong} disabled={!currentSong}><SkipForward className="size-4" /></Button></div>
      <div className="player-progress"><span className="progress-time">{formatTime(currentTime)}</span><Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} className="progress-slider" onValueChange={seek} disabled={!currentSong} /><span className="progress-time">{formatTime(duration)}</span></div>
    </div>
    <div className="player-volume"><Button size="icon" variant="ghost" aria-label={muted ? "Unmute" : "Volume options"} aria-expanded={volumeOpen} aria-controls="volume-control" className="volume-button" onClick={() => muted ? toggleMute() : setVolumeOpen((open) => !open)}>{muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}</Button>
      <div id="volume-control" className="volume-slider-wrap" data-open={volumeOpen}><Slider aria-label="Volume" value={[muted ? 0 : volume]} max={100} step={1} className="volume-slider" onValueChange={(v) => setVolume(v[0])} /><span className="volume-value">{muted ? 0 : volume}%</span></div></div>
  </footer>;
};
export default PlaybackControl;
