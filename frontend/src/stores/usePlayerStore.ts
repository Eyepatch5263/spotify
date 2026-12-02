import type { Song } from "@/types";
import { create } from "zustand";
import { useChatStore } from "./useChatStore";

interface PlayerStore {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  currentIndex: number;
  isNowPlayingOpen: boolean;
  closeNowPlaying: () => void;
  openNowPlaying: () => void;
  intializeQueue: (songs: Song[]) => void;
  playAlbum: (songs: Song[], startIndex: number) => void;
  setCurrentSong: (song: Song | null) => void;
  togglePlay: () => void;
  playNextSong: () => void;
  playPreviousSong: () => void;
}

const updateListeningActivity = (activity: string) => {
  const socket = useChatStore.getState().socket;
  const auth = socket.auth;
  if (typeof auth === "object" && auth !== null && "userId" in auth && typeof auth.userId === "string") {
    socket.emit("update_activity", { userId: auth.userId, activity });
  }
};

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,
  currentIndex: -1,
  isNowPlayingOpen: false,
  closeNowPlaying: () => set({ isNowPlayingOpen: false }),
  openNowPlaying: () => set({ isNowPlayingOpen: true }),
  intializeQueue: (songs: Song[]) => {
    set({
      queue: songs,
      currentSong: get().currentSong || songs[0],
      currentIndex: get().currentIndex === -1 ? 0 : get().currentIndex,
    });
  },
  playAlbum: (songs: Song[], startIndex = 0) => {
    if (songs.length === 0) return;
    const song = songs[startIndex];
    updateListeningActivity(`Playing ${song.title} by ${song.artist}`);
    set({ queue: songs, currentSong: song, currentIndex: startIndex, isPlaying: true, isNowPlayingOpen: true });
  },
  setCurrentSong: (song: Song | null) => {
    if (!song) return;
    updateListeningActivity(`Playing ${song.title} by ${song.artist}`);
    const songIndex = get().queue.findIndex((item) => item._id === song._id);
    set({ currentSong: song, currentIndex: songIndex !== -1 ? songIndex : get().currentIndex, isPlaying: true, isNowPlayingOpen: true });
  },
  togglePlay: () => {
    const willStartPlaying = !get().isPlaying;
    const currentSong = get().currentSong;
    updateListeningActivity(willStartPlaying && currentSong ? `Playing ${currentSong.title} by ${currentSong.artist}` : "Paused");
    set({ isPlaying: !get().isPlaying });
  },
  playNextSong: () => {
    const nextIndex = get().currentIndex + 1;
    if (nextIndex < get().queue.length) {
      const nextSong = get().queue[nextIndex];
      updateListeningActivity(`Playing ${nextSong.title} by ${nextSong.artist}`);
      set({ currentSong: nextSong, currentIndex: nextIndex, isPlaying: true, isNowPlayingOpen: true });
      return;
    }
    set({ isPlaying: false });
    updateListeningActivity("Paused");
  },
  playPreviousSong: () => {
    const previousIndex = get().currentIndex - 1;
    if (previousIndex >= 0) {
      const previousSong = get().queue[previousIndex];
      updateListeningActivity(`Playing ${previousSong.title} by ${previousSong.artist}`);
      set({ currentSong: previousSong, currentIndex: previousIndex, isPlaying: true, isNowPlayingOpen: true });
      return;
    }
    set({ isPlaying: false });
    updateListeningActivity("Paused");
  },
}));
