"use client";

import { ArrowRight } from "lucide-react";
import { Song } from "@/types";
import TrackRow from "./TrackRow";
import FeaturedGridSkeleton from "@/components/skeletons/FeaturedSkeleton";
import { useState } from "react";

type SectionGridProps = {
  title: string;
  songs: Song[];
  isLoading: boolean;
  error?: string | null;
  onRetry?: () => void;
};

const SectionGrid = ({ title, songs, isLoading, error, onRetry }: SectionGridProps) => {
  const [showAll, setShowAll] = useState(false);
  if (isLoading && songs.length === 0) return <section className="shelf-section" aria-busy="true"><FeaturedGridSkeleton /></section>;
  if (songs.length === 0) return <section className="shelf-section shelf-empty" aria-label={title}><div className="section-heading"><div><p className="section-kicker">Listening shelf</p><h2>{title}</h2></div></div><div className="shelf-empty-note"><span className="shelf-empty-index" aria-hidden="true">—</span><p role={error ? "alert" : "status"}>{error ? "This shelf could not be loaded." : "Nothing in the rotation yet. Your next repeat will find its place here."}</p>{error && onRetry && <button className="browse-toggle" type="button" onClick={onRetry}>Try again</button>}</div></section>;
  const visibleSongs = showAll ? songs : songs.slice(0, 5);

  return (
    <section className="shelf-section">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Listening shelf</p>
          <h2>{title}</h2>
        </div>
        {songs.length > 5 && <button type="button" onClick={() => setShowAll((value) => !value)} className="browse-toggle" aria-expanded={showAll}>
          {showAll ? "Show less" : "Browse all"} <ArrowRight className={`size-4 transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>}
      </div>
      <ol className="music-shelf" aria-label={`${title} tracks`}>
        {visibleSongs.map((song, index) => <TrackRow key={song._id} song={song} index={index} context="shelf" />)}
      </ol>
    </section>
  );
};

export default SectionGrid;
