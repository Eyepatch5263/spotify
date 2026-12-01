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
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow mb-1">KEEP THE MOMENT GOING</p>
          <h2>{title}</h2>
        </div>
        {songs.length > 5 && <button type="button" onClick={() => setShowAll((value) => !value)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-zinc-500 transition hover:bg-white/[0.04] hover:text-white" aria-expanded={showAll}>
          {showAll ? "Show less" : "Browse all"} <ArrowRight className={`size-3.5 transition-transform ${showAll ? "rotate-180" : ""}`} />
        </button>}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visibleSongs.map((song, index) => (
          <motion.article
            key={song._id}
            className="music-card group p-2.5 sm:p-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.035 }}
          >
            <div className="relative mb-3">
              <div className="music-card-art shadow-lg shadow-black/20">
                <img src={song.imageUrl} alt={`${song.title} album artwork`} loading="lazy" />
              </div>
              <PlayButton song={song} />
            </div>
            <p className="truncate px-0.5 text-xs font-bold text-zinc-100 sm:text-sm">{song.title}</p>
            <p className="mt-1 truncate px-0.5 text-[11px] text-zinc-500">{song.artist}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default SectionGrid;
