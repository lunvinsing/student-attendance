"use client";

import { useMemo, useState } from "react";
import AdminShell from "../AdminShell";

const reportRows = [
  {
    name: "Alex Rivera",
    code: "STU-2026-014",
    present: 23,
    absent: 0,
    late: 1,
    excused: 0,
    rate: 96,
    classCode: "CS-301",
  },
  {
    name: "Priya Kapoor",
    code: "STU-2026-029",
    present: 21,
    absent: 1,
    late: 1,
    excused: 1,
    rate: 92,
    classCode: "CS-301",
  },
  {
    name: "Marcus Chen",
    code: "STU-2026-041",
    present: 15,
    absent: 6,
    late: 2,
    excused: 1,
    rate: 68,
    classCode: "CS-301",
  },
];

const filterClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function ReportsPage() {
  const [selectedClass, setSelectedClass] = useState("CS-301");
  const [startDate, setStartDate] = useState("2026-09-01");
  const [endDate, setEndDate] = useState("2026-12-14");
  const [notice, setNotice] = useState("");

  const rows = useMemo(
    () =>
      reportRows.filter(
        (row) => selectedClass === "All classes" || row.classCode === selectedClass,
      ),
    [selectedClass],
  );

  function exportCsv() {
    const header = [
      "Student",
      "Code",
      "Present",
      "Absent",
      "Late",
      "Excused",
      "Attendance rate",
    ];
    const csvRows = rows.map((row) => [
      row.name,
      row.code,
      row.present,
      row.absent,
      row.late,
      row.excused,
      `${row.rate}%`,
    ]);
    const csv = [header, ...csvRows]
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
      )
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `attendance-report-${selectedClass.toLowerCase()}-${startDate}-to-${endDate}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setNotice("CSV downloaded with the current demo report data.");
  }

  return (
    <AdminShell
      activePage="reports"
      title="Reports"
      eyebrow="Attendance analytics"
      actions={
        <button
          type="button"
          onClick={exportCsv}
          className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          ↓ <span className="ml-1">Export CSV</span>
        </button>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        {notice && (
          <p
            role="status"
            className="rounded-xl bg-green-50 p-3 text-sm text-green-800"
          >
            {notice}
          </p>
        )}
        <section className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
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
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            aria-label="Start date"
            className={filterClass}
          />
          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            aria-label="End date"
            className={filterClass}
          />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Student", "Present", "Absent", "Late", "Excused", "Rate"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-center text-xs font-semibold text-slate-600 first:px-5 first:text-left"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr
                    key={row.code}
                    className={row.rate < 75 ? "border-l-4 border-red-700" : ""}
                  >
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="block text-sm font-semibold text-slate-900">
                        {row.name}
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          row.rate < 75 ? "text-red-700" : "text-slate-500"
                        }`}
                      >
                        {row.code}
                        {row.rate < 75 ? " · Below 75%" : ""}
                      </span>
                    </td>
                    {[row.present, row.absent, row.late, row.excused].map(
                      (value, index) => (
                        <td
                          key={`${row.code}-${index}`}
                          className="px-4 py-4 text-center text-sm font-semibold tabular-nums text-slate-700"
                        >
                          {value}
                        </td>
                      ),
                    )}
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                          row.rate < 75
                            ? "bg-red-100 text-red-900"
                            : "bg-green-100 text-green-900"
                        }`}
                      >
                        {row.rate}%
                      </span>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-sm text-slate-600"
                    >
                      No report data is available for this class in the demo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        <p className="text-xs text-slate-500">
          Report contains sample attendance data for the selected date range.
        </p>
      </main>
    </AdminShell>
  );
}
