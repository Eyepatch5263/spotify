"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Disc3 } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import TrackRow from "./TrackRow";
import { PlayButton } from "./PlayButton";

const FeaturedSection = () => {
  const { featuredLoading, featuredSong, featuredError, fecthFeaturedSong } = useMusicStore();
  const reduceMotion = useReducedMotion();
  const lead = featuredSong[0];
  const picks = featuredSong.slice(1, 4);

  if (featuredLoading && featuredSong.length === 0) {
    return (
      <div className="feature-loading" role="status" aria-live="polite">
        <span className="loading-record" aria-hidden="true"><i /></span>
        <span><strong>Tuning the room</strong><small>Finding the right first note…</small></span>
      </div>
    );
  }

  return (
    <section aria-label="Featured music" className={`spotlight-section${lead ? " has-feature" : " is-empty"}`}>
      {featuredError && !lead && (
        <div className="inline-error" role="alert">
          <span>Featured tracks could not be loaded.</span>
          <button type="button" onClick={() => void fecthFeaturedSong()}>Try again</button>
        </div>
      )}
      <motion.div
        className={`feature-hero${lead ? "" : " is-empty"}`}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="feature-copy">
          {lead ? (
            <>
              <p className="section-kicker">Featured today</p>
              <h2 className="feature-title">{lead.title}</h2>
              <p className="feature-intro">{lead.artist}</p>
              <div className="feature-current">
                <div className="feature-current-art"><img src={lead.imageUrl} alt={`${lead.title} cover`} /></div>
                <div className="feature-current-meta">
                  <span className="section-kicker">Featured track</span>
                  <strong>{lead.title}</strong>
                  <small>{lead.artist}</small>
                </div>
                <PlayButton song={lead} placement="inline" />
              </div>
            </>
          ) : (
            <>
              <div className="empty-feature-topline">
                <p className="section-kicker">The listening room <span aria-hidden="true">/</span> 001</p>
                <span className="room-status"><i aria-hidden="true" /> OPEN FOR DISCOVERY</span>
              </div>
              <h2 className="feature-title">The next song<br /><em>is yours to find.</em></h2>
              <p className="feature-intro">
                A quieter kind of listening starts here. Your catalog will take the lead; your people can join when you are ready.
              </p>
              <div className="empty-feature-actions">
                <a href="#listening-shelves" className="feature-explore-link">
                  Explore the room <ArrowDownRight aria-hidden="true" />
                </a>
                <span className="empty-feature-note">Music first. Everything else can wait.</span>
              </div>
            </>
          )}
        </div>

        <div className={`feature-art-wrap${lead ? "" : " empty-art-wrap"}`} aria-hidden={!lead}>
          {lead ? (
            <motion.img
              src={lead.imageUrl}
              alt=""
              className="feature-cover"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
            />
          ) : (
            <div className="empty-art-composition" aria-hidden="true">
              <span className="empty-art-orbit empty-art-orbit-one" />
              <span className="empty-art-orbit empty-art-orbit-two" />
              <div className="empty-art-record"><span className="empty-art-label"><Disc3 /></span></div>
              <div className="empty-art-card empty-art-card-back"><img src="/cover-images/3.jpg" alt="" /></div>
              <div className="empty-art-card empty-art-card-front"><img src="/cover-images/1.jpg" alt="" /></div>
              <div className="empty-art-caption"><span>Side A</span><span>Soundroom sessions</span></div>
            </div>
          )}
          <span className="art-caption">{lead ? "Soundroom selection" : "Room tone / 01"}</span>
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
