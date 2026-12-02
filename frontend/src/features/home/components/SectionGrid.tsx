"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Song } from "@/types";
import { PlayButton } from "./PlayButton";
import FeaturedGridSkeleton from "@/components/skeletons/FeaturedSkeleton";
import { useState } from "react";

type SectionGridProps = {
  title: string;
  songs: Song[];
  isLoading: boolean;
};

const SectionGrid = ({ title, songs, isLoading }: SectionGridProps) => {
  const reduceMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  if (isLoading) return <FeaturedGridSkeleton />;
  if (songs.length === 0) return null;
  const visibleSongs = showAll ? songs : songs.slice(0, 5);

  return (
    <section className="shelf-section">
      <div className="section-heading">
        <div>
          <p className="section-kicker">A listening shelf</p>
          <h2>{title}</h2>
        </div>
        {songs.length > 5 && <button type="button" onClick={() => setShowAll((value) => !value)} className="browse-toggle" aria-expanded={showAll}>
          {showAll ? "Show less" : "Browse all"} <ArrowRight className={`size-4 transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>}
      </div>
      <ol className="music-shelf" aria-label={`${title} tracks`}>
        {visibleSongs.map((song, index) => (
          <motion.li
            key={song._id}
            className="shelf-track"
            initial={reduceMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: Math.min(index * 0.025, 0.15) }}
          >
            <span className="shelf-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <img className="shelf-cover" src={song.imageUrl} alt="" loading="lazy" />
            <span className="shelf-track-meta"><strong>{song.title}</strong><small>{song.artist}</small></span>
            <PlayButton song={song} placement="inline" />
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default SectionGrid;
