"use client";

import Topbar from "@/components/Topbar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppAuth } from "@/providers/AuthProvider";
import { useChatStore } from "@/stores/useChatStore";
import { useEffect, useRef } from "react";
import UsersList from "./components/UsersList";
import ChatHeader from "./components/ChatHeader";
import MessageInput from "./components/MessageInput";
import { MessageCircle, Radio } from "lucide-react";

const formatTime = (date: string) => new Date(date).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const ChatPage = () => {
  const { user, sessionReady } = useAppAuth();
  const { messages, selectedUser, fetchUsers, fetchMessages, isLoading, error } = useChatStore();
  const lastMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user && sessionReady) void fetchUsers();
  }, [fetchUsers, sessionReady, user]);

  useEffect(() => {
    if (selectedUser && sessionReady) void fetchMessages(selectedUser.clerkId);
  }, [fetchMessages, selectedUser, sessionReady]);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Topbar />
      <div className="chat-panel min-h-0 flex-1">
        <UsersList />
        <section className="chat-thread min-w-0">
          {selectedUser ? (
            <>
              <ChatHeader />
              <ScrollArea className="min-h-0 flex-1">
                <div className="flex min-h-full flex-col gap-4 p-4 sm:p-6">
                  <div className="mb-2 flex justify-center"><span className="rounded-full border border-white/[0.06] bg-white/[0.025] px-3 py-1.5 text-[10px] font-medium text-zinc-600">A little room for conversation</span></div>
                  {isLoading && messages.length === 0 ? (
                    <div className="space-y-4" aria-label="Loading messages">{[0, 1, 2].map((item) => <div key={item} className={`skeleton-shimmer h-12 w-2/3 rounded-2xl ${item % 2 ? "ml-auto" : ""}`} />)}</div>
                  ) : error ? <p className="text-center text-xs text-rose-300">Messages couldn’t be loaded. Try selecting this conversation again.</p> : messages.map((message, index) => {
                    const ownMessage = message.senderId === user?.id;
                    const isLast = index === messages.length - 1;
                    return (
                      <div key={`${message._id}-${index}`} ref={isLast ? lastMessageRef : undefined} className={`flex items-end gap-2.5 ${ownMessage ? "justify-end" : "justify-start"}`}>
                        {!ownMessage && <Avatar className="size-7 shrink-0 border border-white/10"><AvatarImage src={selectedUser.imageUrl} alt={selectedUser.fullName} /><AvatarFallback>{selectedUser.fullName[0]}</AvatarFallback></Avatar>}
                        <div className={`message-bubble ${ownMessage ? "text-white" : "text-zinc-100"}`} data-own={ownMessage}>
                          <p className="whitespace-pre-wrap break-words text-xs leading-relaxed sm:text-sm">{message.content}</p>
                          <time className={`mt-1.5 block text-right text-[9px] ${ownMessage ? "text-emerald-100/60" : "text-zinc-600"}`} dateTime={message.createdAt}>{formatTime(message.createdAt)}</time>
                        </div>
                        {ownMessage && <Avatar className="size-7 shrink-0 border border-emerald-300/20"><AvatarImage src={user?.imageUrl} alt={user?.fullName || "You"} /><AvatarFallback>{user?.firstName?.[0] || "Y"}</AvatarFallback></Avatar>}
                      </div>
                    );
                  })}
                  {!messages.length && !isLoading && <div className="flex flex-1 flex-col items-center justify-center py-10 text-center"><div className="mb-3 grid size-12 place-items-center rounded-2xl bg-white/[0.04] text-zinc-500"><MessageCircle className="size-5" /></div><p className="text-xs font-semibold text-zinc-300">Start the conversation</p><p className="mt-1 text-[11px] text-zinc-600">A song is a pretty good opener.</p></div>}
                </div>
              </ScrollArea>
              <MessageInput />
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="mb-5 grid size-16 place-items-center rounded-[24px] border border-emerald-300/10 bg-emerald-300/[0.05] text-emerald-200"><Radio className="size-7" /></div>
              <p className="eyebrow">YOUR SOCIAL LISTENING ROOM</p>
              <h2 className="mt-2 text-lg font-bold text-zinc-200">Choose someone to tune in with.</h2>
              <p className="mt-2 max-w-[290px] text-xs leading-relaxed text-zinc-500">Keep the player running while you catch up. Your conversations live right alongside your music.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ChatPage;
