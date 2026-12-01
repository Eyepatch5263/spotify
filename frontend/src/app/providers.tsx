"use client";

import AuthProvider from "@/providers/AuthProvider";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <AuthProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#171a19",
            color: "#f4f7f5",
            border: "1px solid rgba(255,255,255,.08)",
          },
        }}
      />
    </AuthProvider>
  );
}
