"use client";
import { PlayButton } from "./PlayButton";
import { useLocalLibraryStore } from "@/stores/useLocalLibraryStore";

export default function RecentListeningSection() {
  const recentTracks = useLocalLibraryStore((state) => state.recentTracks);
  return <section className="recent-listening-section" aria-labelledby="recent-listening-title">
    <div className="section-heading"><div><p className="section-kicker">This device only</p><h2 id="recent-listening-title">Recently played</h2></div></div>
    {recentTracks.length ? <ol className="recent-listening-grid">{recentTracks.slice(0, 4).map((song, index) => <li key={song._id} className="recent-listening-item"><img src={song.imageUrl} alt="" loading="lazy" /><span className="recent-listening-meta"><strong>{song.title}</strong><small>{song.artist}</small></span><PlayButton song={song} placement="inline" /><span className="recent-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></li>)}</ol> : <p className="local-library-note">Your recent listens will appear here after you play a track. This history is stored in this browser only.</p>}
  </section>;
}
