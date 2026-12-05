"use client";
import { useAppAuth } from "@/providers/AuthProvider";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect } from "react";
import FeaturedSection from "./components/FeaturedSection";
import SectionGrid from "./components/SectionGrid";
import RecentListeningSection from "./components/RecentListeningSection";

const Homepage = () => {
  const { user } = useAppAuth();
  const {
    fetchMadeForYou,
    fetchTrendingSong,
    fecthFeaturedSong,
    madeForYouLoading, madeForYouError, trendingLoading, trendingError,
    trendingSong,
    featuredSong,
    madeForYouSong,
  } = useMusicStore();
  const intializeQueue = usePlayerStore((state) => state.intializeQueue);

  useEffect(() => { void Promise.all([fetchMadeForYou(), fetchTrendingSong(), fecthFeaturedSong()]); }, [fecthFeaturedSong, fetchMadeForYou, fetchTrendingSong]);
  useEffect(() => {
    const queue = [...featuredSong, ...madeForYouSong, ...trendingSong];
    const uniqueQueue = [...new Map(queue.map((song) => [song._id, song])).values()];
    if (uniqueQueue.length) intializeQueue(uniqueQueue);
  }, [featuredSong, intializeQueue, madeForYouSong, trendingSong]);

  const greetingName = user?.firstName ? `, ${user.firstName}` : "";
  return <div className="page-content home-page">
    <section className="welcome-row"><div><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Listening, at your pace</p><h1 className="display-heading">Good music, room to breathe<span>{greetingName}</span>.</h1></div><p className="welcome-note">A considered space for albums, tracks, and the next thing you might want to hear.</p></section>
    <FeaturedSection />
    <RecentListeningSection />
    <div className="home-shelves" id="listening-shelves">
      <SectionGrid title="For your next listen" songs={madeForYouSong} isLoading={madeForYouLoading} error={madeForYouError} onRetry={fetchMadeForYou} />
      <SectionGrid title="More from the catalog" songs={trendingSong} isLoading={trendingLoading} error={trendingError} onRetry={fetchTrendingSong} />
    </div>
  </div>;
};
export default Homepage;
