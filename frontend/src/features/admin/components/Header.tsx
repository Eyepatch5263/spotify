"use client";

import Link from "next/link";
import { ArrowLeft, Disc3 } from "lucide-react";
import { AppAccountButton } from "@/providers/AuthProvider";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => (
  <div className="admin-header">
    <div className="flex min-w-0 items-center gap-3">
      <Link href="/" aria-label="Back to listening room" className="admin-back-link"><ArrowLeft className="size-4" /></Link>
      <div className="admin-header-mark"><Disc3 className="size-5" /></div>
      <div className="min-w-0"><p className="section-kicker">Soundroom <span aria-hidden="true">/</span> Catalog control</p><h1 className="truncate text-xl font-bold sm:text-2xl">Music studio</h1></div>
    </div>
    <div className="admin-header-actions"><ThemeToggle /><AppAccountButton /></div>
  </div>
);

export default Header;
