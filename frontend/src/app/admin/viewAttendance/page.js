"use client";

import { useEffect, useMemo, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const statuses = ["present", "absent", "late", "excused"];
const statusClass = {
  present: "bg-green-100 text-green-900",
  absent: "bg-red-100 text-red-900",
  late: "bg-amber-100 text-amber-900",
  excused: "bg-blue-100 text-blue-900",
};
const fieldClass =
  "min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function ViewAttendancePage() {
  const [classes, setClasses] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loadedKey, setLoadedKey] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const requestKey = `${selectedDate}:${selectedClass}:${selectedStatus}`;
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
    const params = new URLSearchParams({ date: selectedDate });
    if (selectedClass) params.set("class_id", selectedClass);
    if (selectedStatus) params.set("status", selectedStatus);

    apiRequest(`/api/admin/attendance?${params}`, { signal: controller.signal })
      .then(({ records: result }) => {
        setRecords(result);
        setErrorMessage("");
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadedKey(requestKey);
        }
      });

    return () => controller.abort();
  }, [requestKey, selectedClass, selectedDate, selectedStatus]);

  const counts = useMemo(
    () =>
      Object.fromEntries(
        statuses.map((status) => [
          status,
          records.filter((record) => record.status === status).length,
        ]),
      ),
    [records],
  );

  return (
    <AdminShell
      activePage="attendance"
      title="Attendance"
      eyebrow="Recorded class attendance"
      actions={
        <div className="flex flex-wrap gap-2">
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
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            aria-label="Date"
            className={fieldClass}
          />
          <select
            aria-label="Status"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className={fieldClass}
          >
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status[0].toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      }
    >
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 sm:p-6">
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
        <section
          aria-label="Attendance totals"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {statuses.map((status) => (
            <article
              key={status}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="block text-2xl font-bold tabular-nums text-slate-900">
                {counts[status] ?? 0}
              </span>
              <span className="text-xs font-medium capitalize text-slate-600">
                {status}
              </span>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {["Student", "Code", "Class", "Date", "Status", "Marked by"].map(
                    (heading) => (
                      <th key={heading} className="px-5 py-3 text-xs font-semibold text-slate-600">
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="px-5 py-4 text-sm font-semibold">
                      {record.student.name}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-indigo-700">
                      {record.student.code}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.class.code}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{record.date}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass[record.status]}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.marked_by || "Account removed"}
                    </td>
                  </tr>
                ))}
                {!isLoading && records.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-600">
                      No attendance records match these filters.
                    </td>
                  </tr>
                )}
                {isLoading && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-sm text-slate-600">
                      Loading attendance...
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
