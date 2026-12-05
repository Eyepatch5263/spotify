"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Disc3, MoveDownRight } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import TrackRow from "./TrackRow";
import { PlayButton } from "./PlayButton";

const FeaturedSection = () => {
  const { featuredLoading, featuredSong, featuredError, fecthFeaturedSong } = useMusicStore();
  const reduceMotion = useReducedMotion();
  const lead = featuredSong[0];
  const picks = featuredSong.slice(1, 4);

  if (featuredLoading && featuredSong.length === 0) {
    return <div className="feature-loading" role="status" aria-live="polite"><span className="loading-record" aria-hidden="true"><i /></span><span><strong>Opening the catalogue</strong><small>Loading music for this session…</small></span></div>;
  }

  return <section aria-label="A place to begin" className={`spotlight-section${lead ? " has-feature" : " is-empty"}`}>
    {featuredError && !lead && <div className="inline-error" role="alert"><span>This selection could not be loaded.</span><button type="button" onClick={() => void fecthFeaturedSong()}>Try again</button></div>}
    <motion.div className={`feature-hero${lead ? "" : " is-empty"}`} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.12 : 0.32, ease: "easeOut" }}>
      <div className="feature-copy">
        <p className="section-kicker">A place to begin <span aria-hidden="true">/</span> Soundroom</p>
        {lead ? <>
          <h2 className="feature-title">{lead.title}</h2>
          <p className="feature-intro">{lead.artist}<span className="feature-dot" aria-hidden="true"> / </span> A track from the shared catalog.</p>
          <div className="feature-current"><div className="feature-current-art"><img src={lead.imageUrl} alt="" /></div><div className="feature-current-meta"><span className="section-kicker">IN THE CATALOG</span><strong>{lead.title}</strong><small>{lead.artist}</small></div><PlayButton song={lead} placement="inline" /></div>
        </> : <>
          <h2 className="feature-title">A quieter place<br /><em>to find your next song.</em></h2>
          <p className="feature-intro">When music is available in the catalog, your next listen will start here. Browse the existing collection in the meantime.</p>
          <div className="empty-feature-actions"><a href="#listening-shelves" className="feature-explore-link">Browse the shelves <MoveDownRight aria-hidden="true" /></a><span className="empty-feature-note">Catalog content loads from your Soundroom server.</span></div>
        </>}
      </div>
      <div className={`feature-art-wrap${lead ? "" : " empty-art-wrap"}`} aria-hidden={!lead}>
        {lead ? <motion.img key={lead._id} src={lead.imageUrl} alt="" className="feature-cover" initial={reduceMotion ? false : { opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? .12 : .48, ease: "easeOut" }} /> : <div className="editorial-empty-art" aria-hidden="true"><Disc3 /><span>NO TRACK SELECTED</span></div>}
        <span className="art-caption">{lead ? "Catalog / now in focus" : "Soundroom / listening index"}</span>
      </div>
    </motion.div>
    {picks.length > 0 && <div className="featured-picks"><p className="section-kicker picks-heading">More from this selection</p><ol className="featured-pick-list">{picks.map((song, index) => <TrackRow key={song._id} song={song} index={index + 1} context="pick" />)}</ol></div>}
  </section>;
};

export default FeaturedSection;
