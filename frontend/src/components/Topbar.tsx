"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines, Library, MessageCircle, Music2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useMusicStore } from "@/stores/useMusicStore";
import { useAppAuth, AppAccountButton } from "@/providers/AuthProvider";
import SignInOauthButton from "./SignInOauthButton";
import ThemeToggle from "./ThemeToggle";

export default function Topbar() {
  const pathname = usePathname();
  const { isAdmin } = useAuthStore();
  const { enabled, isLoaded, user } = useAppAuth();
  const { albums, albumsLoading, albumsError, fetchAlbums } = useMusicStore();
  const [libraryOpen, setLibraryOpen] = useState(false);
  const inAlbum = pathname?.startsWith("/albums/") ?? false;

  useEffect(() => {
    void fetchAlbums();
  }, [fetchAlbums]);

  useEffect(() => {
    setLibraryOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!libraryOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLibraryOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [libraryOpen]);

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link href="/" className="brand-link" aria-label="Soundroom home">
          <span className="brand-mark" aria-hidden="true"><AudioLines /></span>
          <span className="brand-name">Soundroom</span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          <Link href="/" className="nav-link" data-active={pathname === "/"} aria-current={pathname === "/" ? "page" : undefined}>
            <Music2 aria-hidden="true" /><span>Listen</span>
          </Link>
          <button
            type="button"
            className="nav-link"
            data-active={libraryOpen || inAlbum}
            aria-expanded={libraryOpen}
            aria-controls="library-panel"
            onClick={() => setLibraryOpen((open) => !open)}
          >
            <Library aria-hidden="true" /><span>Collection</span>
          </button>
          {enabled && user && (
            <Link href="/chat" className="nav-link" data-active={pathname === "/chat"} aria-current={pathname === "/chat" ? "page" : undefined}>
              <MessageCircle aria-hidden="true" /><span>Conversations</span>
            </Link>
          )}
        </nav>

        <div className="header-actions">
          {isAdmin && <Link href="/admin" className="admin-shortcut">Studio</Link>}
          <ThemeToggle />
          {enabled && isLoaded && !user && <SignInOauthButton />}
          {enabled && user && <AppAccountButton />}
        </div>
      </div>

      {libraryOpen && (
        <>
          <button className="library-dismiss" type="button" aria-label="Close collection menu" onClick={() => setLibraryOpen(false)} />
          <section className="library-popover" id="library-panel" aria-label="Your album collection">
            <div className="library-popover-heading">
              <div>
                <span className="section-kicker">Album catalog</span>
                <h2>Browse albums</h2>
              </div>
              <span className="collection-count">{albums.length.toString().padStart(2, "0")}</span>
            </div>
            <div className="library-list">
              {albumsLoading && albums.length === 0 ? (
                <div className="library-empty">Loading your albums…</div>
              ) : albumsError ? <div className="library-empty" role="alert">{albumsError}</div> : albums.length ? albums.map((album) => (
                <Link href={`/albums/${album._id}`} key={album._id} className="library-item" onClick={() => setLibraryOpen(false)}>
                  <img src={album.imageUrl} alt={`${album.title} cover`} />
                  <span><strong>{album.title}</strong><small>{album.artist}</small></span>
                  <span className="library-item-arrow" aria-hidden="true">↗</span>
                </Link>
              )) : (
                <div className="library-empty">No albums are available in the catalog yet.</div>
              )}
            </div>
          </section>
        </>
      )}
    </header>
  );
}
