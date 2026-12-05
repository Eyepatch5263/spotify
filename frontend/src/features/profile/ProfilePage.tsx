"use client";
import { useAppAuth, AppAccountButton } from "@/providers/AuthProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { useLocalLibraryStore } from "@/stores/useLocalLibraryStore";
import SignInOauthButton from "@/components/SignInOauthButton";
import { Moon, Sun, UserRound } from "lucide-react";

export default function ProfilePage() {
  const { enabled, isLoaded, user } = useAppAuth();
  const { theme, setTheme } = useTheme();
  const recentTracks = useLocalLibraryStore((state) => state.recentTracks);
  const favoriteTracks = useLocalLibraryStore((state) => state.favoriteTracks);
  const savedAlbumIds = useLocalLibraryStore((state) => state.savedAlbumIds);
  return <div className="page-content profile-page">
    <section className="page-intro-row"><div><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Profile</p><h1 className="display-heading">Your listening<br /><em>space.</em></h1></div><p className="welcome-note">Account access and appearance, with only the preferences Soundroom currently supports.</p></section>
    {!isLoaded && <p className="catalog-state" role="status">Loading your account…</p>}
    {enabled && isLoaded && !user && <section className="profile-account-card"><div className="profile-avatar-placeholder"><UserRound aria-hidden="true" /></div><div><p className="section-kicker">ACCOUNT</p><h2>Sign in to open your profile.</h2><p>Your existing Clerk account will manage profile details and security settings.</p></div><SignInOauthButton /></section>}
    {!enabled && <section className="profile-account-card"><div className="profile-avatar-placeholder"><UserRound aria-hidden="true" /></div><div><p className="section-kicker">GUEST LISTENING</p><h2>Account settings are not configured.</h2><p>Soundroom authentication is disabled in this environment. You can continue browsing and listening without signing in.</p></div></section>}
    {user && <section className="profile-account-card"><img className="profile-avatar" src={user.imageUrl} alt="" /><div><p className="section-kicker">LISTENER ACCOUNT</p><h2>{user.fullName}</h2><p>Profile details and security are managed by your existing Clerk account.</p></div><div className="profile-clerk-action"><AppAccountButton /><span>Account settings</span></div></section>}
    <section className="profile-settings"><div className="profile-setting-copy"><p className="section-kicker">APPEARANCE</p><h2>Choose your browsing tone.</h2><p>Now Playing keeps its focused dark environment. This setting controls the rest of the app.</p></div><div className="theme-choice" role="group" aria-label="Browsing appearance"><button type="button" onClick={() => setTheme("light")} aria-pressed={theme === "light"}><Sun aria-hidden="true" /> Editorial light</button><button type="button" onClick={() => setTheme("dark")} aria-pressed={theme === "dark"}><Moon aria-hidden="true" /> Dark</button></div></section>
    <section className="profile-local-stats"><div className="profile-setting-copy"><p className="section-kicker">ON THIS DEVICE</p><h2>Listening history</h2><p>This summary is saved in the current browser. Soundroom does not yet track account-level listening statistics.</p></div><div className="local-stat-grid"><div><strong>{recentTracks.length.toString().padStart(2, "0")}</strong><span>recent tracks</span></div><div><strong>{favoriteTracks.length.toString().padStart(2, "0")}</strong><span>favourite tracks</span></div><div><strong>{savedAlbumIds.length.toString().padStart(2, "0")}</strong><span>saved albums</span></div></div></section>
    <p className="profile-capability-note">Custom profile editing, account-level listening statistics, playlists, and cross-device collection sync are not available in the current backend.</p>
  </div>;
}
