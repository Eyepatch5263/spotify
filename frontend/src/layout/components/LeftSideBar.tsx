"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Disc3, Headphones, Home, Library, MessageCircle, Plus } from "lucide-react";
import { useEffect } from "react";
import PlaylistSkeleton from "@/components/skeletons/PlaylistSkeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAppAuth } from "@/providers/AuthProvider";
import { useMusicStore } from "@/stores/useMusicStore";

const LeftSideBar = () => {
  const pathname = usePathname();
  const { enabled, user } = useAppAuth();
  const { albums, isLoading, fetchAlbums } = useMusicStore();

  useEffect(() => {
    void fetchAlbums();
  }, [fetchAlbums]);

  return (
    <div className="flex h-full min-h-0 flex-col gap-2">
      <div className="sidebar-card flex items-center gap-3 px-3 py-3 sm:px-4">
        <div className="brand-disc grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_24px_rgba(99,126,255,.18)]">
          <Disc3 className="size-6" strokeWidth={1.7} />
        </div>
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-sm font-extrabold tracking-tight text-white">Soundroom</p>
          <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-zinc-500">listen together</p>
        </div>
      </div>

      <nav className="sidebar-card space-y-1 p-2" aria-label="Primary">
        <Link href="/" data-active={pathname === "/" || pathname?.startsWith("/albums/")} className="sidebar-link flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold" aria-current={pathname === "/" ? "page" : undefined}>
          <Home className="sidebar-icon size-5 shrink-0" />
          <span className="hidden sm:inline">Discover</span>
        </Link>
        {enabled && user && (
          <Link href="/chat" data-active={pathname === "/chat"} className="sidebar-link flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold" aria-current={pathname === "/chat" ? "page" : undefined}>
            <MessageCircle className="sidebar-icon size-5 shrink-0" />
            <span className="hidden sm:inline">Messages</span>
          </Link>
        )}
      </nav>

      <section className="sidebar-card flex min-h-0 flex-1 flex-col px-2 py-3 sm:px-3" aria-label="Your library">
        <div className="flex items-center justify-between px-2 pb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Library className="size-4 text-primary" />
            <span className="hidden sm:inline">Your library</span>
          </div>
          <span className="hidden text-[10px] uppercase tracking-[.12em] text-zinc-600 sm:inline">Albums</span>
        </div>
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-1">
            {isLoading ? <PlaylistSkeleton /> : albums.length > 0 ? albums.map((album) => (
              <Link href={`/albums/${album._id}`} key={album._id} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/[0.045]">
                <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                  <img src={album.imageUrl} alt={`${album.title} cover`} className="size-full object-cover transition duration-300 group-hover:scale-105" />
                </div>
                <div className="hidden min-w-0 flex-1 sm:block">
                  <p className="truncate text-xs font-semibold text-zinc-200 group-hover:text-white">{album.title}</p>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-500">{album.artist}</p>
                </div>
              </Link>
            )) : (
              <div className="px-2 py-5 text-center sm:text-left">
                <Headphones className="mx-auto mb-2 size-4 text-zinc-600 sm:mx-0" />
                <p className="hidden text-xs leading-relaxed text-zinc-500 sm:block">Albums you add will find a home here.</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="hidden border-t border-white/[0.06] px-2 pt-3 sm:block">
          <div className="flex items-center gap-2 text-[11px] text-zinc-500">
            <Plus className="size-3.5" />
            <span>Build your collection</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeftSideBar;
