"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Disc3, Sparkles } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { PlayButton } from "./PlayButton";

const FeaturedSection = () => {
  const { isLoading, featuredSong, error } = useMusicStore();
  const reduceMotion = useReducedMotion();
  const lead = featuredSong[0];
  const picks = featuredSong.slice(1, 4);

  if (isLoading && featuredSong.length === 0) {
    return <div className="skeleton-shimmer mb-8 h-[245px] rounded-3xl sm:h-[300px]" aria-label="Loading featured music" />;
  }

  return (
    <section aria-label="Featured music">
      {error && <p className="mb-3 text-sm text-rose-300">Music picks are temporarily unavailable.</p>}
      <motion.div
        className="feature-hero"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="feature-copy">
          <div className="eyebrow mb-4 flex items-center gap-2"><Sparkles className="size-3.5" /> THE DAILY ROTATION</div>
          <h2 className="max-w-[560px] text-3xl font-extrabold leading-[1.04] tracking-[-.06em] text-white sm:text-5xl">
            {lead ? "A little closer to your next favorite." : "A soundtrack for whatever comes next."}
          </h2>
          <p className="mt-3 max-w-[430px] text-sm leading-relaxed text-zinc-300/80">
            {lead ? "A hand-picked front-row seat to tracks worth keeping on repeat." : "Once the library is connected, your featured songs will land right here."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {lead && <div className="relative h-12 w-12"><PlayButton song={lead} /></div>}
            <div className="min-w-0">
              <p className="text-xs font-bold text-white">{lead?.title ?? "The listening room"}</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">{lead?.artist ?? "Discover something new"}</p>
            </div>
            <span className="ml-auto hidden items-center gap-2 rounded-full border border-white/10 bg-black/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.11em] text-zinc-300 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-300" /> Curated for you
            </span>
          </div>
        </div>
        <div className="feature-cover-wrap" aria-hidden={!lead}>
          {lead ? (
            <motion.img
              src={lead.imageUrl}
              alt={`${lead.title} album artwork`}
              className="feature-cover"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ delay: 0.12, duration: 0.65, type: "spring", stiffness: 110, damping: 18 }}
            />
          ) : <div className="grid size-52 place-items-center rounded-3xl border border-white/10 bg-white/[0.035] text-emerald-200/70"><Disc3 className="size-20" strokeWidth={1} /></div>}
        </div>
      </motion.div>

      {picks.length > 0 && (
        <div className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3" aria-label="More featured picks">
          {picks.map((song, index) => (
            <motion.div
              key={song._id}
              className="music-card group flex min-w-0 items-center gap-3 p-2.5"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.06 }}
            >
              <img src={song.imageUrl} alt={`${song.title} cover`} className="size-12 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-zinc-100">{song.title}</p>
                <p className="mt-1 truncate text-[11px] text-zinc-500">{song.artist}</p>
              </div>
              <div className="relative mr-1 size-9 shrink-0"><PlayButton song={song} /></div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
