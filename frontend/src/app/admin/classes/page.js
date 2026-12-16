"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [query, setQuery] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const [classResult, teacherResult] = await Promise.all([
          apiRequest("/api/admin/classes", { signal: controller.signal }),
          apiRequest("/api/admin/teachers", { signal: controller.signal }),
        ]);
        setClasses(classResult.classes);
        setTeachers(teacherResult.teachers);
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, []);

  const filteredClasses = useMemo(() => {
    const search = query.trim().toLowerCase();
    return classes.filter((course) =>
      `${course.code} ${course.name} ${course.teacher?.name ?? ""}`
        .toLowerCase()
        .includes(search),
    );
  }, [classes, query]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSaving(true);
    const formData = new FormData(event.currentTarget);

    try {
      const { courseClass } = await apiRequest("/api/admin/classes", {
        method: "POST",
        body: {
          code: formData.get("code").trim(),
          name: formData.get("name").trim(),
          room: formData.get("room").trim(),
          schedule: formData.get("schedule").trim(),
          teacher_id: Number(formData.get("teacher_id")),
        },
      });
      setClasses((current) => [...current, courseClass]);
      setIsAdding(false);
      setNotice("Class created.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <AdminShell
      activePage="classes"
      title="Classes"
      eyebrow={`${classes.length} active classes`}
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
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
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
          {isLoading ? (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 md:col-span-2">
              Loading classes...
            </p>
          ) : filteredClasses.map((course) => (
            <Link
              key={course.id}
              href={`/admin/manageClasse?classId=${course.id}`}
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
                  {course.students_count} students
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {course.teacher?.name ?? "No teacher"} · {course.room || "No room"}
              </p>
            </Link>
          ))}
          {!isLoading && filteredClasses.length === 0 && (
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
                Schedule
                <input
                  name="schedule"
                  placeholder="Mon, Wed · 09:00 AM"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Assigned teacher
                <select name="teacher_id" required className={inputClass} disabled={!teachers.length}>
                  <option value="">Select a teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                disabled={isSaving || teachers.length === 0}
                className="min-h-11 rounded-xl bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save class"}
              </button>
              {teachers.length === 0 && (
                <p className="text-sm text-slate-600">
                  Add a teacher account before creating a class.
                </p>
              )}
            </form>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
