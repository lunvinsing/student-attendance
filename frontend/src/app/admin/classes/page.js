"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AdminShell from "../AdminShell";

const initialClasses = [
  {
    code: "CS-301",
    name: "Algorithms",
    teacher: "Dr. Elena Vance",
    room: "Room 402",
    students: 34,
  },
  {
    code: "MATH-204",
    name: "Linear Algebra",
    teacher: "Prof. Maya Lin",
    room: "Hall B-12",
    students: 42,
  },
  {
    code: "CS-340",
    name: "Database Systems",
    teacher: "Dr. Julian Ross",
    room: "Lab 205",
    students: 28,
  },
  {
    code: "CS-355",
    name: "Operating Systems",
    teacher: "Prof. Amir Patel",
    room: "Room 318",
    students: 31,
  },
];

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ClassesPage() {
  const [classes, setClasses] = useState(initialClasses);
  const [query, setQuery] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredClasses = useMemo(() => {
    const search = query.trim().toLowerCase();
    return classes.filter((course) =>
      `${course.code} ${course.name} ${course.teacher}`
        .toLowerCase()
        .includes(search),
    );
  }, [classes, query]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setClasses((current) => [
      ...current,
      {
        code: formData.get("code").trim(),
        name: formData.get("name").trim(),
        room: formData.get("room").trim(),
        teacher: formData.get("teacher"),
        students: 0,
      },
    ]);
    setIsAdding(false);
    setNotice("Class added to this demo session only.");
  }

  return (
    <AdminShell
      activePage="classes"
      title="Classes"
      eyebrow="Fall Semester 2026 · 126 active"
      actions={
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          + <span className="ml-1">Add class</span>
        </button>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        {notice && (
          <p
            role="status"
            className="rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900"
          >
            {notice}
          </p>
        )}
        <label className="relative flex w-full items-center sm:max-w-sm">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-slate-500"
          >
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search classes, codes, or teachers..."
            aria-label="Search classes"
            className={`${inputClass} w-full pl-10`}
          />
        </label>

        <section
          aria-label="Class directory"
          className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2"
        >
          {filteredClasses.map((course) => (
            <Link
              key={course.code}
              href="/admin/manageClasse"
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-indigo-700">
                    {course.code}
                  </span>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">
                    {course.name}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold tabular-nums text-indigo-900">
                  {course.students} students
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {course.teacher} · {course.room}
              </p>
            </Link>
          ))}
          {filteredClasses.length === 0 && (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 md:col-span-2">
              No classes match your search.
            </p>
          )}
        </section>
      </main>

      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-class-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="add-class-title"
                className="text-lg font-semibold text-slate-900"
              >
                Add Class
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsAdding(false)}
                className="h-10 w-10 rounded-full bg-slate-100 text-lg text-slate-700"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Class name
                <input
                  name="name"
                  placeholder="Software Engineering"
                  required
                  className={inputClass}
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Code
                  <input
                    name="code"
                    placeholder="CS-401"
                    required
                    className={inputClass}
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Room
                  <input
                    name="room"
                    placeholder="Room 210"
                    required
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Assigned teacher
                <select name="teacher" className={inputClass}>
                  <option>Dr. Elena Vance</option>
                  <option>Prof. Maya Lin</option>
                  <option>Dr. Julian Ross</option>
                  <option>Prof. Amir Patel</option>
                </select>
              </label>
              <button
                type="submit"
                className="min-h-11 rounded-xl bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                Save class
              </button>
            </form>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
