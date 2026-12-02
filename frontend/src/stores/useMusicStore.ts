import { axiosInstance } from "@/lib/axios";
import { getErrorMessage } from "@/lib/errors";
import type { Albums, Song, Stats } from "@/types";
import toast from "react-hot-toast";
import { create } from "zustand";

interface MusicStore {
  songs: Song[];
  albums: Albums[];
  isLoading: boolean;
  error: string | null;
  albumsLoading: boolean;
  albumsError: string | null;
  currentAlbum: Albums | null;
  currentAlbumLoading: boolean;
  currentAlbumError: string | null;
  songsLoading: boolean;
  songsError: string | null;
  statsLoading: boolean;
  statsError: string | null;
  madeForYouSong: Song[];
  madeForYouLoading: boolean;
  madeForYouError: string | null;
  trendingSong: Song[];
  trendingLoading: boolean;
  trendingError: string | null;
  featuredSong: Song[];
  featuredLoading: boolean;
  featuredError: string | null;
  stats: Stats;
  fetchAlbums: () => Promise<void>;
  fetchAlbumById: (id: string) => Promise<void>;
  fecthFeaturedSong: () => Promise<void>;
  fetchTrendingSong: () => Promise<void>;
  fetchMadeForYou: () => Promise<void>;
  fetchStats: () => Promise<void>;
  fetchSongs: () => Promise<void>;
  deleteSong: (id: string) => Promise<void>;
  deleteAlbum: (id: string) => Promise<void>;
}

let albumRequest = 0;

export const useMusicStore = create<MusicStore>((set, get) => ({
  albums: [], songs: [], isLoading: false, error: null,
  albumsLoading: false, albumsError: null,
  currentAlbum: null, currentAlbumLoading: false, currentAlbumError: null,
  songsLoading: false, songsError: null,
  statsLoading: false, statsError: null,
  madeForYouSong: [], madeForYouLoading: false, madeForYouError: null,
  trendingSong: [], trendingLoading: false, trendingError: null,
  featuredSong: [], featuredLoading: false, featuredError: null,
  stats: { totalSongs: 0, totalUsers: 0, totalAlbums: 0, totalArtist: 0 },
  fetchAlbums: async () => {
    set({ albumsLoading: true, albumsError: null, isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Albums[]>("/albums");
      set({ albums: response.data });
    } catch (error: unknown) {
      const message = getErrorMessage(error, "Unable to load albums");
      set({ albumsError: message, error: message });
    } finally { set({ albumsLoading: false, isLoading: false }); }
  },
  fetchAlbumById: async (id: string) => {
    const requestId = ++albumRequest;
    set({ currentAlbum: null, currentAlbumLoading: true, currentAlbumError: null, isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Albums>(`/albums/${id}`);
      if (requestId === albumRequest) set({ currentAlbum: response.data });
    } catch (error: unknown) {
      if (requestId === albumRequest) {
        const message = getErrorMessage(error, "Unable to load this album");
        set({ currentAlbumError: message, error: message });
      }
    } finally {
      if (requestId === albumRequest) set({ currentAlbumLoading: false, isLoading: false });
    }
  },
  fetchTrendingSong: async () => {
    set({ trendingLoading: true, trendingError: null, isLoading: true, error: null });
    try { const response = await axiosInstance.get<Song[]>("/songs/trending"); set({ trendingSong: response.data }); }
    catch (error: unknown) { const message = getErrorMessage(error, "Unable to load trending songs"); set({ trendingError: message, error: message }); }
    finally { set({ trendingLoading: false, isLoading: false }); }
  },
  fecthFeaturedSong: async () => {
    set({ featuredLoading: true, featuredError: null, isLoading: true, error: null });
    try { const response = await axiosInstance.get<Song[]>("/songs/featured"); set({ featuredSong: response.data }); }
    catch (error: unknown) { const message = getErrorMessage(error, "Unable to load featured songs"); set({ featuredError: message, error: message }); }
    finally { set({ featuredLoading: false, isLoading: false }); }
  },
  fetchMadeForYou: async () => {
    set({ madeForYouLoading: true, madeForYouError: null, isLoading: true, error: null });
    try { const response = await axiosInstance.get<Song[]>("/songs/made-for-you"); set({ madeForYouSong: response.data }); }
    catch (error: unknown) { const message = getErrorMessage(error, "Unable to load recommendations"); set({ madeForYouError: message, error: message }); }
    finally { set({ madeForYouLoading: false, isLoading: false }); }
  },
  fetchSongs: async () => {
    set({ songsLoading: true, songsError: null, isLoading: true, error: null });
    try { const response = await axiosInstance.get<Song[]>("/songs"); set({ songs: response.data }); }
    catch (error: unknown) { const message = getErrorMessage(error, "Unable to load songs"); set({ songsError: message, error: message }); }
    finally { set({ songsLoading: false, isLoading: false }); }
  },
  fetchStats: async () => {
    set({ statsLoading: true, statsError: null, isLoading: true, error: null });
    try { const response = await axiosInstance.get<Stats>("/stats"); set({ stats: response.data }); }
    catch (error: unknown) { const message = getErrorMessage(error, "Unable to load catalog statistics"); set({ statsError: message, error: message }); }
    finally { set({ statsLoading: false, isLoading: false }); }
  },
  deleteSong: async (id: string) => {
    try {
      await axiosInstance.delete(`/admin/songs/${id}`);
      set((state) => ({ songs: state.songs.filter((song) => song._id !== id) }));
      toast.success("Track removed from the catalog");
      await Promise.all([get().fetchStats()]);
    } catch (error: unknown) { toast.error(getErrorMessage(error, "Error deleting the song")); }
  },
  deleteAlbum: async (id: string) => {
    try {
      await axiosInstance.delete(`/admin/albums/${id}`);
      set((state) => ({
        albums: state.albums.filter((album) => album._id !== id),
        songs: state.songs.filter((song) => song.albumId !== id),
        currentAlbum: state.currentAlbum?._id === id ? null : state.currentAlbum,
      }));
      toast.success("Album and its associated tracks removed from the catalog");
      await Promise.all([get().fetchSongs(), get().fetchStats()]);
    } catch (error: unknown) { toast.error(getErrorMessage(error, "Error deleting the album")); }
  },
}));
