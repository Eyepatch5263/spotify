"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, Grid2X2, Heart, List, Search, UserRound } from "lucide-react";
import type { Albums } from "@/types";
import { useMusicStore } from "@/stores/useMusicStore";
import { useLocalLibraryStore } from "@/stores/useLocalLibraryStore";
import TrackRow from "@/features/home/components/TrackRow";

type CollectionTab = "albums" | "favorites" | "artists" | "recent" | "history" | "playlists";
const tabs: { id: CollectionTab; label: string; available: boolean }[] = [
  { id: "albums", label: "All albums", available: true },
  { id: "favorites", label: "Favourites", available: true },
  { id: "artists", label: "Artists", available: true },
  { id: "recent", label: "Recently added", available: true },
  { id: "history", label: "Listening history", available: true },
  { id: "playlists", label: "Playlists", available: false },
];

function AlbumCard({ album, favorite, onToggle, listView = false }: { album: Albums; favorite: boolean; onToggle: () => void; listView?: boolean }) {
  return <article className={`collection-album${listView ? " is-list" : ""}`}>
    <Link href={`/albums/${album._id}`} className="collection-album-link" aria-label={`Open ${album.title} by ${album.artist}`}>
      <img src={album.imageUrl} alt={`${album.title} cover`} loading="lazy" />
      <span className="collection-album-copy"><strong>{album.title}</strong><small>{album.artist} <span aria-hidden="true">·</span> {album.releaseYear}</small></span>
    </Link>
    <button type="button" className={`collection-favorite${favorite ? " is-saved" : ""}`} onClick={onToggle} aria-label={`${favorite ? "Remove" : "Save"} ${album.title} ${favorite ? "from" : "to"} this-device collection`} aria-pressed={favorite} title="Saved on this device only"><Heart fill={favorite ? "currentColor" : "none"} aria-hidden="true" /></button>
  </article>;
}

