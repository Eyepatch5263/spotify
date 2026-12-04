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
    <div className="message-composer">
      <div className="composer-control">
        <Input
          aria-label="Write a message"
          placeholder="Say something…"
          value={newMessage}
          onChange={(event) => setNewMessage(event.target.value)}
          className="h-10 border-0 bg-transparent text-xs text-white shadow-none placeholder:text-zinc-600 focus-visible:ring-0 sm:text-sm"
          onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); handleSend(); } }}
        />
        <Button aria-label="Send message" size="icon" onClick={handleSend} disabled={!trimmedMessage} className="size-9 shrink-0 rounded-xl bg-primary text-primary-foreground transition hover:bg-primary/90 disabled:bg-white/[0.06] disabled:text-zinc-600">
          <Send className="size-4" />
        </Button>
      </div>
      <p className="mt-2 hidden px-1 text-[10px] text-zinc-700 sm:block">Enter to send · the player stays right where it is</p>
    </div>
  );
};

export default MessageInput;
