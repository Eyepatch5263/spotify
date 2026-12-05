"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useChatStore } from "@/stores/useChatStore";
import { MessageCircle } from "lucide-react";

const ChatHeader = () => {
  const { selectedUser, onlineUsers } = useChatStore();
  if (!selectedUser) return null;
  const online = onlineUsers.has(selectedUser.clerkId);
  return <header className="chat-thread-header">
    <div className="flex min-w-0 items-center gap-3"><div className="relative"><Avatar className="size-10"><AvatarImage src={selectedUser.imageUrl} alt={selectedUser.fullName} /><AvatarFallback>{selectedUser.fullName[0]}</AvatarFallback></Avatar><span className={`presence-dot ${online ? "is-online" : ""}`} /></div><div className="min-w-0"><h2>{selectedUser.fullName}</h2><p><span className={`presence-dot-small ${online ? "is-online" : ""}`} />{online ? "Online now" : "Away"}</p></div></div>
    <div className="chat-private-label"><MessageCircle aria-hidden="true" /><span>Private conversation</span></div>
  </header>;
};
export default ChatHeader;
