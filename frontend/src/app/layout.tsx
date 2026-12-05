import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";
import "./design-system.css";

export const metadata: Metadata = {
  title: "Soundroom — a considered listening space",
  description: "A warm editorial space for discovering records and an immersive place to listen.",
  icons: { icon: "/soundroom.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light"><body><Providers>{children}</Providers></body></html>;
}
