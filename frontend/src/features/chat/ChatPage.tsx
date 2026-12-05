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
import SignInOauthButton from "@/components/SignInOauthButton";
import { MessageCircle, Radio } from "lucide-react";

const formatTime = (date: string) => new Date(date).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const ChatPage = () => {
  const reduceMotion = useReducedMotion();
  const { user, enabled, isLoaded, sessionReady } = useAppAuth();
  const { messages, selectedUser, fetchUsers, messagesLoading, messagesError } = useChatStore();
  const lastMessageRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (user && sessionReady) void fetchUsers(); }, [fetchUsers, sessionReady, user]);
  useEffect(() => { lastMessageRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "end" }); }, [messages, reduceMotion]);

  return <div className="page-content chat-workspace">
    <section className="rooms-intro"><div><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Rooms</p><h1 className="display-heading">Music is better<br /><em>in good company.</em></h1></div><p className="welcome-note">Shared listening rooms are not connected yet. Your existing private conversations and live listening presence remain available below.</p></section>
    <aside className="rooms-capability-note" role="note"><Radio aria-hidden="true" /><span><strong>Rooms are in development.</strong> The current backend supports one-to-one messages and presence, but not room creation, membership, a shared queue, or synchronized playback.</span></aside>
    {!isLoaded && <p className="rooms-access-state" role="status">Loading account access…</p>}
    {enabled && isLoaded && !user && <section className="rooms-access-state"><MessageCircle aria-hidden="true" /><div><h2>Sign in to continue a conversation.</h2><p>Your messages stay in the existing private conversation flow.</p></div><SignInOauthButton /></section>}
    {!enabled && <section className="rooms-access-state"><MessageCircle aria-hidden="true" /><div><h2>Messaging needs an account.</h2><p>Authentication is not configured in this environment, so private conversations are unavailable here.</p></div></section>}
    {user && <div className="chat-panel">
      <UsersList />
      <section className="chat-thread min-w-0" aria-label="Private conversation">
        {selectedUser ? <><ChatHeader /><ScrollArea className="chat-thread-scroll min-h-0 flex-1"><div className="flex min-h-full flex-col gap-4 p-4 sm:p-6"><div className="thread-intro"><span>Private conversation · direct messages</span></div>
          {messagesLoading && messages.length === 0 ? <div className="space-y-4" aria-label="Loading messages">{[0, 1, 2].map((item) => <div key={item} className={`skeleton-shimmer h-12 w-2/3 rounded-2xl ${item % 2 ? "ml-auto" : ""}`} />)}</div> : messagesError ? <p role="alert" className="text-center text-xs text-rose-700">Messages couldn’t be loaded: {messagesError}</p> : messages.map((message, index) => {
            const ownMessage = message.senderId === user.id;
            const isLast = index === messages.length - 1;
            return <div key={`${message._id}-${index}`} ref={isLast ? lastMessageRef : undefined} className={`chat-message ${ownMessage ? "is-own" : "is-other"}`}>
              {!ownMessage && <Avatar className="size-7 shrink-0"><AvatarImage src={selectedUser.imageUrl} alt={selectedUser.fullName} /><AvatarFallback>{selectedUser.fullName[0]}</AvatarFallback></Avatar>}
              <div className="message-bubble" data-own={ownMessage}><p className="whitespace-pre-wrap break-words text-xs leading-relaxed sm:text-sm">{message.content}</p><time className="mt-1.5 block text-right text-[9px]" dateTime={message.createdAt}>{formatTime(message.createdAt)}</time></div>
              {ownMessage && <Avatar className="size-7 shrink-0"><AvatarImage src={user.imageUrl} alt={user.fullName || "You"} /><AvatarFallback>{user.firstName?.[0] || "Y"}</AvatarFallback></Avatar>}
            </div>;
          })}
          {!messages.length && !messagesLoading && !messagesError && <div className="chat-start-empty"><div><MessageCircle className="size-5" /></div><p>Start the conversation</p><span>A song is a good opener.</span></div>}
        </div></ScrollArea><MessageInput /></> : <div className="chat-no-selection"><div className="chat-empty-mark"><Radio className="size-7" /></div><p className="section-kicker">PRIVATE MESSAGES</p><h2>Choose someone to message.</h2><p>Current playback presence is shared when available, but playback remains personal to each listener.</p></div>}
      </section>
    </div>}
  </div>;
};
export default ChatPage;
