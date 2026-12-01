"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center bg-[#080b09] px-5">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 grid size-20 place-items-center rounded-[28px] border border-emerald-300/15 bg-emerald-300/[0.06] text-emerald-300"><Music2 className="size-10" /></div>
        <p className="eyebrow">OFF THE PLAYLIST</p>
        <h1 className="mt-3 text-6xl font-extrabold tracking-[-.07em] text-white">404</h1>
        <h2 className="mt-3 text-xl font-bold text-zinc-200">This track got lost in the shuffle.</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500">Let’s get you back to the music and the people you listen with.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => router.back()} variant="outline" className="rounded-full border-white/10 bg-white/[0.04]">Go back</Button>
          <Button asChild className="rounded-full bg-emerald-300 text-[#08120b] hover:bg-emerald-200"><Link href="/"><Home className="mr-2 size-4" />Back to the room</Link></Button>
        </div>
      </div>
    </div>
  );
}
