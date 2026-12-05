"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Disc3, Search, UserRound } from "lucide-react";
import { axiosInstance } from "@/lib/axios";
import type { Albums, CatalogSearchResult, SearchAlbum } from "@/types";
import { useMusicStore } from "@/stores/useMusicStore";
import TrackRow from "@/features/home/components/TrackRow";

type DiscoverAlbum = Pick<Albums, "_id" | "title" | "artist" | "imageUrl" | "releaseYear"> | SearchAlbum;

function DiscoverAlbumCard({ album, compact = false }: { album: DiscoverAlbum; compact?: boolean }) {
  return <article className={`discover-album${compact ? " is-compact" : ""}`}><Link href={`/albums/${album._id}`} className="discover-album-link"><img src={album.imageUrl} alt={`${album.title} cover`} loading="lazy" /><span><strong>{album.title}</strong><small>{album.artist} <i aria-hidden="true">/</i> {album.releaseYear}</small></span><ArrowRight aria-hidden="true" /></Link></article>;
}

export default function DiscoverPage() {
  const { albums, albumsLoading, albumsError, fetchAlbums } = useMusicStore();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<CatalogSearchResult | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const requestId = useRef(0);
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => { void fetchAlbums(); }, [fetchAlbums]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  useEffect(() => {
    const value = query.trim();
    const id = ++requestId.current;
    if (value.length < 2) { setResult(null); setSearchError(null); setSearchLoading(false); return; }
    setResult(null);
    setSearchLoading(true);
    setSearchError(null);
    const timer = window.setTimeout(() => {
      void axiosInstance.get<CatalogSearchResult>("/search", { params: { q: value } })
        .then((response) => { if (requestId.current === id) setResult(response.data); })
        .catch(() => { if (requestId.current === id) setSearchError("Search is temporarily unavailable. Try again in a moment."); })
        .finally(() => { if (requestId.current === id) setSearchLoading(false); });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [query]);
  const recentAlbums = useMemo(() => [...albums].sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0)).slice(0, 6), [albums]);
  const heroAlbum = recentAlbums[0];
  const searchActive = query.trim().length >= 2;

  return <div className="page-content discover-page">
    <section className="discover-intro"><div><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Discover</p><h1 className="display-heading">Find your next<br /><em>favourite sound.</em></h1><p className="discover-lede">A clear path through the music already in your Soundroom catalog.</p></div><div className="discover-index-stamp"><Disc3 aria-hidden="true" /><span>THE MUSIC INDEX<br />NO. 001</span></div></section>
    <form className="discover-search" role="search" onSubmit={(event) => event.preventDefault()}><Search aria-hidden="true" /><label htmlFor="catalog-search" className="sr-only">Search tracks, albums, and artists</label><input ref={searchInput} id="catalog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tracks, albums, artists" autoComplete="off" /><span>⌘ K</span></form>
    <p className="search-capability-note">Tracks, albums, and artist names are searchable. Playlists, genres, and curated collections are not yet part of the catalog.</p>
    {searchActive ? <section className="discover-results" aria-live="polite">
      <div className="discover-results-heading"><div><p className="section-kicker">CATALOG SEARCH</p><h2>{searchLoading ? "Searching…" : `Results for “${query.trim()}”`}</h2></div>{!searchLoading && result && <span>{result.songs.length + result.albums.length} matches</span>}</div>
      {searchError && <div className="catalog-state" role="alert">{searchError}<button type="button" onClick={() => setQuery((value) => `${value} `)}>Try again</button></div>}
      {searchLoading && !result && <p className="catalog-state" role="status">Searching tracks and albums…</p>}
      {!searchLoading && result && !result.songs.length && !result.albums.length && <p className="catalog-state" role="status">No tracks or albums match that search.</p>}
      {!!result?.songs.length && <div className="discover-result-group"><div className="discover-group-heading"><h3>Tracks</h3><span>{result.songs.length.toString().padStart(2, "0")}</span></div><ol className="music-shelf">{result.songs.map((song, index) => <TrackRow key={song._id} song={song} index={index} context="shelf" />)}</ol></div>}
      {!!result?.albums.length && <div className="discover-result-group"><div className="discover-group-heading"><h3>Albums</h3><span>{result.albums.length.toString().padStart(2, "0")}</span></div><div className="discover-album-grid">{result.albums.map((album) => <DiscoverAlbumCard key={album._id} album={album} compact />)}</div></div>}
      {!!result?.artists.length && <div className="discover-result-group"><div className="discover-group-heading"><h3>Artists</h3><span>{result.artists.length.toString().padStart(2, "0")}</span></div><ul className="discover-artists">{result.artists.map((artist) => <li key={artist}><UserRound aria-hidden="true" /><span>{artist}</span><small>Artist in the catalog</small></li>)}</ul></div>}
    </section> : <>
      {heroAlbum && <section className="discover-feature"><div className="discover-feature-copy"><p className="section-kicker">FROM THE SHARED CATALOG <span aria-hidden="true">/</span> {heroAlbum.releaseYear}</p><h2>{heroAlbum.title}</h2><p>{heroAlbum.artist}</p><Link href={`/albums/${heroAlbum._id}`} className="editorial-link">Explore this album <ArrowRight aria-hidden="true" /></Link></div><Link href={`/albums/${heroAlbum._id}`} className="discover-feature-art"><img src={heroAlbum.imageUrl} alt={`${heroAlbum.title} cover`} /><span>Album / {heroAlbum.releaseYear}</span></Link></section>}
      <section className="discover-catalog-section"><div className="discover-section-heading"><div><p className="section-kicker">CATALOG BY RELEASE YEAR</p><h2>Recently released</h2></div><Link href="/collection" className="editorial-link">All albums <ArrowRight aria-hidden="true" /></Link></div>
        {albumsLoading && albums.length === 0 && <p className="catalog-state" role="status">Loading albums…</p>}
        {albumsError && albums.length === 0 && <div className="catalog-state" role="alert">The catalog could not be loaded.<button type="button" onClick={() => void fetchAlbums()}>Try again</button></div>}
        {!albumsLoading && !albumsError && recentAlbums.length > 0 && <div className="discover-album-grid">{recentAlbums.map((album) => <DiscoverAlbumCard key={album._id} album={album} />)}</div>}
        {!albumsLoading && !albumsError && !recentAlbums.length && <p className="catalog-state">No albums are available in the catalog yet.</p>}
      </section>
      <section className="discover-not-connected"><div><p className="section-kicker">THE NEXT LAYER</p><h2>Curated collections are not connected yet.</h2><p>The current catalog contains tracks and albums, but has no playlist, genre, or editorial-collection data. Soundroom does not show invented search results.</p></div><span>EDITORIAL<br />INDEX / PENDING</span></section>
    </>}
  </div>;
}
