"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useParams } from "next/navigation";
import { Clock, Pause, Play } from "lucide-react";
import { useEffect } from "react";

const AlbumPage = () => {
  const params = useParams<{ albumId: string }>();
  const albumId = params?.albumId;
  const { fetchAlbumById, currentAlbum, isLoading, error } = useMusicStore();
  const { currentSong, isPlaying, playAlbum, togglePlay } = usePlayerStore();
  const songs = currentAlbum?.songs ?? [];
  const isThisAlbumPlaying = songs.some((song) => song._id === currentSong?._id);

  useEffect(() => {
    if (albumId) void fetchAlbumById(albumId);
  }, [albumId, fetchAlbumById]);

  const handlePlayAlbum = (index = 0) => {
    if (songs.length) playAlbum(songs, index);
  };

  const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  const releaseDate = currentAlbum?.releaseYear || "";

  if (isLoading && !currentAlbum) {
    return <div className="flex h-full flex-col gap-5 p-6"><div className="skeleton-shimmer h-64 rounded-3xl" /><div className="skeleton-shimmer h-8 w-1/2 rounded-full" /><div className="space-y-3">{Array.from({ length: 5 }).map((_, index) => <div key={index} className="skeleton-shimmer h-14 rounded-xl" />)}</div></div>;
  }
  if (error || !currentAlbum) return <div className="p-8 text-sm text-zinc-400">This album could not be loaded.</div>;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ScrollArea className="surface-scroll">
        <div className="relative min-h-full overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_24%_0%,rgba(89,165,111,.25),transparent_62%)]" />
          <div className="relative z-[1] px-5 pb-8 pt-7 sm:px-9 sm:pt-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              <img src={currentAlbum.imageUrl} alt={`${currentAlbum.title} cover`} className="size-44 rounded-2xl object-cover shadow-[0_24px_70px_rgba(0,0,0,.45)] sm:size-56" />
              <div className="min-w-0 pb-1">
                <p className="eyebrow">ALBUM</p>
                <h1 className="mt-2 break-words text-4xl font-extrabold leading-[1.03] tracking-[-.06em] text-white sm:text-6xl">{currentAlbum.title}</h1>
                <p className="mt-3 text-sm font-semibold text-zinc-200">{currentAlbum.artist}</p>
                <p className="mt-1 text-xs text-zinc-500">{releaseDate} <span className="mx-1.5 text-zinc-700">•</span> {songs.length} tracks</p>
              </div>
            </div>

            <div className="my-7 flex items-center gap-4">
              <Button aria-label={isThisAlbumPlaying && isPlaying ? "Pause album" : "Play album"} onClick={() => isThisAlbumPlaying ? togglePlay() : handlePlayAlbum()} className="grid size-14 place-items-center rounded-full bg-emerald-300 text-[#08120b] shadow-[0_12px_30px_rgba(113,228,162,.18)] transition hover:scale-105 hover:bg-emerald-200">
                {isThisAlbumPlaying && isPlaying ? <Pause className="size-5" fill="currentColor" /> : <Play className="ml-1 size-5" fill="currentColor" />}
              </Button>
              <div><p className="text-xs font-semibold text-zinc-200">Play the whole record</p><p className="mt-1 text-[11px] text-zinc-500">{songs.length} tracks · from your collection</p></div>
            </div>

            <div className="mb-2 grid grid-cols-[32px_minmax(0,1fr)_90px] gap-3 border-b border-white/[0.07] px-3 pb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-600 sm:grid-cols-[36px_minmax(0,1fr)_140px_55px]">
              <span>#</span><span>Track</span><span className="hidden sm:block">Added</span><span className="flex justify-end"><Clock className="size-3.5" /></span>
            </div>
            <div className="space-y-1">
              {songs.map((song, index) => {
                const isCurrentSong = currentSong?._id === song._id;
                return (
                  <button key={song._id} type="button" onClick={() => handlePlayAlbum(index)} className="group grid w-full grid-cols-[32px_minmax(0,1fr)_90px] items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/[0.045] sm:grid-cols-[36px_minmax(0,1fr)_140px_55px]">
                    <span className={`grid size-7 place-items-center text-xs tabular-nums ${isCurrentSong ? "text-emerald-300" : "text-zinc-600 group-hover:text-white"}`}>{isCurrentSong && isPlaying ? <span className="flex h-4 items-end gap-[2px]"><i className="equalizer-bar" /><i className="equalizer-bar" /><i className="equalizer-bar" /></span> : <><span className="group-hover:hidden">{index + 1}</span><Play className="hidden size-3.5 group-hover:block" fill="currentColor" /></>}</span>
                    <span className="flex min-w-0 items-center gap-3">
                      <img src={song.imageUrl} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0"><span className={`block truncate text-xs font-semibold ${isCurrentSong ? "text-emerald-200" : "text-zinc-200"}`}>{song.title}</span><span className="mt-1 block truncate text-[11px] text-zinc-500">{song.artist}</span></span>
                    </span>
                    <span className="hidden truncate text-xs text-zinc-600 sm:block">{song.createdAt ? new Date(song.createdAt).toLocaleDateString() : "—"}</span>
                    <span className="text-right text-xs tabular-nums text-zinc-500">{formatDuration(song.duration)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default AlbumPage;
