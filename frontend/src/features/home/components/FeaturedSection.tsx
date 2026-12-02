"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Disc3 } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { PlayButton } from "./PlayButton";
import TrackRow from "./TrackRow";

const FeaturedSection = () => {
  const { featuredLoading, featuredSong, featuredError, fecthFeaturedSong } = useMusicStore();
  const reduceMotion = useReducedMotion();
  const lead = featuredSong[0];
  const picks = featuredSong.slice(1, 4);

  if (featuredLoading && featuredSong.length === 0) {
    return <div className="skeleton-shimmer feature-loading" role="status">Loading featured tracks…</div>;
  }

  return (
    <section aria-label="Featured music" className="spotlight-section">
      {featuredError && !lead && <div className="inline-error" role="alert"><span>Featured tracks could not be loaded.</span><button type="button" onClick={() => void fecthFeaturedSong()}>Try again</button></div>}
      <motion.div
        className={`feature-hero${lead ? "" : " is-empty"}`}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="feature-copy">
          <p className="section-kicker">Featured today</p>
          <h2 className="feature-title">{lead ? lead.title : featuredError ? "The feature is taking a pause." : "A soundtrack for whatever comes next."}</h2>
          <p className="feature-intro">{lead ? lead.artist : featuredError ? "The rest of your listening page is still here." : "A good place to begin, chosen from the tracks available now."}</p>

          <div className="feature-current">
            {lead ? (
              <>
                <div className="feature-current-art"><img src={lead.imageUrl} alt={`${lead.title} cover`} /></div>
                <div className="feature-current-meta">
                  <span className="section-kicker">Featured track</span>
                  <strong>{lead.title}</strong>
                  <small>{lead.artist}</small>
                </div>
                <PlayButton song={lead} placement="inline" />
              </>
            ) : (
              <div className="feature-empty-mark"><Disc3 aria-hidden="true" /><span>{featuredError ? "Try again in a moment" : "No featured tracks yet"}</span></div>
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
          <ol className="featured-pick-list">{picks.map((song, index) => <TrackRow key={song._id} song={song} index={index + 1} context="pick" />)}</ol>
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
