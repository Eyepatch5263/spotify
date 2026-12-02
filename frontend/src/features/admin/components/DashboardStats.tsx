"use client";

import { Library, ListMusic, PlayCircle, Users2 } from "lucide-react";
import { useEffect, useState } from "react";
import StatsCard from "./StatsCard";
import { useMusicStore } from "@/stores/useMusicStore";

const DashboardStats = () => {
  const { stats, fetchStats } = useMusicStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void fetchStats().finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [fetchStats]);

  const statsData = [
    { icon: ListMusic, label: "Total songs", value: stats.totalSongs, bgColor: "bg-white/[0.04]", iconColor: "text-[var(--text-secondary)]" },
    { icon: Library, label: "Total albums", value: stats.totalAlbums, bgColor: "bg-white/[0.04]", iconColor: "text-[var(--text-secondary)]" },
    { icon: Users2, label: "Total artists", value: stats.totalArtist, bgColor: "bg-white/[0.04]", iconColor: "text-[var(--text-secondary)]" },
    { icon: PlayCircle, label: "Registered users", value: stats.totalUsers, bgColor: "bg-white/[0.04]", iconColor: "text-[var(--text-secondary)]" },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {loading ? Array.from({ length: 4 }).map((_, index) => <div key={index} className="skeleton-shimmer h-[94px] rounded-2xl" aria-hidden="true" />) : statsData.map((stat) => <StatsCard key={stat.label} {...stat} />)}
    </div>
  );
};

export default DashboardStats;
