"use client";

import Link from "next/link";
import { ArrowLeft, Disc3 } from "lucide-react";
import { AppAccountButton } from "@/providers/AuthProvider";

const Header = () => (
  <div className="mb-8 flex items-center justify-between gap-4">
    <div className="flex min-w-0 items-center gap-3">
      <Link href="/" aria-label="Back to listening room" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-emerald-300/30 hover:text-emerald-200"><ArrowLeft className="size-4" /></Link>
      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300"><Disc3 className="size-5" /></div>
      <div className="min-w-0"><p className="eyebrow">CATALOG CONTROL</p><h1 className="truncate text-xl font-extrabold tracking-tight text-white sm:text-2xl">Music studio</h1></div>
    </div>
    <AppAccountButton />
  </div>
);

export default Header;
