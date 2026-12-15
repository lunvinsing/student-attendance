"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const navigationItems = [
  { label: "Dashboard", icon: "dashboard", href: "/admin/dashboard" },
  { label: "Students", icon: "groups", href: "/admin/student", active: true },
  { label: "Classes", icon: "book", href: "/admin/classes" },
  { label: "Teachers", icon: "people", href: "/admin/teacher" },
  { label: "View Attendance", icon: "check", href: "/admin/viewAttendance" },
  { label: "Reports", icon: "chart", href: "/admin/reports" },
  { label: "Settings", icon: "settings", href: "/admin/settingAndProfile" },
];

const initialStudents = [
  {
    name: "Alex Rivera",
    code: "STU-2026-014",
    email: "alex.rivera@northbridge.edu",
    className: "CS-301 · Algorithms",
  },
  {
    name: "Priya Kapoor",
    code: "STU-2026-029",
    email: "priya.kapoor@northbridge.edu",
    className: "MATH-204 · Linear Algebra",
  },
  {
    name: "Marcus Chen",
    code: "STU-2026-041",
    email: "marcus.chen@northbridge.edu",
    className: "CS-301 · Algorithms",
  },
];

function Icon({ name, className = "" }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="5" rx="1" />
        <rect x="13" y="10" width="8" height="11" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
      </>
    ),
    groups: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-9a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 4.6V20h-3" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-12a3 3 0 1 1 3 3m-2 3a5 5 0 0 1 4 5v1h-3" />
      </>
    ),
    check: (
      <>
        <path d="M8 4H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-3M8 2h8v4H8z" />
        <path d="m7 13 3 3 7-7" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10m5 10V4m5 16v-7m5 7V7M2 20h20" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" />
      </>
    ),
    add: <path d="M12 5v14m-7-7h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function AdminStudentsPage() {
  const [query, setQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("All classes");

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return initialStudents.filter((student) => {
      const matchesQuery =
        !normalizedQuery ||
        `${student.name} ${student.code} ${student.email}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesClass =
        selectedClass === "All classes" || student.className === selectedClass;

      return matchesQuery && matchesClass;
    });
  }, [query, selectedClass]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 md:flex-row">
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-700 text-base font-semibold text-white">
              U
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-slate-900">
                UniAttend
              </span>
              <span className="text-xs font-medium text-indigo-700">
                Admin Console
              </span>
            </div>
          </div>

          <nav
            aria-label="Admin sidebar navigation"
            className="grid grid-cols-2 gap-1 md:flex md:flex-col"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-indigo-100 text-indigo-900"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-4 hidden items-center gap-3 border-t border-slate-200 px-2 pt-4 md:flex">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-900">
            RO
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-slate-900">
              Registrar Office
            </span>
            <span className="text-xs text-slate-500">Administrator</span>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <span className="text-xs font-medium text-slate-600">
              Directory · 1,420 total
            </span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Students
            </h1>
          </div>
          <Link
            href="/admin/addAndEdit"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white transition hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            <Icon name="add" className="h-5 w-5" />
            <span className="hidden sm:inline">Add student</span>
            <span className="sm:hidden">Add</span>
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <label className="relative flex w-full items-center sm:max-w-sm">
              <Icon
                name="search"
                className="pointer-events-none absolute left-3 h-5 w-5 text-slate-500"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, code, or email..."
                aria-label="Search students"
                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            <select
              aria-label="Filter by class"
              value={selectedClass}
              onChange={(event) => setSelectedClass(event.target.value)}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100"
            >
              <option>All classes</option>
              <option>CS-301 · Algorithms</option>
              <option>MATH-204 · Linear Algebra</option>
            </select>
          </div>

          <section
            aria-label="Student directory"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-600">
                      Student
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-600">
                      Code
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-600">
                      Email
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredStudents.map((student) => (
                    <tr key={student.code}>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-900">
                        {student.name}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono text-xs font-medium tabular-nums text-indigo-700">
                        {student.code}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                        {student.email}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        <Link
                          href="/admin/addAndEdit"
                          className="mr-4 text-sm font-semibold text-indigo-700 hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="text-sm font-semibold text-red-700 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredStudents.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-10 text-center text-sm text-slate-600"
                      >
                        No students match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
