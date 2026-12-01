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
  currentAlbum: Albums | null;
  madeForYouSong: Song[];
  trendingSong: Song[];
  featuredSong: Song[];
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

export const useMusicStore = create<MusicStore>((set) => ({
  albums: [],
  songs: [],
  isLoading: false,
  error: null,
  currentAlbum: null,
  madeForYouSong: [],
  trendingSong: [],
  featuredSong: [],
  stats: { totalSongs: 0, totalUsers: 0, totalAlbums: 0, totalArtist: 0 },
  fetchAlbums: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Albums[]>("/albums");
      set({ albums: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load albums") });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchAlbumById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Albums>(`/albums/${id}`);
      set({ currentAlbum: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load this album") });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchTrendingSong: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Song[]>("/songs/trending");
      set({ trendingSong: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load trending songs") });
    } finally {
      set({ isLoading: false });
    }
  },
  fecthFeaturedSong: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Song[]>("/songs/featured");
      set({ featuredSong: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load featured songs") });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchMadeForYou: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Song[]>("/songs/made-for-you");
      set({ madeForYouSong: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load recommendations") });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchSongs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Song[]>("/songs");
      set({ songs: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load songs") });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<Stats>("/stats");
      set({ stats: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load catalog statistics") });
    } finally {
      set({ isLoading: false });
    }
  },
  deleteSong: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await axiosInstance.delete(`/admin/songs/${id}`);
      set((state) => ({ songs: state.songs.filter((song) => song._id !== id) }));
      toast.success("Song deleted successfully");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Error deleting the song"));
    } finally {
      set({ isLoading: false });
    }
  },
  deleteAlbum: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await axiosInstance.delete(`/admin/albums/${id}`);
      set((state) => ({
        albums: state.albums.filter((album) => album._id !== id),
        songs: state.songs.map((song) => song.albumId === state.albums.find((album) => album._id === id)?.title ? { ...song, albumId: null } : song),
      }));
      toast.success("Album deleted successfully");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Error deleting the album"));
    } finally {
      set({ isLoading: false });
    }
  },
}));
