"use client";

import { useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();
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
    lastMessageRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "end" });
  }, [messages, reduceMotion]);

  return (
    <div className="page-content chat-workspace">
      <div className="chat-heading">
        <p className="section-kicker">Shared listening <span aria-hidden="true">/</span> conversation</p>
        <h1 className="display-heading">Stay in the moment, together.</h1>
        <p>Pick a listener to catch up without leaving the music.</p>
      </div>
      <div className="chat-panel">
        <UsersList />
        <section className="chat-thread min-w-0">
          {selectedUser ? (
            <>
              <ChatHeader />
              <ScrollArea className="chat-thread-scroll min-h-0 flex-1">
                <div className="flex min-h-full flex-col gap-4 p-4 sm:p-6">
                  <div className="thread-intro"><span>A little room for conversation</span></div>
                  {isLoading && messages.length === 0 ? (
                    <div className="space-y-4" aria-label="Loading messages">{[0, 1, 2].map((item) => <div key={item} className={`skeleton-shimmer h-12 w-2/3 rounded-2xl ${item % 2 ? "ml-auto" : ""}`} />)}</div>
                  ) : error ? <p className="text-center text-xs text-rose-300">Messages couldn’t be loaded. Try selecting this conversation again.</p> : messages.map((message, index) => {
                    const ownMessage = message.senderId === user?.id;
                    const isLast = index === messages.length - 1;
                    return (
                      <div key={`${message._id}-${index}`} ref={isLast ? lastMessageRef : undefined} className={`chat-message ${ownMessage ? "is-own" : "is-other"}`}>
                        {!ownMessage && <Avatar className="size-7 shrink-0 border border-white/10"><AvatarImage src={selectedUser.imageUrl} alt={selectedUser.fullName} /><AvatarFallback>{selectedUser.fullName[0]}</AvatarFallback></Avatar>}
                        <div className="message-bubble" data-own={ownMessage}>
                          <p className="whitespace-pre-wrap break-words text-xs leading-relaxed sm:text-sm">{message.content}</p>
                          <time className={`mt-1.5 block text-right text-[9px] ${ownMessage ? "text-emerald-100/60" : "text-zinc-600"}`} dateTime={message.createdAt}>{formatTime(message.createdAt)}</time>
                        </div>
                        {ownMessage && <Avatar className="size-7 shrink-0 border border-emerald-300/20"><AvatarImage src={user?.imageUrl} alt={user?.fullName || "You"} /><AvatarFallback>{user?.firstName?.[0] || "Y"}</AvatarFallback></Avatar>}
                      </div>
                    );
                  })}
                  {!messages.length && !isLoading && <div className="chat-start-empty"><div><MessageCircle className="size-5" /></div><p>Start the conversation</p><span>A song is a pretty good opener.</span></div>}
                </div>
              </ScrollArea>
              <MessageInput />
            </>
          ) : (
            <div className="chat-no-selection">
              <div className="chat-empty-mark"><Radio className="size-7" /></div>
              <p className="section-kicker">Your listening circle</p>
              <h2>Choose someone to tune in with.</h2>
              <p>Keep the music running while you catch up. Conversations stay close to the listening experience.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ChatPage;
