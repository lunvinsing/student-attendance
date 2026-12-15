"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AdminShell from "../AdminShell";

const availableStudents = [
  { name: "Sofia Okafor", code: "STU-2026-053" },
  { name: "Daniel Morales", code: "STU-2026-067" },
  { name: "Emma Walsh", code: "STU-2026-082" },
];

const initialStudents = [
  { name: "Alex Rivera", code: "STU-2026-014" },
  { name: "Priya Kapoor", code: "STU-2026-029" },
  { name: "Marcus Chen", code: "STU-2026-041" },
];

const inputClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ManageClassPage() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedCodes, setSelectedCodes] = useState([]);
  const [search, setSearch] = useState("");
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [roomSchedule, setRoomSchedule] = useState("Room 402 · Mon, Wed 09:00 AM");
  const [teacher, setTeacher] = useState("Dr. Elena Vance");
  const [notice, setNotice] = useState("");

  const filteredAvailableStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return availableStudents.filter(
      (student) =>
        !students.some((enrolled) => enrolled.code === student.code) &&
        `${student.name} ${student.code}`.toLowerCase().includes(query),
    );
  }, [search, students]);

  function toggleStudent(code) {
    setSelectedCodes((current) =>
      current.includes(code)
        ? current.filter((selected) => selected !== code)
        : [...current, code],
    );
  }

  function enrollSelected() {
    const newStudents = availableStudents.filter((student) =>
      selectedCodes.includes(student.code),
    );
    setStudents((current) => [...current, ...newStudents]);
    setSelectedCodes([]);
    setIsEnrolling(false);
    setNotice(`${newStudents.length} student(s) enrolled in this demo session.`);
  }

  function saveInfo(event) {
    event.preventDefault();
    setIsEditingInfo(false);
    setNotice("Class details updated in this demo session.");
  }

  return (
    <AdminShell
      activePage="classes"
      title="Manage Class — Algorithms"
      eyebrow="CS-301 · Class details"
      actions={
        <button
          type="button"
          onClick={() => setIsEnrolling(true)}
          className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          + Enroll students
        </button>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        <Link
          href="/admin/classes"
          className="w-fit text-sm font-semibold text-indigo-700 hover:underline"
        >
          ← Back to classes
        </Link>
        {notice && (
          <p
            role="status"
            className="rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900"
          >
            {notice}
          </p>
        )}

        <section className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
          <form onSubmit={saveInfo} className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="mb-1 block text-xs font-medium text-slate-600">
                Room &amp; Schedule
              </span>
              {isEditingInfo ? (
                <input
                  aria-label="Room and schedule"
                  value={roomSchedule}
                  onChange={(event) => setRoomSchedule(event.target.value)}
                  className={`${inputClass} w-full`}
                />
              ) : (
                <span className="text-sm font-semibold text-slate-900">
                  {roomSchedule}
                </span>
              )}
            </div>
            <button
              type={isEditingInfo ? "submit" : "button"}
              onClick={() => {
                if (!isEditingInfo) setIsEditingInfo(true);
              }}
              className="min-h-10 shrink-0 rounded-xl bg-indigo-100 px-3 text-xs font-semibold text-indigo-900"
            >
              {isEditingInfo ? "Save" : "Edit info"}
            </button>
          </form>

          <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <div className="min-w-0 flex-1">
              <label
                htmlFor="assigned-teacher"
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Assigned teacher
              </label>
              <select
                id="assigned-teacher"
                value={teacher}
                onChange={(event) => {
                  setTeacher(event.target.value);
                  setNotice("Teacher changed in this demo session.");
                }}
                className={`${inputClass} w-full`}
              >
                <option>Dr. Elena Vance</option>
                <option>Prof. Maya Lin</option>
                <option>Dr. Julian Ross</option>
                <option>Prof. Amir Patel</option>
              </select>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Enrolled students ({students.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] border-collapse text-left">
              <tbody className="divide-y divide-slate-200">
                {students.map((student) => (
                  <tr key={student.code}>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                      {student.name}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-indigo-700">
                      {student.code}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setStudents((current) =>
                            current.filter((item) => item.code !== student.code),
                          );
                          setNotice(`${student.name} removed in this demo session.`);
                        }}
                        className="text-sm font-semibold text-red-700 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {isEnrolling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="enroll-students-title"
            className="flex w-full max-w-md flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="enroll-students-title"
                className="text-lg font-semibold text-slate-900"
              >
                Enroll students
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsEnrolling(false)}
                className="h-10 w-10 rounded-full bg-slate-100 text-lg"
              >
                ×
              </button>
            </div>
            <input
              type="search"
              aria-label="Search students to enroll"
              placeholder="Search students..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={inputClass}
            />
            <div className="flex max-h-60 flex-col gap-2 overflow-y-auto">
              {filteredAvailableStudents.map((student) => (
                <label
                  key={student.code}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-800"
                >
                  <span>
                    {student.name} · {student.code}
                  </span>
                  <input
                    type="checkbox"
                    checked={selectedCodes.includes(student.code)}
                    onChange={() => toggleStudent(student.code)}
                    className="h-5 w-5 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
                  />
                </label>
              ))}
              {filteredAvailableStudents.length === 0 && (
                <p className="py-4 text-sm text-slate-600">
                  No available students match.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={enrollSelected}
              disabled={selectedCodes.length === 0}
              className="min-h-11 rounded-xl bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enroll ({selectedCodes.length})
            </button>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
