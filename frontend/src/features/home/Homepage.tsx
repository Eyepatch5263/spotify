"use client";
import { useAppAuth } from "@/providers/AuthProvider";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect } from "react";
import FeaturedSection from "./components/FeaturedSection";
import SectionGrid from "./components/SectionGrid";

const Homepage = () => {
  const { user } = useAppAuth();
  const {
    fetchMadeForYou,
    fetchTrendingSong,
    fecthFeaturedSong,
    isLoading,
    trendingSong,
    featuredSong,
    madeForYouSong,
  } = useMusicStore();
  const { intializeQueue } = usePlayerStore();

  useEffect(() => {
    void Promise.all([fetchMadeForYou(), fetchTrendingSong(), fecthFeaturedSong()]);
  }, [fecthFeaturedSong, fetchMadeForYou, fetchTrendingSong]);

  useEffect(() => {
    const queue = [...featuredSong, ...madeForYouSong, ...trendingSong];
    const uniqueQueue = [...new Map(queue.map((song) => [song._id, song])).values()];
    if (uniqueQueue.length) intializeQueue(uniqueQueue);
  }, [featuredSong, intializeQueue, madeForYouSong, trendingSong]);

  const greetingName = user?.firstName ? `, ${user.firstName}` : "";

  return (
    <div className="page-content home-page">
      <section className="welcome-row">
        <div>
          <p className="section-kicker">The listening index <span aria-hidden="true">/</span> New rotation</p>
          <h1 className="display-heading">Find your next repeat<span>{greetingName}</span>.</h1>
        </div>
        <p className="welcome-note">A fresh set of sounds, gathered for a good stretch of listening. Stay awhile.</p>
      </section>

      <FeaturedSection />
      <div className="home-shelves">
        <SectionGrid title="Made for you" songs={madeForYouSong} isLoading={isLoading && madeForYouSong.length === 0} />
        <SectionGrid title="Trending right now" songs={trendingSong} isLoading={isLoading && trendingSong.length === 0} />
      </div>
    </div>
  );
};

export default Homepage;
