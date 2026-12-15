"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AdminShell from "../AdminShell";

const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function AddEditStudentPage() {
  const router = useRouter();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <AdminShell
      activePage="students"
      title="Add / Edit Student"
      eyebrow="Student directory"
      actions={
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="min-h-11 rounded-xl bg-red-100 px-4 text-sm font-semibold text-red-900 hover:bg-red-200"
        >
          Delete student
        </button>
      }
    >
      <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Full name</span>
            <input
              name="name"
              type="text"
              defaultValue="Alex Rivera"
              required
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Student code</span>
            <input
              name="code"
              type="text"
              defaultValue="STU-2026-014"
              required
              className={`${fieldClass} font-mono`}
            />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold">University email</span>
            <input
              name="email"
              type="email"
              defaultValue="alex.rivera@northbridge.edu"
              pattern=".+@northbridge\.edu"
              title="Use a Northbridge University email address."
              required
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Gender</span>
            <select name="gender" defaultValue="Male" className={fieldClass}>
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Date of birth</span>
            <input
              name="birthDate"
              type="date"
              defaultValue="2005-04-18"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Phone</span>
            <input
              name="phone"
              type="tel"
              defaultValue="+1 (555) 234-8910"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">
              Temporary password (add only)
            </span>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter a temporary password"
              className={fieldClass}
            />
          </label>
          {saved && (
            <p
              role="status"
              className="rounded-xl bg-green-50 p-3 text-sm text-green-800 md:col-span-2"
            >
              Demo only: student details are not saved to a server.
            </p>
          )}
          <div className="flex justify-end gap-3 pt-1 md:col-span-2">
            <Link
              href="/admin/student"
              className="inline-flex min-h-11 items-center rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-200"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="min-h-11 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              Save student
            </button>
          </div>
        </form>
      </main>

      {confirmDelete && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setConfirmDelete(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-student-title"
            className="flex w-full max-w-md flex-col gap-5 rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2
              id="delete-student-title"
              className="text-lg font-semibold text-slate-900"
            >
              Delete student?
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              This will remove Alex Rivera (STU-2026-014) and their enrollment
              records in this demo.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="min-h-11 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => router.push("/admin/student")}
                className="min-h-11 rounded-xl bg-red-700 px-4 text-sm font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
