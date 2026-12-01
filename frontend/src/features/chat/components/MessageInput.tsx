"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppAuth } from "@/providers/AuthProvider";
import { useChatStore } from "@/stores/useChatStore";
import { Send } from "lucide-react";
import { useState } from "react";

const MessageInput = () => {
  const [newMessage, setNewMessage] = useState("");
  const { user } = useAppAuth();
  const { selectedUser, sendMessage } = useChatStore();
  const trimmedMessage = newMessage.trim();

  const handleSend = () => {
    if (!selectedUser || !user || !trimmedMessage) return;
    sendMessage(selectedUser.clerkId, user.id, trimmedMessage);
    setNewMessage("");
  };

  return (
    <div className="border-t border-white/[0.06] p-3 sm:p-4">
      <div className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-1.5 pl-3 focus-within:border-emerald-300/30">
        <Input
          aria-label="Write a message"
          placeholder="Say something…"
          value={newMessage}
          onChange={(event) => setNewMessage(event.target.value)}
          className="h-10 border-0 bg-transparent text-xs text-white shadow-none placeholder:text-zinc-600 focus-visible:ring-0 sm:text-sm"
          onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); handleSend(); } }}
        />
        <Button aria-label="Send message" size="icon" onClick={handleSend} disabled={!trimmedMessage} className="size-9 shrink-0 rounded-xl bg-emerald-300 text-[#08120b] transition hover:bg-emerald-200 disabled:bg-white/[0.06] disabled:text-zinc-600">
          <Send className="size-4" />
        </Button>
      </div>
      <p className="mt-2 hidden px-1 text-[10px] text-zinc-700 sm:block">Enter to send · the player stays right where it is</p>
    </div>
  );
};

export default MessageInput;
