import type { Song } from "@/types";
import { create } from "zustand";

const STORAGE_KEY = "soundroom-local-library-v1";
type LocalLibraryPayload = { savedAlbumIds: string[]; favoriteTracks: Song[]; recentTracks: Song[] };

interface LocalLibraryStore extends LocalLibraryPayload {
  hydrated: boolean;
  hydrate: () => void;
  toggleSavedAlbum: (albumId: string) => void;
  toggleFavoriteTrack: (song: Song) => void;
  recordListening: (song: Song) => void;
}

const writePayload = (payload: LocalLibraryPayload) => {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch { /* Browser storage may be unavailable or full. */ }
};

export const useLocalLibraryStore = create<LocalLibraryStore>((set, get) => ({
  savedAlbumIds: [],
  favoriteTracks: [],
  recentTracks: [],
  hydrated: false,
  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    try {
      const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}") as Partial<LocalLibraryPayload>;
      set({
        savedAlbumIds: Array.isArray(parsed.savedAlbumIds) ? parsed.savedAlbumIds.filter((id): id is string => typeof id === "string") : [],
        favoriteTracks: Array.isArray(parsed.favoriteTracks) ? parsed.favoriteTracks.filter((song): song is Song => Boolean(song && typeof song._id === "string" && typeof song.title === "string")) : [],
        recentTracks: Array.isArray(parsed.recentTracks) ? parsed.recentTracks.filter((song): song is Song => Boolean(song && typeof song._id === "string" && typeof song.title === "string")) : [],
        hydrated: true,
      });
    } catch { set({ hydrated: true }); }
  },
  toggleSavedAlbum: (albumId) => {
    const current = get().savedAlbumIds;
    const savedAlbumIds = current.includes(albumId) ? current.filter((id) => id !== albumId) : [...current, albumId];
    const next = { savedAlbumIds, favoriteTracks: get().favoriteTracks, recentTracks: get().recentTracks };
    set(next);
    writePayload(next);
  },
  toggleFavoriteTrack: (song) => {
    const current = get().favoriteTracks;
    const favoriteTracks = current.some((item) => item._id === song._id) ? current.filter((item) => item._id !== song._id) : [song, ...current].slice(0, 100);
    const next = { savedAlbumIds: get().savedAlbumIds, favoriteTracks, recentTracks: get().recentTracks };
    set(next);
    writePayload(next);
  },
  recordListening: (song) => {
    const recentTracks = [song, ...get().recentTracks.filter((item) => item._id !== song._id)].slice(0, 30);
    const next = { savedAlbumIds: get().savedAlbumIds, favoriteTracks: get().favoriteTracks, recentTracks };
    set(next);
    writePayload(next);
  },
}));
