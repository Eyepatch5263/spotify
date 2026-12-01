"use client";

import Topbar from "@/components/Topbar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAppAuth } from "@/providers/AuthProvider";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { axiosInstance } from "@/lib/axios";
import { useEffect, useRef } from "react";
import FeaturedSection from "./components/FeaturedSection";
import SectionGrid from "./components/SectionGrid";

const Homepage = () => {
  const { user } = useAppAuth();
  const syncedUserId = useRef<string | null>(null);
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
    if (!user || syncedUserId.current === user.id) return;
    syncedUserId.current = user.id;
    void axiosInstance.post("/auth/callback", {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
    }).catch((error: unknown) => console.error("Unable to sync listener profile", error));
  }, [user]);

  useEffect(() => {
    const queue = [...featuredSong, ...madeForYouSong, ...trendingSong];
    const uniqueQueue = [...new Map(queue.map((song) => [song._id, song])).values()];
    if (uniqueQueue.length) intializeQueue(uniqueQueue);
  }, [featuredSong, intializeQueue, madeForYouSong, trendingSong]);

  const greetingName = user?.firstName ? `, ${user.firstName}` : "";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Topbar />
      <ScrollArea className="surface-scroll">
        <div className="relative z-[1] p-4 sm:p-7">
          <div className="mb-5 mt-1 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
            <div>
              <p className="eyebrow">A GOOD DAY FOR GOOD MUSIC</p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-[-.055em] text-white sm:text-4xl">Find your next repeat<span className="text-emerald-300">{greetingName}</span>.</h1>
            </div>
            <p className="hidden max-w-[240px] text-right text-xs leading-relaxed text-zinc-500 sm:block">Fresh picks up front. Your people just a message away.</p>
          </div>

          <FeaturedSection />
          <div className="space-y-8 pb-8">
            <SectionGrid title="Made for you" songs={madeForYouSong} isLoading={isLoading && madeForYouSong.length === 0} />
            <SectionGrid title="Trending right now" songs={trendingSong} isLoading={isLoading && trendingSong.length === 0} />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default Homepage;
