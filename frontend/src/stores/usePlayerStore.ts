import type { Song } from "@/types";
import { create } from "zustand";
import { useChatStore } from "./useChatStore";

interface PlayerStore {
  currentSong: Song | null; queue: Song[]; isPlaying: boolean; currentIndex: number;
  isNowPlayingOpen: boolean; currentTime: number; duration: number; volume: number; muted: boolean;
  intializeQueue: (songs: Song[]) => void; playAlbum: (songs: Song[], startIndex: number) => void;
  setCurrentSong: (song: Song | null) => void; togglePlay: () => void; playNextSong: () => void; playPreviousSong: () => void;
  openNowPlaying: () => void; closeNowPlaying: () => void; setCurrentTime: (seconds: number) => void;
  setDuration: (seconds: number) => void; setVolume: (volume: number) => void; setMuted: (muted: boolean) => void; toggleMute: () => void;
}
const updateListeningActivity = (activity: string) => {
  const socket = useChatStore.getState().socket; const auth = socket.auth;
  if (typeof auth === "object" && auth !== null && "userId" in auth && typeof auth.userId === "string") socket.emit("update_activity", { userId: auth.userId, activity });
};
const reportPlaying = (song: Song) => updateListeningActivity(`Playing ${song.title} by ${song.artist}`);
export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentSong: null, queue: [], isPlaying: false, currentIndex: -1, isNowPlayingOpen: false,
  currentTime: 0, duration: 0, volume: 72, muted: false,
  intializeQueue: (songs) => {
    const unique = [...new Map(songs.map((song) => [song._id, song])).values()]; if (!unique.length) return;
    const current = get().currentSong;
    if (!current) { set({ queue: unique, currentSong: unique[0], currentIndex: 0 }); return; }
    const found = unique.findIndex((song) => song._id === current._id); const queue = found < 0 ? [current, ...unique] : unique;
    set({ queue, currentIndex: queue.findIndex((song) => song._id === current._id) });
  },
  playAlbum: (songs, startIndex = 0) => { if (!songs.length) return; const index = Math.max(0, Math.min(startIndex, songs.length - 1)); const song = songs[index]; reportPlaying(song); set({ queue: songs, currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0 }); },
  setCurrentSong: (song) => { if (!song) return; const queue = get().queue; let index = queue.findIndex((item) => item._id === song._id); const nextQueue = index < 0 ? [song, ...queue] : queue; if (index < 0) index = 0; reportPlaying(song); set({ queue: nextQueue, currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0 }); },
  togglePlay: () => { const { currentSong, isPlaying } = get(); if (!currentSong) return; updateListeningActivity(!isPlaying ? `Playing ${currentSong.title} by ${currentSong.artist}` : "Paused"); set({ isPlaying: !isPlaying }); },
  playNextSong: () => { const index = get().currentIndex + 1; if (index < get().queue.length) { const song = get().queue[index]; reportPlaying(song); set({ currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0 }); } else { set({ isPlaying: false }); updateListeningActivity("Paused"); } },
  playPreviousSong: () => { const index = get().currentIndex - 1; if (index >= 0) { const song = get().queue[index]; reportPlaying(song); set({ currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0 }); } else set({ currentTime: 0 }); },
  openNowPlaying: () => set({ isNowPlayingOpen: true }), closeNowPlaying: () => set({ isNowPlayingOpen: false }),
  setCurrentTime: (seconds) => set({ currentTime: Math.max(0, Number.isFinite(seconds) ? seconds : 0) }),
  setDuration: (seconds) => set({ duration: Math.max(0, Number.isFinite(seconds) ? seconds : 0) }),
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(100, volume)), muted: volume <= 0 }),
  setMuted: (muted) => set({ muted }), toggleMute: () => set((state) => ({ muted: !state.muted, volume: state.volume > 0 ? state.volume : 72 })),
}));
