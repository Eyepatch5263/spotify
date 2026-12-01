"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Album, ArrowUpRight, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/stores/useAuthStore";
import { useMusicStore } from "@/stores/useMusicStore";
import Header from "./components/Header";
import DashboardStats from "./components/DashboardStats";
import SongsTabContent from "./components/SongsTabContent";
import AlbumTabContent from "./components/AlbumTabContent";

const AdminPage = () => {
  const { isAdmin, isLoading: authLoading } = useAuthStore();
  const { fetchAlbums, fetchSongs } = useMusicStore();

  useEffect(() => {
    if (isAdmin) {
      void fetchAlbums();
      void fetchSongs();
    }
  }, [fetchAlbums, fetchSongs, isAdmin]);

  if (authLoading) {
    return <div className="admin-surface grid place-items-center"><div className="skeleton-shimmer h-24 w-64 rounded-2xl" /></div>;
  }

  if (!isAdmin) {
    return (
      <div className="admin-surface grid min-h-screen place-items-center px-5">
        <div className="soft-panel max-w-md p-8 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-400/10 text-rose-300"><Music2 className="size-6" /></div>
          <p className="eyebrow mt-5 text-rose-300">RESTRICTED ROOM</p>
          <h1 className="mt-2 text-2xl font-extrabold text-white">Admin access only</h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">Your account doesn’t have catalog permissions. Head back to the listening room.</p>
          <Button asChild className="mt-6 rounded-full bg-emerald-300 text-[#08120b] hover:bg-emerald-200"><Link href="/">Back to listening <ArrowUpRight className="ml-2 size-4" /></Link></Button>
        </div>
      </div>
    );
  }

  return (
    <main className="admin-surface">
      <div className="mx-auto max-w-[1500px]">
        <Header />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><p className="eyebrow">CURATE THE CATALOG</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.055em] text-white sm:text-4xl">Your music, in one place.</h2><p className="mt-2 max-w-xl text-sm text-zinc-500">Keep the library tidy and make the next great listen easy to find.</p></div>
          <div className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-[11px] text-zinc-500 sm:flex"><span className="size-1.5 rounded-full bg-emerald-300" />Changes update the live catalog</div>
        </div>
        <DashboardStats />
        <Tabs defaultValue="songs" className="space-y-5">
          <TabsList className="h-auto gap-1 rounded-full border border-white/[0.07] bg-[#101411] p-1">
            <TabsTrigger value="songs" className="rounded-full px-4 py-2 text-xs data-[state=active]:bg-emerald-300 data-[state=active]:text-[#08120b]"><Music2 className="mr-2 size-4" />Tracks</TabsTrigger>
            <TabsTrigger value="albums" className="rounded-full px-4 py-2 text-xs data-[state=active]:bg-emerald-300 data-[state=active]:text-[#08120b]"><Album className="mr-2 size-4" />Albums</TabsTrigger>
          </TabsList>
          <TabsContent value="songs" className="mt-0"><SongsTabContent /></TabsContent>
          <TabsContent value="albums" className="mt-0"><AlbumTabContent /></TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default AdminPage;
