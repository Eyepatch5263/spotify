"use client";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownUp, ArrowUp, ListMusic, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

type PlayerMode = "artwork" | "lyrics" | "queue";
const formatTime = (seconds: number) => !Number.isFinite(seconds) || seconds < 0 ? "0:00" : `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;

export default function NowPlayingScreen() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<PlayerMode>("artwork");
  const [immersive, setImmersive] = useState(false);
  const currentSong = usePlayerStore((state) => state.currentSong);
  const queue = usePlayerStore((state) => state.queue);
  const currentIndex = usePlayerStore((state) => state.currentIndex);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const duration = usePlayerStore((state) => state.duration);
  const volume = usePlayerStore((state) => state.volume);
  const muted = usePlayerStore((state) => state.muted);
  const shuffleActive = usePlayerStore((state) => state.shuffleActive);
  const repeatMode = usePlayerStore((state) => state.repeatMode);
  const playbackError = usePlayerStore((state) => state.playbackError);
  const togglePlay = usePlayerStore((state) => state.togglePlay);
  const playNextSong = usePlayerStore((state) => state.playNextSong);
  const playPreviousSong = usePlayerStore((state) => state.playPreviousSong);
  const closeNowPlaying = usePlayerStore((state) => state.closeNowPlaying);
  const seekTo = usePlayerStore((state) => state.seekTo);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleMute = usePlayerStore((state) => state.toggleMute);
  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);
  const cycleRepeat = usePlayerStore((state) => state.cycleRepeat);
  const playSongAtIndex = usePlayerStore((state) => state.playSongAtIndex);
  const moveQueueItem = usePlayerStore((state) => state.moveQueueItem);

  if (!currentSong) return <section className="now-playing now-playing-empty" aria-label="Now playing"><div className="now-playing-topline"><Button variant="ghost" className="now-playing-back" onClick={closeNowPlaying}><ArrowDown aria-hidden="true" /><span>Back to browsing</span></Button></div><div className="now-playing-empty-copy"><p className="section-kicker">Listening mode</p><h1>Choose a record to begin.</h1><p>Your listening session will appear here.</p></div></section>;

  return <section className={`now-playing${immersive ? " is-immersive" : ""}`} aria-label="Now playing">
    <div className="now-playing-topline">
      <Button variant="ghost" className="now-playing-back" onClick={closeNowPlaying} aria-label="Back to browsing"><ArrowDown aria-hidden="true" /><span>Back to browsing</span></Button>
      <span className="now-playing-context">NOW PLAYING <i aria-hidden="true" /></span>
      <Button variant="ghost" className="immersive-toggle" onClick={() => setImmersive((value) => !value)} aria-pressed={immersive}>{immersive ? "Exit immersive" : "Immersive"}</Button>
    </div>
    <div className="now-playing-content">
      <div className="now-playing-artwork-column">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img key={currentSong._id} className="now-playing-artwork" src={currentSong.imageUrl} alt={`${currentSong.title} album artwork`} initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }} transition={{ duration: reduceMotion ? 0.12 : 0.48, ease: "easeOut" }} />
        </AnimatePresence>
        <span className="now-playing-art-caption">SOUNDROOM / LISTENING SESSION</span>
      </div>
      <div className="now-playing-details">
        <div className="now-playing-track-row"><div className="now-playing-track-copy"><p className="now-playing-label">A record in focus</p><h1>{currentSong.title}</h1><p className="now-playing-artist">{currentSong.artist}</p></div></div>
        <div className="player-mode-tabs" role="tablist" aria-label="Player view">
          <button type="button" role="tab" aria-selected={mode === "artwork"} onClick={() => setMode("artwork")}><span>01</span> Artwork</button>
          <button type="button" role="tab" aria-selected={mode === "lyrics"} onClick={() => setMode("lyrics")}><span>02</span> Lyrics</button>
          <button type="button" role="tab" aria-selected={mode === "queue"} onClick={() => setMode("queue")}><span>03</span> Queue <small>{queue.length}</small></button>
        </div>
        {mode === "artwork" && <div className="player-mode-panel artwork-note"><p>One track, one room. Let the record take the space it needs.</p><span>Audio plays from this device.</span></div>}
        {mode === "lyrics" && <div className="player-mode-panel unavailable-panel" role="status"><span className="section-kicker">Synchronized lyrics</span><p>Lyrics aren’t available for this track yet.</p><small>Soundroom will show them here when lyric data is connected.</small></div>}
        {mode === "queue" && <div className="player-mode-panel queue-panel" role="tabpanel" aria-label="Playback queue">
          <div className="queue-panel-heading"><span className="section-kicker">UP NEXT</span><span>{queue.length} {queue.length === 1 ? "track" : "tracks"}</span></div>
          <ol>{queue.map((song, index) => <li key={`${song._id}-${index}`} data-current={index === currentIndex}>
            <button type="button" className="queue-track-select" onClick={() => playSongAtIndex(index)} aria-current={index === currentIndex ? "true" : undefined}>
              <img src={song.imageUrl} alt="" /><span><strong>{song.title}</strong><small>{song.artist}{index === currentIndex ? " · Playing" : ""}</small></span>
            </button>
            <span className="queue-move-actions"><Button variant="ghost" size="icon" aria-label={`Move ${song.title} up`} onClick={() => moveQueueItem(index, index - 1)} disabled={index === 0}><ArrowUp aria-hidden="true" /></Button><Button variant="ghost" size="icon" aria-label={`Move ${song.title} down`} onClick={() => moveQueueItem(index, index + 1)} disabled={index === queue.length - 1}><ArrowDownUp aria-hidden="true" /></Button></span>
          </li>)}</ol>
        </div>}
        <div className="now-playing-mobile-controls">
          <div className="now-playing-timeline"><Slider aria-label="Track progress" value={[currentTime]} max={duration || 100} step={1} onValueChange={(value) => seekTo(value[0])} /><div className="now-playing-time-labels"><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div></div>
          <div className="now-playing-transport"><Button variant="ghost" size="icon" aria-label={shuffleActive ? "Turn shuffle off" : "Turn shuffle on"} aria-pressed={shuffleActive} className={`player-mode-control${shuffleActive ? " is-selected" : ""}`} onClick={toggleShuffle}><ArrowDownUp aria-hidden="true" /></Button><div className="now-playing-main-controls"><Button variant="ghost" size="icon" aria-label="Previous track" className="now-playing-skip" onClick={playPreviousSong}><SkipBack aria-hidden="true" /></Button><Button size="icon" aria-label={isPlaying ? "Pause" : "Play"} className="now-playing-play" onClick={togglePlay}>{isPlaying ? <Pause fill="currentColor" aria-hidden="true" /> : <Play fill="currentColor" aria-hidden="true" />}</Button><Button variant="ghost" size="icon" aria-label="Next track" className="now-playing-skip" onClick={playNextSong}><SkipForward aria-hidden="true" /></Button></div><Button variant="ghost" size="icon" aria-label={`Repeat ${repeatMode}`} aria-pressed={repeatMode !== "off"} className={`player-mode-control${repeatMode !== "off" ? " is-selected" : ""}`} onClick={cycleRepeat}>{repeatMode === "one" ? <Repeat1 aria-hidden="true" /> : <Repeat aria-hidden="true" />}</Button></div>
          <div className="now-playing-volume"><Button variant="ghost" size="icon" aria-label={muted ? "Unmute" : "Mute"} onClick={toggleMute}>{muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}</Button><Slider aria-label="Volume" value={[muted ? 0 : volume]} max={100} step={1} onValueChange={(value) => setVolume(value[0])} /><span>{muted ? 0 : volume}%</span><Button variant="ghost" size="icon" aria-label="Open queue" aria-pressed={mode === "queue"} onClick={() => setMode("queue")}><ListMusic aria-hidden="true" /></Button></div>
          {playbackError && <p className="playback-error" role="status" aria-live="polite">{playbackError}</p>}
        </div>
      </div>
    </div>
    <div className={`now-playing-ambient${isPlaying ? " is-active" : ""}`} aria-hidden="true" />
  </section>;
}
