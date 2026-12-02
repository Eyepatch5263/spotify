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
      <div className="admin-surface admin-access-denied">
        <div className="soft-panel access-panel">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-400/10 text-rose-300"><Music2 className="size-6" /></div>
          <p className="section-kicker mt-5 text-rose-300">Restricted area</p>
          <h1 className="mt-2 text-2xl font-bold text-white">Admin access only</h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">Your account doesn’t have catalog permissions. Head back to the listening room.</p>
          <Button asChild className="admin-primary-action mt-6"><Link href="/">Back to listening <ArrowUpRight className="ml-2 size-4" /></Link></Button>
        </div>
      </div>
    );
  }

  return (
    <main className="admin-surface">
      <div className="admin-layout">
        <Header />
        <div className="admin-intro">
          <div><p className="section-kicker">Catalog desk <span aria-hidden="true">/</span> Manage</p><h2 className="display-heading">Keep the collection in tune.</h2><p>Maintain the records, artwork, and track details that shape the listening library.</p></div>
          <div className="admin-live-note"><span />Changes update the live catalog</div>
        </div>
        <DashboardStats />
        <Tabs defaultValue="songs" className="admin-tabs-wrap">
          <TabsList className="admin-tabs">
            <TabsTrigger value="songs" className="admin-tab"><Music2 className="size-4" />Tracks</TabsTrigger>
            <TabsTrigger value="albums" className="admin-tab"><Album className="size-4" />Albums</TabsTrigger>
          </TabsList>
          <TabsContent value="songs" className="mt-0"><SongsTabContent /></TabsContent>
          <TabsContent value="albums" className="mt-0"><AlbumTabContent /></TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default AdminPage;
