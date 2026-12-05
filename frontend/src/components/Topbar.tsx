"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines, Compass, Headphones, Library, MessageCircle, UserRound } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useAppAuth, AppAccountButton } from "@/providers/AuthProvider";
import SignInOauthButton from "./SignInOauthButton";
import ThemeToggle from "./ThemeToggle";

const destinations = [
  { href: "/", label: "Listen", Icon: Headphones, matches: (path: string) => path === "/" },
  { href: "/discover", label: "Discover", Icon: Compass, matches: (path: string) => path.startsWith("/discover") },
  { href: "/collection", label: "Collection", Icon: Library, matches: (path: string) => path.startsWith("/collection") || path.startsWith("/albums/") },
  { href: "/chat", label: "Rooms", Icon: MessageCircle, matches: (path: string) => path === "/chat" },
  { href: "/profile", label: "Profile", Icon: UserRound, matches: (path: string) => path.startsWith("/profile") },
];

export default function Topbar() {
  const pathname = usePathname() || "/";
  const isAdmin = useAuthStore((state) => state.isAdmin);
  const { enabled, isLoaded, user } = useAppAuth();
  return <header className="app-header">
    <div className="header-inner">
      <Link href="/" className="brand-link" aria-label="Soundroom home">
        <span className="brand-mark" aria-hidden="true"><AudioLines /></span>
        <span className="brand-name">Soundroom</span>
      </Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {destinations.map(({ href, label, Icon, matches }) => {
          const active = matches(pathname);
          return <Link key={href} href={href} className="nav-link" data-active={active} aria-current={active ? "page" : undefined}>
            <Icon aria-hidden="true" /><span>{label}</span>
          </Link>;
        })}
      </nav>
      <div className="header-actions">
        {isAdmin && <Link href="/admin" className="admin-shortcut">Studio</Link>}
        <ThemeToggle />
        {enabled && isLoaded && !user && <SignInOauthButton />}
        {enabled && user && <AppAccountButton />}
      </div>
    </div>
  </header>;
}
