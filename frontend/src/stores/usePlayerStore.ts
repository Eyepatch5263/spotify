import type { Song } from "@/types";
import { create } from "zustand";
import { useChatStore } from "./useChatStore";
import { useLocalLibraryStore } from "./useLocalLibraryStore";

type RepeatMode = "off" | "all" | "one";

interface PlayerStore {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  currentIndex: number;
  isNowPlayingOpen: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  shuffleActive: boolean;
  repeatMode: RepeatMode;
  shuffleHistory: string[];
  playbackError: string | null;
  audioElement: HTMLAudioElement | null;
  intializeQueue: (songs: Song[]) => void;
  playAlbum: (songs: Song[], startIndex: number) => void;
  playSongAtIndex: (index: number) => void;
  moveQueueItem: (from: number, to: number) => void;
  setCurrentSong: (song: Song | null) => void;
  togglePlay: () => void;
  playNextSong: () => void;
  playPreviousSong: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  openNowPlaying: () => void;
  closeNowPlaying: () => void;
  setCurrentTime: (seconds: number) => void;
  seekTo: (seconds: number) => void;
  setDuration: (seconds: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  toggleMute: () => void;
  setAudioElement: (audio: HTMLAudioElement | null) => void;
  setPlaybackError: (message: string | null) => void;
}

const updateListeningActivity = (activity: string) => {
  const socket = useChatStore.getState().socket;
  const auth = socket.auth;
  if (typeof auth === "object" && auth !== null && "userId" in auth && typeof auth.userId === "string") {
    socket.emit("update_activity", { userId: auth.userId, activity });
  }
};

const reportPlaying = (song: Song) => {
  useLocalLibraryStore.getState().recordListening(song);
  updateListeningActivity(`Playing ${song.title} by ${song.artist}`);
};

export const usePlayerStore = create<PlayerStore>((set, get) => {
  const playIndex = (index: number, extra: Partial<PlayerStore> = {}) => {
    const { queue } = get();
    const song = queue[index];
    if (!song) return;
    reportPlaying(song);
    set({
      ...extra,
      currentSong: song,
      currentIndex: index,
      isPlaying: true,
      currentTime: 0,
      duration: 0,
      playbackError: null,
    });
  };

  return {
    currentSong: null,
    queue: [],
    isPlaying: false,
    currentIndex: -1,
    isNowPlayingOpen: false,
    currentTime: 0,
    duration: 0,
    volume: 72,
    muted: false,
    shuffleActive: false,
    repeatMode: "off",
    shuffleHistory: [],
    playbackError: null,
    audioElement: null,

    intializeQueue: (songs) => {
      const unique = [...new Map(songs.map((song) => [song._id, song])).values()];
      if (!unique.length) return;
      const current = get().currentSong;
      if (!current) {
        set({ queue: unique, currentSong: unique[0], currentIndex: 0 });
        return;
      }
      const found = unique.findIndex((song) => song._id === current._id);
      const queue = found < 0 ? [current, ...unique] : unique;
      set({ queue, currentIndex: queue.findIndex((song) => song._id === current._id) });
    },

    playAlbum: (songs, startIndex = 0) => {
      if (!songs.length) return;
      const unique = [...new Map(songs.map((song) => [song._id, song])).values()];
      const index = Math.max(0, Math.min(startIndex, unique.length - 1));
      const song = unique[index];
      reportPlaying(song);
      set({ queue: unique, currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0, shuffleHistory: [], playbackError: null });
    },

    playSongAtIndex: (index) => playIndex(index, { shuffleHistory: [] }),

    moveQueueItem: (from, to) => {
      const { queue, currentSong } = get();
      if (from < 0 || to < 0 || from >= queue.length || to >= queue.length || from === to) return;
      const next = [...queue];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      set({ queue: next, currentIndex: currentSong ? next.findIndex((song) => song._id === currentSong._id) : -1 });
    },

    setCurrentSong: (song) => {
      if (!song) return;
      const { queue } = get();
      let index = queue.findIndex((item) => item._id === song._id);
      const nextQueue = index < 0 ? [song, ...queue] : queue;
      if (index < 0) index = 0;
      reportPlaying(song);
      set({ queue: nextQueue, currentSong: song, currentIndex: index, isPlaying: true, currentTime: 0, duration: 0, shuffleHistory: [], playbackError: null });
    },

    togglePlay: () => {
      const { currentSong, isPlaying } = get();
      if (!currentSong) return;
      updateListeningActivity(!isPlaying ? `Playing ${currentSong.title} by ${currentSong.artist}` : "Paused");
      set({ isPlaying: !isPlaying, playbackError: null });
    },

    playNextSong: () => {
      const { queue, currentIndex, currentSong, repeatMode, shuffleActive, shuffleHistory } = get();
      if (!currentSong || !queue.length) return;
      if (shuffleActive && queue.length > 1) {
        const candidates = queue.map((song, index) => ({ song, index })).filter(({ song }) => song._id !== currentSong._id);
        const next = candidates[Math.floor(Math.random() * candidates.length)];
        playIndex(next.index, { shuffleHistory: [...shuffleHistory, currentSong._id] });
        return;
      }
      if (currentIndex < queue.length - 1) {
        playIndex(currentIndex + 1, { shuffleHistory: [] });
      } else if (repeatMode === "all") {
        playIndex(0, { shuffleHistory: [] });
      } else {
        set({ isPlaying: false });
        updateListeningActivity("Paused");
      }
    },

    playPreviousSong: () => {
      const { queue, currentIndex, currentTime, currentSong, shuffleActive, shuffleHistory, repeatMode } = get();
      if (currentTime > 3) {
        get().seekTo(0);
        return;
      }
      if (shuffleActive && shuffleHistory.length) {
        const previousId = shuffleHistory[shuffleHistory.length - 1];
        const index = queue.findIndex((song) => song._id === previousId);
        if (index >= 0) {
          playIndex(index, { shuffleHistory: shuffleHistory.slice(0, -1) });
          return;
        }
      }
      if (currentIndex > 0) playIndex(currentIndex - 1, { shuffleHistory: [] });
      else if (repeatMode === "all" && queue.length > 1) playIndex(queue.length - 1, { shuffleHistory: [] });
      else get().seekTo(0);
      if (!currentSong) return;
    },

    toggleShuffle: () => set((state) => ({ shuffleActive: !state.shuffleActive, shuffleHistory: [] })),
    cycleRepeat: () => set((state) => ({ repeatMode: state.repeatMode === "off" ? "all" : state.repeatMode === "all" ? "one" : "off" })),
    openNowPlaying: () => set({ isNowPlayingOpen: true }),
    closeNowPlaying: () => set({ isNowPlayingOpen: false }),
    setCurrentTime: (seconds) => set({ currentTime: Math.max(0, Number.isFinite(seconds) ? seconds : 0) }),
    seekTo: (seconds) => {
      const time = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
      const audio = get().audioElement;
      if (audio && Number.isFinite(audio.duration)) audio.currentTime = Math.min(time, audio.duration);
      set({ currentTime: time });
    },
    setDuration: (seconds) => set({ duration: Math.max(0, Number.isFinite(seconds) ? seconds : 0) }),
    setVolume: (volume) => set({ volume: Math.max(0, Math.min(100, volume)), muted: volume <= 0 }),
    setMuted: (muted) => set({ muted }),
    toggleMute: () => set((state) => ({ muted: !state.muted, volume: state.volume > 0 ? state.volume : 72 })),
    setAudioElement: (audio) => set({ audioElement: audio }),
    setPlaybackError: (message) => set({ playbackError: message, ...(message ? { isPlaying: false } : {}) }),
  };
});
