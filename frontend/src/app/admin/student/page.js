"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const [studentResult, classResult] = await Promise.all([
          apiRequest("/api/admin/students", { signal: controller.signal }),
          apiRequest("/api/admin/classes", { signal: controller.signal }),
        ]);
        setStudents(studentResult.students);
        setClasses(classResult.classes);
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

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return students.filter((student) => {
      const matchesQuery =
        !normalizedQuery ||
        `${student.name} ${student.code} ${student.email}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesClass =
        !selectedClass ||
        student.classes.some((courseClass) => String(courseClass.id) === selectedClass);

      return matchesQuery && matchesClass;
    });
  }, [query, selectedClass, students]);

  async function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}? Their enrollments and attendance will also be deleted.`)) {
      return;
    }

    try {
      await apiRequest(`/api/admin/students/${student.id}`, { method: "DELETE" });
      setStudents((current) => current.filter((item) => item.id !== student.id));
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <AdminShell
      activePage="students"
      title="Students"
      eyebrow={`Directory · ${students.length} students`}
      actions={
        <Link
          href="/admin/addAndEdit"
          className="inline-flex min-h-11 items-center rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          + Add student
        </Link>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, code, or email..."
            aria-label="Search students"
            className={`${fieldClass} flex-1`}
          />
          <select
            aria-label="Filter by class"
            value={selectedClass}
            onChange={(event) => setSelectedClass(event.target.value)}
            className={fieldClass}
          >
            <option value="">All classes</option>
            {classes.map((courseClass) => (
              <option key={courseClass.id} value={courseClass.id}>
                {courseClass.code} · {courseClass.name}
              </option>
            ))}
          </select>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Student", "Code", "Email", "Classes", "Actions"].map((heading) => (
                    <th key={heading} className="px-5 py-3 text-xs font-semibold text-slate-600">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-5 py-4 text-sm font-semibold">{student.name}</td>
                    <td className="px-5 py-4 font-mono text-xs text-indigo-700">
                      {student.code}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{student.email}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.classes.map((item) => item.code).join(", ") || "None"}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/addAndEdit?id=${student.id}`}
                        className="mr-4 text-sm font-semibold text-indigo-700 hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteStudent(student)}
                        className="text-sm font-semibold text-red-700 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {isLoading && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-sm text-slate-600">
                      Loading students...
                    </td>
                  </tr>
                )}
                {!isLoading && filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-600">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </AdminShell>
  );
}
