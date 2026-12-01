"use client";

import { HandleSSOCallback } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useAppAuth } from "@/providers/AuthProvider";

export default function SsoCallbackRoute() {
  const { enabled } = useAppAuth();
  const router = useRouter();

  if (!enabled) return null;

  return (
    <HandleSSOCallback
      navigateToApp={() => router.replace("/")}
      navigateToSignIn={() => router.replace("/")}
      navigateToSignUp={() => router.replace("/")}
    />
  );
}
