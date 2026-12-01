"use client";

import { useEffect } from "react";
import { Headphones, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAppAuth } from "@/providers/AuthProvider";
import { useChatStore } from "@/stores/useChatStore";

const FriendsActivity = () => {
  const { user } = useAppAuth();
  const { users, fetchUsers, onlineUsers, userActivities } = useChatStore();

  useEffect(() => {
    if (user) void fetchUsers();
  }, [fetchUsers, user]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-4">
        <div>
          <p className="eyebrow">LIVE NOW</p>
          <h2 className="mt-1 text-sm font-bold tracking-tight text-zinc-100">Friends activity</h2>
        </div>
        <div className="grid size-8 place-items-center rounded-full bg-emerald-300/10 text-emerald-300">
          <Users className="size-4" />
        </div>
      </div>

      {!user ? <LoginPrompt /> : (
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-1 p-3">
            {users.map((friend) => {
              const activity = userActivities.get(friend.clerkId);
              const isListening = Boolean(activity && activity !== "Paused");
              const isOnline = onlineUsers.has(friend.clerkId);
              const trackTitle = activity?.replace("Playing ", "").split(" by ")[0];
              const artist = activity?.split(" by ")[1];
              return (
                <div key={friend._id} className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-white/[0.045]">
                  <div className="relative shrink-0">
                    <Avatar className="size-10 border border-white/10">
                      <AvatarImage src={friend.imageUrl} alt={friend.fullName} />
                      <AvatarFallback>{friend.fullName?.[0] ?? "?"}</AvatarFallback>
                    </Avatar>
                    <span className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#101411] ${isOnline ? "bg-emerald-300" : "bg-zinc-600"}`} aria-label={isOnline ? "Online" : "Offline"} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-zinc-200">{friend.fullName}</p>
                      {isListening && <span className="flex h-4 items-end gap-[2px]" aria-label="Listening now"><i className="equalizer-bar" /><i className="equalizer-bar" /><i className="equalizer-bar" /></span>}
                    </div>
                    {isListening ? (
                      <>
                        <p className="mt-1 truncate text-xs text-emerald-100">{trackTitle}</p>
                        <p className="truncate text-[11px] text-zinc-500">{artist || "Listening now"}</p>
                      </>
                    ) : <p className="mt-1 text-[11px] text-zinc-600">{isOnline ? "Around, not playing" : "Offline"}</p>}
                  </div>
                </div>
              );
            })}
            {users.length === 0 && <p className="px-3 py-6 text-center text-xs leading-relaxed text-zinc-500">Your friends’ live listening will show up here.</p>}
          </div>
        </ScrollArea>
      )}
    </div>
  );
};

function LoginPrompt() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
      <div className="mb-4 grid size-14 place-items-center rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-300">
        <Headphones className="size-6" />
      </div>
      <h3 className="text-sm font-semibold text-zinc-200">Your people, currently on.</h3>
      <p className="mt-2 max-w-[190px] text-xs leading-relaxed text-zinc-500">Sign in to see who’s listening and send a message without leaving the music.</p>
    </div>
  );
}

export default FriendsActivity;
