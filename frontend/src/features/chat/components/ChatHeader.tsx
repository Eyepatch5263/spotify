"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useChatStore } from "@/stores/useChatStore";
import { Headphones, MoreHorizontal } from "lucide-react";

const ChatHeader = () => {
  const { selectedUser, onlineUsers } = useChatStore();
  if (!selectedUser) return null;
  const online = onlineUsers.has(selectedUser.clerkId);

  return (
    <header className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3.5 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative"><Avatar className="size-10 border border-white/10"><AvatarImage src={selectedUser.imageUrl} alt={selectedUser.fullName} /><AvatarFallback>{selectedUser.fullName[0]}</AvatarFallback></Avatar><span className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#111713] ${online ? "bg-emerald-300" : "bg-zinc-600"}`} /></div>
        <div className="min-w-0"><h2 className="truncate text-sm font-bold text-white">{selectedUser.fullName}</h2><p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-zinc-500"><span className={`size-1.5 rounded-full ${online ? "bg-emerald-300" : "bg-zinc-600"}`} />{online ? "Online now" : "Away"}</p></div>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-white/[0.035] px-3 py-2 text-[10px] font-medium text-zinc-500"><Headphones className="size-3.5 text-emerald-300" /><span className="hidden sm:inline">Listening room</span><MoreHorizontal className="ml-1 size-4" /></div>
    </header>
  );
};

export default ChatHeader;
