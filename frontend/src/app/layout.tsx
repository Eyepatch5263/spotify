import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";
import "./design-system.css";

export const metadata: Metadata = {
  title: "Soundroom — shared listening",
  description: "A considered listening space for music, conversation, and a growing collection.",
  icons: {
    icon: "/soundroom.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
