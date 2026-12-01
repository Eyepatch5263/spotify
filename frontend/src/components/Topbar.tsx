"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useAppAuth, AppAccountButton } from "@/providers/AuthProvider";
import SignInOauthButton from "./SignInOauthButton";

const Topbar = () => {
  const pathname = usePathname();
  const { isAdmin } = useAuthStore();
  const { enabled, isLoaded, user } = useAppAuth();
  const label = pathname === "/chat" ? "THE SOCIAL SIDE OF SOUND" : pathname?.startsWith("/albums/") ? "FROM YOUR LIBRARY" : "YOUR LISTENING ROOM";

  return (
    <header className="relative z-10 flex min-h-[74px] items-center justify-between gap-4 border-b border-white/[0.06] px-4 py-3 sm:px-7">
      <div className="min-w-0">
        <div className="eyebrow mb-1 flex items-center gap-2">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {label}
        </div>
        <p className="truncate text-sm font-medium text-zinc-300">
          {user?.firstName ? `Good to have you here, ${user.firstName}` : "Music, friends, and everything in between"}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {isAdmin && (
          <Link href="/admin" className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 text-xs font-semibold text-zinc-300 transition hover:border-emerald-300/30 hover:text-white sm:px-4 sm:text-sm">
            <LayoutDashboard className="size-4" />
            <span className="hidden sm:inline">Studio</span>
          </Link>
        )}
        {enabled && isLoaded && !user && <SignInOauthButton />}
        {enabled && user && <AppAccountButton />}
      </div>
    </header>
  );
};

export default Topbar;
