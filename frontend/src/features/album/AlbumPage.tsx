"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Pause, Play } from "lucide-react";
import { useEffect } from "react";

const AlbumPage = () => {
  const params = useParams<{ albumId: string }>();
  const albumId = params?.albumId;
  const { fetchAlbumById, currentAlbum, currentAlbumLoading, currentAlbumError } = useMusicStore();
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

  if (currentAlbumLoading && !currentAlbum) {
    return <div className="page-content album-page"><div className="skeleton-shimmer album-loading-cover" /><div className="skeleton-shimmer album-loading-line" /><div className="album-loading-rows">{Array.from({ length: 5 }).map((_, index) => <div key={index} className="skeleton-shimmer" />)}</div></div>;
  }
  if (currentAlbumError || !currentAlbum) return <div className="page-content album-page"><Link href="/" className="back-link"><ArrowLeft aria-hidden="true" /> Back to listening</Link><p role="alert" className="inline-error">{currentAlbumError || "This album could not be found."}</p></div>;

  return (
    <div className="page-content album-page">
      <Link href="/" className="back-link"><ArrowLeft aria-hidden="true" /> Back to albums</Link>
      <section className="album-overview">
        <div className="album-cover-stage">
          <img src={currentAlbum.imageUrl} alt={`${currentAlbum.title} cover`} />
          <span>Cover / {releaseDate || "Collection"}</span>
        </div>
        <div className="album-copy">
          <p className="section-kicker">Album <span aria-hidden="true">/</span> {releaseDate || "From your collection"}</p>
          <h1 className="display-heading">{currentAlbum.title}</h1>
          <p className="album-artist">{currentAlbum.artist}</p>
          <p className="album-facts">{songs.length} tracks <span aria-hidden="true">·</span> {currentAlbum.artist}</p>
          <Button aria-label={isThisAlbumPlaying && isPlaying ? "Pause album" : "Play album"} onClick={() => isThisAlbumPlaying ? togglePlay() : handlePlayAlbum()} className="album-play-button">
            {isThisAlbumPlaying && isPlaying ? <Pause className="size-4" fill="currentColor" /> : <Play className="size-4" fill="currentColor" />}
            {isThisAlbumPlaying && isPlaying ? "Pause record" : "Play record"}
          </Button>
        </div>
      </section>

      <section className="album-tracks" aria-label="Album tracks">
        <div className="album-track-heading"><span>Side / track</span><span>Title</span><span><Clock className="size-4" aria-label="Duration" /></span></div>
        <ol>
          {songs.map((song, index) => {
            const isCurrentSong = currentSong?._id === song._id;
            return (
              <li key={song._id}>
                <button type="button" onClick={() => handlePlayAlbum(index)} className="album-track-row" data-playing={isCurrentSong} aria-current={isCurrentSong ? "true" : undefined}>
                  <span className="track-number">{isCurrentSong && isPlaying ? <span className="playing-bars" aria-label="Now playing"><i /><i /><i /></span> : String(index + 1).padStart(2, "0")}</span>
                  <span className="album-track-meta">
                    <img src={song.imageUrl} alt="" />
                    <span><strong>{song.title}</strong><small>{song.artist}</small></span>
                  </span>
                  <time>{formatDuration(song.duration)}</time>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};

export default AlbumPage;
