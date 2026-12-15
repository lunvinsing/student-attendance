"use client";

import { useState } from "react";
import AdminShell from "../AdminShell";

const initialTeachers = [
  {
    name: "Dr. Elena Vance",
    email: "elena.vance@northbridge.edu",
    phone: "+1 (555) 482-1930",
    assigned: 3,
  },
  {
    name: "Prof. Maya Lin",
    email: "maya.lin@northbridge.edu",
    phone: "+1 (555) 391-4420",
    assigned: 2,
  },
  {
    name: "Dr. Julian Ross",
    email: "julian.ross@northbridge.edu",
    phone: "+1 (555) 712-9084",
    assigned: 2,
  },
];

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [isAdding, setIsAdding] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setTeachers((current) => [
      ...current,
      {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        assigned: 0,
      },
    ]);
    setIsAdding(false);
    setNotice("Teacher added to this demo session only.");
  }

  return (
    <AdminShell
      activePage="teachers"
      title="Teachers"
      eyebrow={`Faculty · ${84 + teachers.length - initialTeachers.length} total`}
      actions={
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          + <span className="ml-1">Add teacher</span>
        </button>
      }
    >
      <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
        {notice && (
          <p
            role="status"
            className="mb-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900"
          >
            {notice}
          </p>
        )}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Name", "Email", "Phone", "Assigned"].map((heading) => (
                    <th
                      key={heading}
                      className="px-6 py-3 text-xs font-semibold text-slate-600"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {teachers.map((teacher) => (
                  <tr key={teacher.email}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-900">
                      {teacher.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {teacher.email}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm tabular-nums text-slate-600">
                      {teacher.phone}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-xs font-semibold text-indigo-700">
                      {teacher.assigned} classes
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-teacher-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="add-teacher-title"
                className="text-lg font-semibold text-slate-900"
              >
                Add Teacher
              </h2>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                aria-label="Close"
                className="h-10 w-10 rounded-full bg-slate-100 text-lg text-slate-700"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Full name
                <input
                  name="name"
                  type="text"
                  placeholder="Prof. Amir Patel"
                  required
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="amir.patel@northbridge.edu"
                  required
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Phone
                <input
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 604-3319"
                  required
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Temporary password
                <input
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className={inputClass}
                />
              </label>
              <button
                type="submit"
                className="min-h-11 rounded-xl bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                Save teacher
              </button>
            </form>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
