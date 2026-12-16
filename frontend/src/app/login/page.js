"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiRequest } from "../api";

export default function LoginPage() {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const { user } = await apiRequest("/api/auth/login", {
        method: "POST",
        body: {
          email: formData.get("email"),
          password: formData.get("password"),
        },
      });

      const destination = {
        admin: "/admin/dashboard",
        teacher: "/teacher/dashboard",
      }[user.role];

      if (!destination) {
        throw new Error("This account role is not available yet.");
      }

      router.replace(destination);
    } catch (error) {
      setErrorMessage(
        error instanceof TypeError
          ? "Unable to connect to the server. Check that the backend is running."
          : error.message,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#f8fafc] text-[#0f172a] lg:grid-cols-2">
      <aside className="flex min-h-[280px] flex-col justify-between bg-[#4338ca] p-6 text-white sm:p-8 lg:min-h-screen lg:p-16">
        <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
          <Image
            src="/school-attendance-mark.png"
            alt=""
            width={48}
            height={48}
            priority
          />
        </div>
          <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-tight">
            School Attendance
          </span>
            <span className="text-xs text-indigo-200">School attendance portal</span>
          </div>
        </div>

        <div className="my-auto flex max-w-md flex-col gap-3 py-8">
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Attendance, clear for every school.
          </h1>
          <p className="text-pretty text-sm leading-6 text-indigo-100">
            Track class check-ins, review attendance, and manage your school
            rosters from one unified portal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {["Teacher", "Admin"].map((role) => (
            <span
              key={role}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white"
            >
              {role}
            </span>
          ))}
        </div>
      </aside>

      <main className="flex items-center justify-center bg-[#f8fafc] p-6 sm:p-8 lg:p-16">
        <div className="flex w-full max-w-md flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight text-[#0f172a]">
              Welcome back
            </h2>
            <p className="text-sm leading-5 text-[#475569]">
              Sign in to your school account.
            </p>
          </header>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-700/20 bg-red-100 p-3"
            >
              <svg
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-red-900">
                  Sign-in failed
                </p>
                <p className="text-xs leading-5 text-red-900">
                  {errorMessage}
                </p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-sm sm:p-6"
          >
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[#0f172a]">
                University email
              </span>
              <span className="relative flex items-center">
                <svg
                  aria-hidden="true"
                  className="absolute left-3 h-5 w-5 text-[#64748b]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className="min-h-11 w-full rounded-xl border border-[#cbd5e1] bg-white py-2 pl-10 pr-4 text-sm text-[#0f172a] outline-none transition focus:border-[#4338ca] focus:ring-2 focus:ring-indigo-100"
                />
              </span>
            </label>

            <label className="flex flex-col gap-2">
              <span className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#0f172a]">
                  Password
                </span>
              </span>
              <span className="relative flex items-center">
                <svg
                  aria-hidden="true"
                  className="absolute left-3 h-5 w-5 text-[#64748b]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
                <input
                  type={passwordVisible ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                  className="min-h-11 w-full rounded-xl border border-[#cbd5e1] bg-white py-2 pl-10 pr-12 text-sm text-[#0f172a] outline-none transition focus:border-[#4338ca] focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  aria-pressed={passwordVisible}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  className="absolute right-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#64748b] hover:text-[#0f172a] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4338ca]"
                >
                  {passwordVisible ? (
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                      <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a14 14 0 0 1-3.1 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7c1 0 1.9-.2 2.7-.5" />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  )}
                </button>
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-11 w-full rounded-xl bg-[#4338ca] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3730a3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338ca]"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="text-center text-xs text-[#64748b]">
            Your account is securely verified by School Attendance.
          </p>
          <p className="text-center text-sm text-[#475569]">
            Setting up a school?{" "}
            <Link href="/register" className="font-semibold text-indigo-700 hover:underline">
              Create an admin account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
