"use client";

import UsersListSkeleton from "@/components/skeletons/UserListSkeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatStore } from "@/stores/useChatStore";
import { MessageCircle } from "lucide-react";

const UsersList = () => {
  const { users, selectedUser, isLoading, setSelectedUser, onlineUsers, userActivities } = useChatStore();

  return (
    <aside className="min-h-0 border-r border-white/[0.06]" aria-label="Conversations">
      <div className="flex h-full flex-col">
        <div className="hidden border-b border-white/[0.06] px-4 py-4 lg:block">
          <p className="eyebrow">YOUR PEOPLE</p>
          <h2 className="mt-1 text-sm font-bold text-zinc-100">Conversations</h2>
        </div>
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-1 p-2 sm:p-3">
            {isLoading && users.length === 0 ? <UsersListSkeleton /> : users.map((friend) => {
              const active = selectedUser?.clerkId === friend.clerkId;
              const online = onlineUsers.has(friend.clerkId);
              const listening = Boolean(userActivities.get(friend.clerkId)?.startsWith("Playing "));
              return (
                <button key={friend._id} type="button" onClick={() => setSelectedUser(friend)} aria-label={`Open conversation with ${friend.fullName}`} aria-current={active ? "true" : undefined} className={`group flex w-full items-center justify-center gap-3 rounded-2xl p-2.5 text-left transition lg:justify-start lg:px-3 ${active ? "bg-emerald-300/[0.09] ring-1 ring-emerald-300/10" : "hover:bg-white/[0.04]"}`}>
                  <div className="relative shrink-0"><Avatar className="size-10 border border-white/10 sm:size-11"><AvatarImage src={friend.imageUrl} alt={friend.fullName} /><AvatarFallback>{friend.fullName?.[0] ?? "?"}</AvatarFallback></Avatar><span className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#101411] ${online ? "bg-emerald-300" : "bg-zinc-600"}`} /></div>
                  <div className="hidden min-w-0 flex-1 lg:block">
                    <div className="flex items-center justify-between gap-1"><span className={`truncate text-xs font-semibold ${active ? "text-white" : "text-zinc-300"}`}>{friend.fullName}</span>{listening && <span className="flex h-3 items-end gap-[2px]"><i className="equalizer-bar" /><i className="equalizer-bar" /></span>}</div>
                    <p className="mt-1 truncate text-[10px] text-zinc-600">{listening ? "Listening now" : online ? "Online" : "Offline"}</p>
                  </div>
                </button>
              );
            })}
            {!isLoading && users.length === 0 && <div className="px-3 py-8 text-center text-zinc-600"><MessageCircle className="mx-auto mb-2 size-4" /><p className="hidden text-xs lg:block">No conversations yet</p></div>}
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
};

export default UsersList;
