"use client";

import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function firstDayOfMonth() {
  return `${today().slice(0, 7)}-01`;
}

export default function ReportsPage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);
  const [rows, setRows] = useState([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const requestKey = `${startDate}:${endDate}:${selectedClass}`;
  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    const controller = new AbortController();

    apiRequest("/api/admin/classes", { signal: controller.signal })
      .then(({ classes: result }) => setClasses(result))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ start_date: startDate, end_date: endDate });
    if (selectedClass) params.set("class_id", selectedClass);

    apiRequest(`/api/admin/reports?${params}`, { signal: controller.signal })
      .then(({ rows: result }) => {
        setRows(result);
        setErrorMessage("");
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
          setRows([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadedKey(requestKey);
        }
      });

    return () => controller.abort();
  }, [endDate, requestKey, selectedClass, startDate]);

  function exportCsv() {
    const header = [
      "Class",
      "Student",
      "Code",
      "Present",
      "Absent",
      "Late",
      "Excused",
      "Attendance rate",
    ];
    const csvRows = rows.map((row) => [
      row.class.code,
      row.student.name,
      row.student.code,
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
    link.download = `attendance-report-${startDate}-to-${endDate}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setNotice("Attendance report downloaded.");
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
          disabled={!rows.length}
          className="min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
        >
          Export CSV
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
          <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-900">
            {notice}
          </p>
        )}
        <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
          <select
            aria-label="Class"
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
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            Start date
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            End date
            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className={fieldClass}
            />
          </label>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Class", "Student", "Present", "Absent", "Late", "Excused", "Rate"].map(
                    (heading) => (
                      <th key={heading} className="px-4 py-3 text-center text-xs font-semibold text-slate-600 first:text-left">
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr key={`${row.class.id}-${row.student.id}`}>
                    <td className="px-4 py-4 font-mono text-xs text-indigo-700">
                      {row.class.code}
                    </td>
                    <td className="px-4 py-4">
                      <span className="block text-sm font-semibold">{row.student.name}</span>
                      <span className="font-mono text-xs text-slate-500">
                        {row.student.code}
                      </span>
                    </td>
                    {[row.present, row.absent, row.late, row.excused].map(
                      (value, index) => (
                        <td key={index} className="px-4 py-4 text-center text-sm tabular-nums">
                          {value}
                        </td>
                      ),
                    )}
                    <td className="px-4 py-4 text-right text-sm font-semibold tabular-nums">
                      {row.rate}%
                    </td>
                  </tr>
                ))}
                {!isLoading && rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-600">
                      No attendance data exists for this date range.
                    </td>
                  </tr>
                )}
                {isLoading && (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-sm text-slate-600">
                      Loading report...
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
