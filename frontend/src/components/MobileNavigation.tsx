"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Headphones, Library, MessageCircle, UserRound } from "lucide-react";

const destinations = [
  { href: "/", label: "Listen", Icon: Headphones, matches: (path: string) => path === "/" },
  { href: "/discover", label: "Discover", Icon: Compass, matches: (path: string) => path.startsWith("/discover") },
  { href: "/collection", label: "Collection", Icon: Library, matches: (path: string) => path.startsWith("/collection") || path.startsWith("/albums/") },
  { href: "/chat", label: "Rooms", Icon: MessageCircle, matches: (path: string) => path === "/chat" },
  { href: "/profile", label: "Profile", Icon: UserRound, matches: (path: string) => path.startsWith("/profile") },
];

export default function MobileNavigation() {
  const pathname = usePathname() || "/";
  return <nav className="mobile-bottom-nav" aria-label="Primary navigation">
    {destinations.map(({ href, label, Icon, matches }) => {
      const active = matches(pathname);
      return <Link key={href} href={href} className="mobile-nav-link" data-active={active} aria-current={active ? "page" : undefined}>
        <Icon aria-hidden="true" /><span>{label}</span>
      </Link>;
    })}
  </nav>;
}
