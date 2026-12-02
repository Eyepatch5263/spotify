"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Disc3 } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { PlayButton } from "./PlayButton";

const FeaturedSection = () => {
  const { isLoading, featuredSong, error } = useMusicStore();
  const reduceMotion = useReducedMotion();
  const lead = featuredSong[0];
  const picks = featuredSong.slice(1, 4);

  if (isLoading && featuredSong.length === 0) {
    return <div className="skeleton-shimmer feature-loading" aria-label="Loading featured music" />;
  }

  return (
    <section aria-label="Featured music" className="spotlight-section">
      {error && <p className="inline-error">Music picks are temporarily unavailable.</p>}
      <motion.div
        className="feature-hero"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="feature-copy">
          <p className="section-kicker">Featured today <span aria-hidden="true">/</span> 01</p>
          <h2 className="feature-title">{lead ? "A little closer to your next favorite." : "A soundtrack for whatever comes next."}</h2>
          <p className="feature-intro">{lead ? "One good track can change the shape of an afternoon. Start here, then follow the feeling." : "When the catalog is connected, a new daily selection will take this place."}</p>

          <div className="feature-current">
            {lead ? (
              <>
                <div className="feature-current-art"><img src={lead.imageUrl} alt={`${lead.title} cover`} /></div>
                <div className="feature-current-meta">
                  <span className="section-kicker">On the shortlist</span>
                  <strong>{lead.title}</strong>
                  <small>{lead.artist}</small>
                </div>
                <PlayButton song={lead} placement="inline" />
              </>
            ) : (
              <div className="feature-empty-mark"><Disc3 aria-hidden="true" /><span>Your next favorite is waiting</span></div>
            )}
          </div>
        </div>

        <div className="feature-art-wrap" aria-hidden={!lead}>
          {lead ? (
            <motion.img
              src={lead.imageUrl}
              alt=""
              className="feature-cover"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
            />
          ) : <div className="feature-placeholder"><Disc3 aria-hidden="true" /></div>}
          <span className="art-caption">Soundroom selection</span>
        </div>
      </motion.div>

      {picks.length > 0 && (
        <div className="featured-picks" aria-label="More featured picks">
          <p className="section-kicker picks-heading">Continue exploring</p>
          {picks.map((song, index) => (
            <motion.div
              key={song._id}
              className="featured-pick"
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.24, delay: index * 0.045 }}
            >
              <span className="pick-number">{String(index + 2).padStart(2, "0")}</span>
              <img src={song.imageUrl} alt={`${song.title} cover`} loading="lazy" />
              <span className="pick-meta"><strong>{song.title}</strong><small>{song.artist}</small></span>
              <PlayButton song={song} placement="inline" />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
