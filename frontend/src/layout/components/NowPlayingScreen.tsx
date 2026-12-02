"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { ArrowDown, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
};

export default function NowPlayingScreen() {
  const { currentSong, isPlaying, togglePlay, playNextSong, playPreviousSong, closeNowPlaying } = usePlayerStore();
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = document.querySelector("audio");
    if (!audio) return;
    const sync = () => setCurrentTime(audio.currentTime || 0);
    const syncDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    audio.addEventListener("timeupdate", sync);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    sync();
    syncDuration();
    return () => {
      audio.removeEventListener("timeupdate", sync);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
    };
  }, [currentSong]);

  const seek = (value: number[]) => {
    const audio = document.querySelector("audio");
    if (audio) audio.currentTime = value[0];
    setCurrentTime(value[0]);
  };

  if (!currentSong) return null;

  return (
    <section className="now-playing" aria-label="Now playing">
      <div className="now-playing-topline">
        <Button variant="ghost" className="now-playing-back" onClick={closeNowPlaying} aria-label="Back to browsing">
          <ArrowDown aria-hidden="true" /><span>Back to listening</span>
        </Button>
        <span className="now-playing-context">Now playing</span>
        <span className="now-playing-spacer" aria-hidden="true" />
      </div>

      <div className="now-playing-content">
        <div className="now-playing-artwork-wrap">
          <img className="now-playing-artwork" src={currentSong.imageUrl} alt={`${currentSong.title} album artwork`} />
        </div>
        <div className="now-playing-details">
          <div className="now-playing-track-row">
            <div className="now-playing-track-copy">
              <p className="now-playing-label">Track details</p>
              <h1>{currentSong.title}</h1>
              <p className="now-playing-artist">{currentSong.artist}</p>
            </div>
          </div>
          <div className="now-playing-timeline">
            <Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} onValueChange={seek} />
            <div className="now-playing-time-labels"><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div>
          </div>
          <div className="now-playing-transport">
            <Button variant="ghost" size="icon" aria-label={muted ? "Unmute" : "Mute"} className="now-playing-side-control" onClick={() => { const audio = document.querySelector("audio"); if (audio) audio.muted = !audio.muted; setMuted((value) => !value); }}>
              {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            </Button>
            <div className="now-playing-main-controls">
              <Button variant="ghost" size="icon" aria-label="Previous track" className="now-playing-skip" onClick={playPreviousSong}><SkipBack aria-hidden="true" /></Button>
              <Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="now-playing-play" onClick={togglePlay}>
                {isPlaying ? <Pause fill="currentColor" aria-hidden="true" /> : <Play fill="currentColor" aria-hidden="true" />}
              </Button>
              <Button variant="ghost" size="icon" aria-label="Next track" className="now-playing-skip" onClick={playNextSong}><SkipForward aria-hidden="true" /></Button>
            </div>
            <span className="now-playing-side-spacer" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className={`now-playing-ambient${isPlaying ? " is-active" : ""}`} aria-hidden="true" />
    </section>
  );
}
