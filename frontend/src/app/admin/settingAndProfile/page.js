"use client";

import Link from "next/link";
import { useState } from "react";
import AdminShell from "../AdminShell";

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function SettingsAndProfilePage() {
  const [semester, setSemester] = useState("Fall Semester 2026");
  const [threshold, setThreshold] = useState("75");
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <AdminShell
      activePage="settings"
      title="Settings & Profile"
      eyebrow="Administrator account"
      actions={
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center rounded-xl bg-red-100 px-4 text-sm font-semibold text-red-900 hover:bg-red-200"
        >
          Log out
        </Link>
      }
    >
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-5 p-4 sm:p-6">
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:p-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-indigo-700 text-xl font-bold text-white">
            RO
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-lg font-semibold text-slate-900">
              Registrar Office
            </h2>
            <p className="text-sm text-slate-600">
              registrar@northbridge.edu · System Administrator
            </p>
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            Academic Policy
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Active semester
              <input
                type="text"
                value={semester}
                onChange={(event) => {
                  setSemester(event.target.value);
                  setSaved(false);
                }}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Minimum attendance threshold (%)
              <input
                type="number"
                min="0"
                max="100"
                value={threshold}
                onChange={(event) => {
                  setThreshold(event.target.value);
                  setSaved(false);
                }}
                className={inputClass}
              />
            </label>
          </div>
          <p className="text-xs text-slate-500">
            Changes are for this demo only and are not saved to a server.
          </p>
          <div className="flex flex-col items-end gap-3">
            {saved && (
              <p role="status" className="text-sm text-green-800">
                Settings saved for this demo session.
              </p>
            )}
            <button
              type="submit"
              className="min-h-11 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              Save settings
            </button>
          </div>
        </form>
      </main>
    </AdminShell>
  );
}
