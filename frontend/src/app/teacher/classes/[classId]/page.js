"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import SignOutButton from "../../../SignOutButton";
import Image from "next/image";
import SchoolIdentity from "../../../SchoolIdentity";
import { apiRequest } from "../../../api";

const statuses = [
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "late", label: "Late" },
  { value: "excused", label: "Excused" },
];

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function TeacherClassAttendancePage() {
  const { classId } = useParams();
  const [date, setDate] = useState(today);
  const [courseClass, setCourseClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAttendance() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const result = await apiRequest(
          `/api/teacher/classes/${classId}/attendance?date=${encodeURIComponent(date)}`,
          { signal: controller.signal },
        );
        setCourseClass(result.class);
        setStudents(result.students);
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

    loadAttendance();
    return () => controller.abort();
  }, [classId, date]);

  function setStudentStatus(studentId, status) {
    setStudents((current) =>
      current.map((student) =>
        student.id === studentId ? { ...student, status } : student,
      ),
    );
    setNotice("");
  }

  async function saveAttendance() {
    setErrorMessage("");
    setNotice("");
    setIsSaving(true);

    try {
      await apiRequest(`/api/teacher/classes/${classId}/attendance`, {
        method: "PUT",
        body: {
          date,
          records: students.map(({ id, status }) => ({
            student_id: id,
            status,
          })),
        },
      });
      setNotice("Attendance saved.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  const hasStudents = students.length > 0;
  const allMarked = hasStudents && students.every((student) => student.status);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div>
          <p className="text-xs font-medium text-indigo-700">
            <span className="inline-flex items-center gap-2">
              <Image
                src="/school-attendance-mark.png"
                alt=""
                width={24}
                height={24}
                className="rounded"
              />
              School Attendance · <SchoolIdentity />
            </span>
          </p>
          <h1 className="text-xl font-bold tracking-tight">
            {courseClass?.code || "Class attendance"}
          </h1>
        </div>
        <SignOutButton />
      </header>
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-5 sm:p-8">
        <Link
          href="/teacher/dashboard"
          className="w-fit text-sm font-semibold text-indigo-700 hover:underline"
        >
          ← Your classes
        </Link>

        {courseClass && (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">{courseClass.name}</h2>
              <p className="text-sm text-slate-600">
                {courseClass.room || "Room not set"}
                {courseClass.schedule ? ` · ${courseClass.schedule}` : ""}
              </p>
            </div>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Attendance date
              <input
                type="date"
                value={date}
                onChange={(event) => {
                  setDate(event.target.value);
                  setNotice("");
                }}
                className="min-h-11 rounded-xl border border-slate-300 bg-white px-3"
              />
            </label>
          </div>
        )}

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

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-600">Student</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-600">Code</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {students.map((student) => (
                  <tr key={student.id}>
                    <td className="px-5 py-4 text-sm font-semibold">{student.name}</td>
                    <td className="px-5 py-4 font-mono text-xs text-indigo-700">
                      {student.code}
                    </td>
                    <td className="px-5 py-3">
                      <select
                        aria-label={`Attendance for ${student.name}`}
                        value={student.status || ""}
                        onChange={(event) =>
                          setStudentStatus(student.id, event.target.value)
                        }
                        className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
                      >
                        <option value="">Select status</option>
                        {statuses.map((status) => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {!isLoading && students.length === 0 && !errorMessage && (
                  <tr>
                    <td colSpan={3} className="px-5 py-8 text-center text-sm text-slate-600">
                      No students are enrolled in this class.
                    </td>
                  </tr>
                )}
                {isLoading && (
                  <tr>
                    <td colSpan={3} className="px-5 py-8 text-sm text-slate-600">
                      Loading class roster...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={!allMarked || isSaving || isLoading}
            onClick={saveAttendance}
            className="min-h-11 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save attendance"}
          </button>
        </div>
      </section>
    </main>
  );
}
