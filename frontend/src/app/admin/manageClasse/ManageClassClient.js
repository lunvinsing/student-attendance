"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ManageClassPage({ classId }) {
  const router = useRouter();
  const [courseClass, setCourseClass] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loadedId, setLoadedId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const isLoading = Boolean(classId) && loadedId !== classId;

  useEffect(() => {
    if (!classId) {
      return;
    }

    const controller = new AbortController();

    async function loadData() {
      try {
        const [classResult, teacherResult] = await Promise.all([
          apiRequest(`/api/admin/classes/${classId}`, { signal: controller.signal }),
          apiRequest("/api/admin/teachers", { signal: controller.signal }),
        ]);
        setCourseClass(classResult.courseClass);
        setTeachers(teacherResult.teachers);
        setAvailableStudents(classResult.availableStudents);
        setSelectedIds(classResult.courseClass.students.map((student) => student.id));
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadedId(classId);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, [classId]);

  function updateField(event) {
    setCourseClass((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function saveClass(event) {
    event.preventDefault();
    setErrorMessage("");
    setNotice("");
    setIsSaving(true);

    try {
      const { courseClass: updated } = await apiRequest(
        `/api/admin/classes/${classId}`,
        {
          method: "PUT",
          body: {
            code: courseClass.code,
            name: courseClass.name,
            room: courseClass.room,
            schedule: courseClass.schedule,
            teacher_id: Number(courseClass.teacher_id),
          },
        },
      );
      setCourseClass((current) => ({ ...current, ...updated }));
      setNotice("Class details saved.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function saveEnrollment() {
    setErrorMessage("");
    setNotice("");
    setIsSaving(true);

    try {
      const result = await apiRequest(
        `/api/admin/classes/${classId}/students`,
        { method: "PUT", body: { student_ids: selectedIds } },
      );
      setCourseClass(result.courseClass);
      setAvailableStudents(result.availableStudents);
      setSelectedIds(result.courseClass.students.map((student) => student.id));
      setNotice("Class roster saved.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteClass() {
    if (!window.confirm(`Delete ${courseClass.name} and its attendance records?`)) {
      return;
    }

    try {
      await apiRequest(`/api/admin/classes/${classId}`, { method: "DELETE" });
      router.push("/admin/classes");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  const students = [
    ...(courseClass?.students ?? []).map((student) => ({ ...student, enrolled: true })),
    ...availableStudents.map((student) => ({ ...student, enrolled: false })),
  ];

  return (
    <AdminShell
      activePage="classes"
      title={courseClass?.name || "Manage class"}
      eyebrow={courseClass?.code || "Class details"}
      actions={
        courseClass && (
          <button
            type="button"
            onClick={deleteClass}
            className="min-h-11 rounded-xl bg-red-100 px-4 text-sm font-semibold text-red-900 hover:bg-red-200"
          >
            Delete class
          </button>
        )
      }
    >
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 p-4 sm:p-6">
        <Link
          href="/admin/classes"
          className="w-fit text-sm font-semibold text-indigo-700 hover:underline"
        >
          ← Back to classes
        </Link>

        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-900">
            {notice}
          </p>
        )}
        {isLoading ? (
          <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            Loading class...
          </p>
        ) : !courseClass ? (
          <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            Select a class from the class list to manage it.
          </p>
        ) : (
          <>
            <form
              onSubmit={saveClass}
              className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
            >
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Class name
                <input
                  name="name"
                  value={courseClass.name}
                  onChange={updateField}
                  required
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Class code
                <input
                  name="code"
                  value={courseClass.code}
                  onChange={updateField}
                  required
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Room
                <input
                  name="room"
                  value={courseClass.room || ""}
                  onChange={updateField}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Schedule
                <input
                  name="schedule"
                  value={courseClass.schedule || ""}
                  onChange={updateField}
                  placeholder="Mon, Wed · 09:00 AM"
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">
                Assigned teacher
                <select
                  name="teacher_id"
                  value={courseClass.teacher_id || ""}
                  onChange={updateField}
                  required
                  disabled={!teachers.length}
                  className={fieldClass}
                >
                  {!teachers.length && (
                    <option value="">Create a teacher account first</option>
                  )}
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name} · {teacher.email}
                    </option>
                  ))}
                </select>
              </label>
              {!teachers.length && (
                <p className="text-sm text-slate-600 sm:col-span-2">
                  No teacher accounts are available to assign.
                </p>
              )}
              <div className="flex justify-end sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="min-h-11 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white disabled:opacity-50"
                >
                  Save class details
                </button>
              </div>
            </form>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold">
                    Enrolled students ({selectedIds.length})
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Select the students who belong to this class.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={saveEnrollment}
                  disabled={isSaving}
                  className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save roster"}
                </button>
              </div>
              {students.length === 0 ? (
                <p className="text-sm text-slate-600">
                  No student records exist yet. Add students from the student directory.
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {students.map((student) => (
                    <label
                      key={student.id}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 text-sm"
                    >
                      <span>
                        <span className="block font-medium">{student.name}</span>
                        <span className="font-mono text-xs text-slate-500">
                          {student.code}
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(student.id)}
                        onChange={() =>
                          setSelectedIds((current) =>
                            current.includes(student.id)
                              ? current.filter((id) => id !== student.id)
                              : [...current, student.id],
                          )
                        }
                        className="h-5 w-5 accent-indigo-700"
                      />
                    </label>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </AdminShell>
  );
}
