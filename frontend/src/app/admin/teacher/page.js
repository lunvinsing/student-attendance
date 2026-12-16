"use client";

import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTeachers() {
      try {
        const result = await apiRequest("/api/admin/teachers", {
          signal: controller.signal,
        });
        setTeachers(result.teachers);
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

    loadTeachers();
    return () => controller.abort();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSaving(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const { teacher } = await apiRequest("/api/admin/teachers", {
        method: "POST",
        body: {
          name: formData.get("name").trim(),
          email: formData.get("email").trim(),
          phone: formData.get("phone").trim(),
          password: formData.get("password"),
        },
      });

      setTeachers((current) => [...current, teacher]);
      setIsAdding(false);
      form.reset();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }

    async function deleteTeacher(teacher) {
      if (!window.confirm(`Delete the teacher account for ${teacher.name}?`)) {
        return;
      }

      try {
        await apiRequest(`/api/admin/teachers/${teacher.id}`, { method: "DELETE" });
        setTeachers((current) => current.filter((item) => item.id !== teacher.id));
      } catch (error) {
        setErrorMessage(error.message);
      }
    }
  }

  return (
    <AdminShell
      activePage="teachers"
      title="Teachers"
      eyebrow={`Faculty · ${teachers.length} total`}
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
        {errorMessage && (
          <p
            role="alert"
            className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-900"
          >
            {errorMessage}
          </p>
        )}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Name", "Email", "Phone", "Assigned", "Actions"].map((heading) => (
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
                {isLoading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-6 text-sm text-slate-600">
                      Loading teachers...
                    </td>
                  </tr>
                ) : teachers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-6 text-sm text-slate-600">
                      No teacher accounts yet. Add one to get started.
                    </td>
                  </tr>
                ) : teachers.map((teacher) => (
                  <tr key={teacher.email}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-900">
                      {teacher.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {teacher.email}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm tabular-nums text-slate-600">
                      {teacher.phone || "Not provided"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-xs font-semibold text-indigo-700">
                      {teacher.assigned} classes
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteTeacher(teacher)}
                        className="text-sm font-semibold text-red-700 hover:underline"
                      >
                        Delete
                      </button>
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
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Temporary password
                <input
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className={inputClass}
                />
              </label>
              <button
                type="submit"
                disabled={isSaving}
                className="min-h-11 rounded-xl bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                {isSaving ? "Saving..." : "Save teacher"}
              </button>
            </form>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
