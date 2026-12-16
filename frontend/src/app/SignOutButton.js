"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "./api";

export default function SignOutButton() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setErrorMessage("");
    setIsSigningOut(true);

    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
      router.replace("/login");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      {errorMessage && (
        <span role="alert" className="text-xs text-red-700">
          {errorMessage}
        </span>
      )}
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="min-h-10 rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
      >
        {isSigningOut ? "Signing out..." : "Sign out"}
      </button>
    </span>
  );
}
