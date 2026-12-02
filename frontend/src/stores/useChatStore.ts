import { axiosInstance } from "@/lib/axios";
import { getErrorMessage } from "@/lib/errors";
import type { Message, User } from "@/types";
import { create } from "zustand";
import { io, type Socket } from "socket.io-client";

interface ChatStore {
  users: User[];
  fetchUsers: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
  messagesLoading: boolean;
  messagesError: string | null;
  socket: Socket;
  isConnected: boolean;
  onlineUsers: Set<string>;
  userActivities: Map<string, string>;
  messages: Message[];
  selectedUser: User | null;
  initSocket: (userId: string, token: string) => void;
  disconnectSocket: () => void;
  sendMessage: (receiverId: string, senderId: string, content: string) => void;
  fetchMessages: (userId: string) => Promise<void>;
  setSelectedUser: (user: User) => void;
}

const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";
const socket = io(socketUrl.replace(/\/$/, ""), {
  autoConnect: false,
  withCredentials: true,
});

let messageRequest = 0;
export const useChatStore = create<ChatStore>((set, get) => ({
  users: [],
  isLoading: false,
  error: null,
  messagesLoading: false,
  messagesError: null,
  socket,
  isConnected: false,
  onlineUsers: new Set(),
  userActivities: new Map(),
  messages: [],
  selectedUser: null,
  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<User[]>("/users");
      set({ users: response.data });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to load listeners") });
    } finally {
      set({ isLoading: false });
    }
  },
  initSocket: (userId: string, token: string) => {
    if (get().isConnected) return;
    socket.auth = { userId, token };
    socket.connect();
    socket.emit("user_connected", userId);
    socket.on("users_online", (users: string[]) => set({ onlineUsers: new Set(users) }));
    socket.on("activities", (activities: [string, string][]) => set({ userActivities: new Map(activities) }));
    socket.on("user_connected", (connectedUserId: string) => {
      set((state) => ({ onlineUsers: new Set([...state.onlineUsers, connectedUserId]) }));
    });
    socket.on("user_disconnected", (disconnectedUserId: string) => {
      set((state) => ({ onlineUsers: new Set([...state.onlineUsers].filter((id) => id !== disconnectedUserId)) }));
    });
    socket.on("receive_message", (message: Message) => set((state) => { const selected = state.selectedUser?.clerkId; return selected && [message.senderId, message.receiverId].includes(selected) ? { messages: [...state.messages, message] } : {}; }));
    socket.on("message_sent", (message: Message) => set((state) => { const selected = state.selectedUser?.clerkId; return selected && [message.senderId, message.receiverId].includes(selected) ? { messages: [...state.messages, message] } : {}; }));
    socket.on("activities_updated", ({ userId: updatedUserId, activity }: { userId: string; activity: string }) => {
      set((state) => {
        const userActivities = new Map(state.userActivities);
        userActivities.set(updatedUserId, activity);
        return { userActivities };
      });
    });
    set({ isConnected: true });
  },
  disconnectSocket: () => {
    if (!get().isConnected) return;
    socket.disconnect();
    socket.removeAllListeners();
    set({ isConnected: false });
  },
  sendMessage: (receiverId: string, senderId: string, content: string) => {
    socket.emit("send_message", { receiverId, senderId, content });
  },
  fetchMessages: async (userId: string) => {
    const request = ++messageRequest;
    set({ messages: [], messagesLoading: true, messagesError: null });
    try {
      const response = await axiosInstance.get<Message[]>(`/users/messages/${userId}`);
      if (request === messageRequest) set({ messages: response.data });
    } catch (error: unknown) {
      if (request === messageRequest) set({ messagesError: getErrorMessage(error, "Unable to load messages") });
    } finally {
      if (request === messageRequest) set({ messagesLoading: false });
    }
  },
  setSelectedUser: (user) => { messageRequest++; set({ selectedUser: user, messages: [], messagesLoading: true, messagesError: null }); void get().fetchMessages(user.clerkId); },
}));
