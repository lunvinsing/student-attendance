"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const roleHome = {
  admin: "/admin/dashboard",
  teacher: "/teacher/dashboard",
};

export default function AuthGate({ children, role }) {
  const router = useRouter();
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    async function checkSession() {
      try {
        const response = await fetch(`${apiUrl}/api/auth/user`, {
          credentials: "include",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to verify your sign-in. Please try again.");
        }

        const { user } = await response.json();
        const destination = roleHome[user.role];

        if (!destination) {
          router.replace("/login");
          return;
        }

        if (user.role !== role) {
          router.replace(destination);
          return;
        }

        setStatus("authenticated");
      } catch (error) {
        if (!controller.signal.aborted) {
          setStatus(error.message);
        }
      }
    }

    checkSession();
    return () => controller.abort();
  }, [role, router]);

  if (status === "authenticated") {
    return children;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center text-sm text-slate-700">
      {status === "checking" ? "Checking your sign-in..." : status}
    </main>
  );
}