export default function CollectionPage() {
  const { albums, albumsLoading, albumsError, fetchAlbums } = useMusicStore();
  const savedAlbumIds = useLocalLibraryStore((state) => state.savedAlbumIds);
  const favoriteTracks = useLocalLibraryStore((state) => state.favoriteTracks);
  const recentTracks = useLocalLibraryStore((state) => state.recentTracks);
  const toggleSavedAlbum = useLocalLibraryStore((state) => state.toggleSavedAlbum);
  const [tab, setTab] = useState<CollectionTab>("albums");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [listView, setListView] = useState(false);
  const [artistFilter, setArtistFilter] = useState("");

  useEffect(() => { void fetchAlbums(); }, [fetchAlbums]);
  const visibleAlbums = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let result = albums.filter((album) => `${album.title} ${album.artist} ${album.releaseYear}`.toLowerCase().includes(normalizedQuery));
    if (tab === "favorites") result = result.filter((album) => savedAlbumIds.includes(album._id));
    if (tab === "recent") result = [...result].sort((a, b) => new Date(b.createdAt || `${b.releaseYear}-01-01`).getTime() - new Date(a.createdAt || `${a.releaseYear}-01-01`).getTime());
    else result = [...result].sort((a, b) => sort === "title" ? a.title.localeCompare(b.title) : sort === "artist" ? a.artist.localeCompare(b.artist) : (b.releaseYear || 0) - (a.releaseYear || 0));
    if (artistFilter) result = result.filter((album) => album.artist === artistFilter);
    return result;
  }, [albums, artistFilter, query, savedAlbumIds, sort, tab]);
  const artists = useMemo(() => [...new Set([...albums.map((album) => album.artist), ...favoriteTracks.map((song) => song.artist)])].filter(Boolean).sort((a, b) => a.localeCompare(b)), [albums, favoriteTracks]);

  return <div className="page-content collection-page">
    <section className="page-intro-row"><div><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Your collection</p><h1 className="display-heading">A record archive,<br /><em>still in the making.</em></h1></div><p className="welcome-note">Browse the shared album catalog, and keep a small on-device selection of favourites and recent listens.</p></section>
    <p className="prototype-note"><span aria-hidden="true">●</span> Favourites and listening history are stored in this browser only. They do not sync to an account.</p>
    <div className="collection-toolbar">
      <div className="collection-tabs" role="group" aria-label="Collection views">{tabs.map((item) => <button key={item.id} type="button" aria-pressed={tab === item.id} onClick={() => { setTab(item.id); setArtistFilter(""); }} className="collection-tab" data-selected={tab === item.id}>{item.label}{item.id === "playlists" && <span className="soon-mark">—</span>}</button>)}</div>
      <div className="collection-controls"><label className="collection-search"><Search aria-hidden="true" /><span className="sr-only">Search collection</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an album or artist" /></label><label className="collection-sort"><ArrowDownUp aria-hidden="true" /><span className="sr-only">Sort albums</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Release year</option><option value="title">Title</option><option value="artist">Artist</option></select></label><div className="view-switch" aria-label="Album layout"><button type="button" onClick={() => setListView(false)} aria-label="Grid view" aria-pressed={!listView}><Grid2X2 aria-hidden="true" /></button><button type="button" onClick={() => setListView(true)} aria-label="List view" aria-pressed={listView}><List aria-hidden="true" /></button></div></div>
    </div>
    {artistFilter && <div className="active-filter">Artist: {artistFilter}<button type="button" onClick={() => setArtistFilter("")}>Clear</button></div>}
    {albumsLoading && albums.length === 0 && tab !== "history" && <p className="catalog-state" role="status">Loading albums from the catalog…</p>}
    {albumsError && albums.length === 0 && tab !== "history" && <div className="catalog-state" role="alert"><p>The catalog could not be loaded.</p><button type="button" onClick={() => void fetchAlbums()}>Try again</button></div>}
    {!albumsLoading && !albumsError && tab === "albums" && <section className="collection-section" aria-label="All albums"><div className="collection-section-heading"><span>{visibleAlbums.length.toString().padStart(2, "0")} RECORDS</span><span>SHARED CATALOG</span></div>{visibleAlbums.length ? <div className={`collection-album-grid${listView ? " is-list-view" : ""}`}>{visibleAlbums.map((album) => <AlbumCard key={album._id} album={album} favorite={savedAlbumIds.includes(album._id)} onToggle={() => toggleSavedAlbum(album._id)} listView={listView} />)}</div> : <p className="catalog-state">{query ? "No albums match that search." : "No albums are in the catalog yet."}</p>}</section>}
    {!albumsLoading && !albumsError && tab === "recent" && <section className="collection-section"><div className="collection-section-heading"><span>RECENTLY ADDED TO THE CATALOG</span><span>NEWEST FIRST</span></div>{visibleAlbums.length ? <div className={`collection-album-grid${listView ? " is-list-view" : ""}`}>{visibleAlbums.map((album) => <AlbumCard key={album._id} album={album} favorite={savedAlbumIds.includes(album._id)} onToggle={() => toggleSavedAlbum(album._id)} listView={listView} />)}</div> : <p className="catalog-state">No album additions are available yet.</p>}</section>}
    {!albumsLoading && tab === "favorites" && <section className="collection-section"><div className="collection-section-heading"><span>SAVED ON THIS DEVICE</span><span>LOCAL PROTOTYPE</span></div><h2 className="collection-subheading">Favourite albums</h2>{visibleAlbums.length ? <div className={`collection-album-grid${listView ? " is-list-view" : ""}`}>{visibleAlbums.map((album) => <AlbumCard key={album._id} album={album} favorite onToggle={() => toggleSavedAlbum(album._id)} listView={listView} />)}</div> : <p className="catalog-state">Save albums from the catalog with the heart button to see them here.</p>}<h2 className="collection-subheading">Favourite tracks</h2>{favoriteTracks.length ? <ol className="music-shelf">{favoriteTracks.filter((song) => `${song.title} ${song.artist}`.toLowerCase().includes(query.toLowerCase())).map((song, index) => <TrackRow key={song._id} song={song} index={index} context="shelf" />)}</ol> : <p className="catalog-state">Favourite tracks you mark in Listen or Discover will appear here. They remain on this device.</p>}</section>}
    {!albumsLoading && !albumsError && tab === "artists" && <section className="collection-section"><div className="collection-section-heading"><span>ARTISTS IN YOUR CATALOG</span><span>{artists.length.toString().padStart(2, "0")} NAMES</span></div>{artists.length ? <ul className="artist-index">{artists.filter((artist) => artist.toLowerCase().includes(query.toLowerCase())).map((artist, index) => <li key={artist}><button type="button" onClick={() => { setArtistFilter(artist); setTab("albums"); }}><span>{String(index + 1).padStart(2, "0")}</span><span className="artist-index-mark"><UserRound aria-hidden="true" /></span><strong>{artist}</strong><span className="artist-index-action">Browse albums ↗</span></button></li>)}</ul> : <p className="catalog-state">Artist names will appear when the album catalog is available.</p>}</section>}
    {tab === "history" && <section className="collection-section"><div className="collection-section-heading"><span>LISTENING HISTORY</span><span>THIS DEVICE ONLY</span></div>{recentTracks.length ? <ol className="music-shelf">{recentTracks.filter((song) => `${song.title} ${song.artist}`.toLowerCase().includes(query.toLowerCase())).map((song, index) => <TrackRow key={song._id} song={song} index={index} context="shelf" />)}</ol> : <p className="catalog-state">Tracks you play here will appear in this browser’s recent history.</p>}</section>}
    {tab === "playlists" && <section className="playlist-unavailable"><p className="section-kicker">CATALOG CAPABILITY NOT CONNECTED</p><h2>Playlists aren’t available yet.</h2><p>The current Soundroom backend has no playlist model or create/edit endpoints. This screen will be connected when that capability exists; no sample playlists are shown.</p></section>}
  </div>;
}
