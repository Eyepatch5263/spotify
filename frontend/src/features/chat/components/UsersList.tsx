"use client";
import UsersListSkeleton from "@/components/skeletons/UserListSkeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useChatStore } from "@/stores/useChatStore";
import { MessageCircle } from "lucide-react";

const UsersList = () => {
  const { users, selectedUser, isLoading, setSelectedUser, onlineUsers, userActivities } = useChatStore();
  return <aside className="conversation-rail" aria-label="Private conversations"><div className="flex h-full flex-col"><div className="conversation-rail-heading"><p className="section-kicker">YOUR PEOPLE</p><h2>Conversations</h2></div><div className="conversation-scroll min-h-0 flex-1"><div className="conversation-list">
    {isLoading && users.length === 0 ? <UsersListSkeleton /> : users.map((friend) => {
      const active = selectedUser?.clerkId === friend.clerkId;
      const online = onlineUsers.has(friend.clerkId);
      const listening = Boolean(userActivities.get(friend.clerkId)?.startsWith("Playing "));
      return <button key={friend._id} type="button" onClick={() => setSelectedUser(friend)} aria-label={`Open conversation with ${friend.fullName}`} aria-current={active ? "true" : undefined} className="conversation-person" data-active={active}>
        <div className="conversation-avatar"><Avatar className="size-10 shrink-0"><AvatarImage src={friend.imageUrl} alt={friend.fullName} /><AvatarFallback>{friend.fullName?.[0] ?? "?"}</AvatarFallback></Avatar><span className={`presence-dot ${online ? "is-online" : ""}`} /></div>
        <div className="conversation-person-meta"><div className="conversation-person-name"><span>{friend.fullName}</span>{listening && <span className="listening-mark" aria-label="Listening now"><i /><i /></span>}</div><p>{listening ? "Listening now" : online ? "Online" : "Offline"}</p></div>
      </button>;
    })}
    {!isLoading && users.length === 0 && <div className="conversation-empty"><MessageCircle aria-hidden="true" /><p>No conversations yet</p></div>}
  </div></div></div></aside>;
};
export default UsersList;
