"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useAppAuth } from "@/providers/AuthProvider";
import { LoaderCircle } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthCallbackPage() {
  const { isLoaded, user } = useAppAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) router.replace("/");
    else if (isLoaded) router.replace("/");
  }, [isLoaded, router, user]);

  return (
    <div className="grid min-h-screen place-items-center bg-[var(--ink)] px-4">
      <Card className="soft-panel w-full max-w-sm border-white/[0.07] bg-[var(--panel)]">
        <CardContent className="flex flex-col items-center gap-4 pt-8 text-center">
          <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"><LoaderCircle className="size-5 animate-spin" /></div>
          <div>
            <h1 className="text-lg font-bold text-white">Bringing you back to the room</h1>
            <p className="mt-1 text-sm text-zinc-500">One moment while your session settles in.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
