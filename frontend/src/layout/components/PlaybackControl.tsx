"use client";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

const formatTime = (seconds: number) => !Number.isFinite(seconds) || seconds < 0 ? "0:00" : `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;

const PlaybackControl = () => {
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const duration = usePlayerStore((state) => state.duration);
  const volume = usePlayerStore((state) => state.volume);
  const muted = usePlayerStore((state) => state.muted);
  const playbackError = usePlayerStore((state) => state.playbackError);
  const seekTo = usePlayerStore((state) => state.seekTo);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleMute = usePlayerStore((state) => state.toggleMute);
  const togglePlay = usePlayerStore((state) => state.togglePlay);
  const playNextSong = usePlayerStore((state) => state.playNextSong);
  const playPreviousSong = usePlayerStore((state) => state.playPreviousSong);
  const openNowPlaying = usePlayerStore((state) => state.openNowPlaying);
  const [volumeOpen, setVolumeOpen] = useState(false);

  return <footer className="player-bar" aria-label="Music player">
    <button type="button" className="player-identity" onClick={openNowPlaying} aria-label={currentSong ? `Open now playing: ${currentSong.title} by ${currentSong.artist}` : "Open now playing"}>
      {currentSong ? <img src={currentSong.imageUrl} alt="" /> : <span className="player-placeholder"><Volume2 aria-hidden="true" /></span>}
      <span className="player-track-meta"><strong>{currentSong?.title ?? "Nothing playing"}</strong><small>{currentSong?.artist ?? "Choose a track to begin"}</small></span>
      <ArrowUpRight className="player-open-indicator" aria-hidden="true" />
    </button>
    <div className="player-center"><div className="player-controls">
      <Button size="icon" variant="ghost" aria-label="Previous track" className="transport-button" onClick={playPreviousSong} disabled={!currentSong}><SkipBack className="size-4" /></Button>
      <Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="transport-play" onClick={togglePlay} disabled={!currentSong}>{isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}</Button>
      <Button size="icon" variant="ghost" aria-label="Next track" className="transport-button" onClick={playNextSong} disabled={!currentSong}><SkipForward className="size-4" /></Button></div>
      <div className="player-progress"><span className="progress-time">{formatTime(currentTime)}</span><Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} className="progress-slider" onValueChange={(value) => seekTo(value[0])} disabled={!currentSong} /><span className="progress-time">{formatTime(duration)}</span></div>
      {playbackError && <p className="playback-error" role="status" aria-live="polite">{playbackError}</p>}
    </div>
    <div className="player-volume"><Button size="icon" variant="ghost" aria-label={muted ? "Unmute" : "Volume options"} aria-expanded={volumeOpen} aria-controls="volume-control" className="volume-button" onClick={() => muted ? toggleMute() : setVolumeOpen((open) => !open)}>{muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}</Button>
      <div id="volume-control" className="volume-slider-wrap" data-open={volumeOpen}><Slider aria-label="Volume" value={[muted ? 0 : volume]} max={100} step={1} className="volume-slider" onValueChange={(value) => setVolume(value[0])} /><span className="volume-value">{muted ? 0 : volume}%</span></div></div>
  </footer>;
};
export default PlaybackControl;
