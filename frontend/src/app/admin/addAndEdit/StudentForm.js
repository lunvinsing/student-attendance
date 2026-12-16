"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const blankStudent = {
  name: "",
  code: "",
  email: "",
  gender: "",
  birth_date: "",
  phone: "",
};

const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function StudentForm({ studentId }) {
  const router = useRouter();
  const [student, setStudent] = useState(blankStudent);
  const [loadedId, setLoadedId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const isLoading = Boolean(studentId) && loadedId !== studentId;

  useEffect(() => {
    if (!studentId) {
      return;
    }

    const controller = new AbortController();

    apiRequest(`/api/admin/students/${studentId}`, { signal: controller.signal })
      .then(({ student: result }) => setStudent({ ...blankStudent, ...result }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadedId(studentId);
        }
      });

    return () => controller.abort();
  }, [studentId]);

  function updateField(event) {
    setStudent((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSaving(true);

    try {
      const path = studentId
        ? `/api/admin/students/${studentId}`
        : "/api/admin/students";
      await apiRequest(path, {
        method: studentId ? "PUT" : "POST",
        body: student,
      });
      router.push("/admin/student");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteStudent() {
    if (!window.confirm(`Delete ${student.name}? Their enrollments and attendance will also be deleted.`)) {
      return;
    }

    try {
      await apiRequest(`/api/admin/students/${studentId}`, { method: "DELETE" });
      router.push("/admin/student");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <AdminShell
      activePage="students"
      title={studentId ? "Edit student" : "Add student"}
      eyebrow="Student records"
      actions={
        studentId && (
          <button
            type="button"
            onClick={deleteStudent}
            className="min-h-11 rounded-xl bg-red-100 px-4 text-sm font-semibold text-red-900 hover:bg-red-200"
          >
            Delete student
          </button>
        )
      }
    >
      <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
        {errorMessage && (
          <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
        {isLoading ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            Loading student...
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2"
          >
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Full name</span>
              <input
                name="name"
                value={student.name}
                onChange={updateField}
                required
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Student code</span>
              <input
                name="code"
                value={student.code}
                onChange={updateField}
                required
                className={`${fieldClass} font-mono`}
              />
            </label>
            <label className="flex flex-col gap-2 md:col-span-2">
              <span className="text-sm font-semibold">University email</span>
              <input
                name="email"
                type="email"
                value={student.email}
                onChange={updateField}
                required
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Gender</span>
              <select
                name="gender"
                value={student.gender || ""}
                onChange={updateField}
                className={fieldClass}
              >
                <option value="">Not specified</option>
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Date of birth</span>
              <input
                name="birth_date"
                type="date"
                value={student.birth_date || ""}
                onChange={updateField}
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Phone</span>
              <input
                name="phone"
                type="tel"
                value={student.phone || ""}
                onChange={updateField}
                className={fieldClass}
              />
            </label>
            <p className="text-xs text-slate-500">
              Student records do not have login accounts.
            </p>
            <div className="flex justify-end gap-3 pt-1 md:col-span-2">
              <Link
                href="/admin/student"
                className="inline-flex min-h-11 items-center rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-200"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSaving}
                className="min-h-11 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save student"}
              </button>
            </div>
          </form>
        )}
      </main>
    </AdminShell>
  );
}
