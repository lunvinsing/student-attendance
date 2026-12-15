"use client";

import { useState } from "react";

export default function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [showError, setShowError] = useState(true);
  const [demoMessage, setDemoMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setShowError(false);
    setDemoMessage("Demo mode: sign-in is not connected yet.");
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#f8fafc] text-[#0f172a] lg:grid-cols-2">
      <aside className="flex min-h-[280px] flex-col justify-between bg-[#4338ca] p-6 text-white sm:p-8 lg:min-h-screen lg:p-16">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 48 48"
              fill="none"
            >
              <rect
                x="6"
                y="8"
                width="36"
                height="34"
                rx="8"
                stroke="#4338CA"
                strokeWidth="3.5"
              />
              <path
                d="M16 5V11M32 5V11M6 18H42"
                stroke="#4338CA"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M16.5 28.5L21.5 33.5L32 23"
                stroke="#15803D"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-semibold tracking-tight">UniAttend</span>
            <span className="text-xs text-indigo-200">Northbridge University</span>
          </div>
        </div>

        <div className="my-auto flex max-w-md flex-col gap-3 py-8">
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Attendance, clear for every role.
          </h1>
          <p className="text-pretty text-sm leading-6 text-indigo-100">
            Track class check-ins, review semester standing, and manage university
            rosters from one unified portal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {["Student", "Teacher", "Admin"].map((role) => (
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
              Sign in with your Northbridge University credentials.
            </p>
          </header>

          {showError && (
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
                  Invalid credentials
                </p>
                <p className="text-xs leading-5 text-red-900">
                  The email or password you entered does not match our records.
                </p>
              </div>
            </div>
          )}

          {demoMessage && (
            <p
              role="status"
              className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm text-indigo-900"
            >
              {demoMessage}
            </p>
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
                  defaultValue="alex.rivera@northbridge.edu"
                  autoComplete="email"
                  className="min-h-11 w-full rounded-xl border border-[#cbd5e1] bg-white py-2 pl-10 pr-4 text-sm text-[#0f172a] outline-none transition focus:border-[#4338ca] focus:ring-2 focus:ring-indigo-100"
                />
              </span>
            </label>

            <label className="flex flex-col gap-2">
              <span className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#0f172a]">
                  Password
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowError((current) => !current);
                    setDemoMessage("");
                  }}
                  className="text-xs font-medium text-[#4338ca] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338ca]"
                >
                  Toggle error state
                </button>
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
                  defaultValue="demo-password"
                  autoComplete="current-password"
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
              className="min-h-11 w-full rounded-xl bg-[#4338ca] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3730a3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338ca]"
            >
              Sign in
            </button>
          </form>

          <p className="text-center text-xs text-[#64748b]">
            Automatic role redirect · Fall Semester 2026
          </p>
        </div>
      </main>
    </div>
  );
}
