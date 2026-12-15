"use client";

import { useMemo, useState } from "react";
import AdminShell from "../AdminShell";

const attendanceRecords = [
  {
    name: "Alex Rivera",
    code: "STU-2026-014",
    session: "Mon, Dec 14 · 09:00 AM",
    status: "Present",
    classCode: "CS-301",
  },
  {
    name: "Priya Kapoor",
    code: "STU-2026-029",
    session: "Mon, Dec 14 · 09:00 AM",
    status: "Absent",
    classCode: "CS-301",
  },
  {
    name: "Marcus Chen",
    code: "STU-2026-041",
    session: "Mon, Dec 14 · 09:00 AM",
    status: "Late",
    classCode: "CS-301",
  },
];

const statusColors = {
  Present: "bg-green-100 text-green-900",
  Absent: "bg-red-100 text-red-900",
  Late: "bg-amber-100 text-amber-900",
  Excused: "bg-blue-100 text-blue-900",
};

const filterClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ViewAttendancePage() {
  const [selectedClass, setSelectedClass] = useState("CS-301");
  const [selectedDate, setSelectedDate] = useState("2026-12-14");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");

  const rows = useMemo(
    () =>
      attendanceRecords.filter(
        (record) =>
          (selectedClass === "All classes" ||
            record.classCode === selectedClass) &&
          (selectedStatus === "All statuses" ||
            record.status === selectedStatus),
      ),
    [selectedClass, selectedStatus],
  );

  const counts = rows.reduce(
    (result, row) => {
      result[row.status] += 1;
      return result;
    },
    { Present: 0, Absent: 0, Late: 0, Excused: 0 },
  );

  const stats = [
    { label: "Present", value: counts.Present, color: "text-green-700" },
    { label: "Absent", value: counts.Absent, color: "text-red-700" },
    { label: "Late", value: counts.Late, color: "text-amber-700" },
    { label: "Excused", value: counts.Excused, color: "text-blue-700" },
  ];

  return (
    <AdminShell
      activePage="attendance"
      title="View Attendance"
      eyebrow="Class records"
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Class"
            value={selectedClass}
            onChange={(event) => setSelectedClass(event.target.value)}
            className={filterClass}
          >
            <option value="CS-301">CS-301 · Algorithms</option>
            <option value="MATH-204">MATH-204 · Linear Algebra</option>
            <option value="All classes">All classes</option>
          </select>
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            aria-label="Date"
            className={filterClass}
          />
          <select
            aria-label="Status"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className={filterClass}
          >
            <option>All statuses</option>
            <option>Present</option>
            <option>Absent</option>
            <option>Late</option>
            <option>Excused</option>
          </select>
        </div>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        <p className="text-sm text-slate-600">
          {selectedDate
            ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
                "en-US",
                { weekday: "long", month: "short", day: "numeric", year: "numeric" },
              )
            : "Select a date"}
        </p>
        <section
          aria-label="Attendance totals"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className={`block text-2xl font-bold tabular-nums ${stat.color}`}>
                {stat.value}
              </span>
              <span className="text-xs font-medium text-slate-600">
                {stat.label}
              </span>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Student", "Code", "Session", "Status"].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-3 text-xs font-semibold text-slate-600"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr key={row.code}>
                    <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-indigo-700">
                      {row.code}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                      {row.session}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColors[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-sm text-slate-600"
                    >
                      No attendance records match these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        <p className="text-xs text-slate-500">
          Attendance shown is sample data for the UI demo.
        </p>
      </main>
    </AdminShell>
  );
}
