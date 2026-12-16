"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

const statusClass = {
  present: "bg-green-100 text-green-900",
  absent: "bg-red-100 text-red-900",
  late: "bg-amber-100 text-amber-900",
  excused: "bg-blue-100 text-blue-900",
};

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    apiRequest("/api/admin/dashboard", { signal: controller.signal })
      .then(setDashboard)
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      });

    return () => controller.abort();
  }, []);

  const statistics = dashboard
    ? [
        { label: "Students", value: dashboard.students, href: "/admin/student" },
        { label: "Teachers", value: dashboard.teachers, href: "/admin/teacher" },
        { label: "Classes", value: dashboard.classes, href: "/admin/classes" },
        {
          label: "Today's attendance",
          value: `${dashboard.attendance_rate}%`,
          href: "/admin/viewAttendance",
        },
      ]
    : [];

  return (
    <AdminShell activePage="dashboard" title="Dashboard">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 sm:p-6">
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}

        <section
          aria-label="Attendance system overview"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {statistics.map((statistic) => (
            <Link
              key={statistic.label}
              href={statistic.href}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300"
            >
              <span className="block text-sm font-medium text-slate-600">
                {statistic.label}
              </span>
              <span className="mt-3 block text-3xl font-bold tabular-nums text-slate-900">
                {statistic.value}
              </span>
            </Link>
          ))}
          {!dashboard &&
            !errorMessage &&
            Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold">Recent attendance updates</h2>
          </div>
          {dashboard?.recent_attendance.length ? (
            <div className="divide-y divide-slate-100">
              {dashboard.recent_attendance.map((record) => (
                <div
                  key={record.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{record.student.name}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      {record.student.code} · {record.class.code} · {record.date}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass[record.status]}`}
                  >
                    {record.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-5 py-8 text-sm text-slate-600">
              {dashboard
                ? "No attendance has been recorded yet."
                : "Loading dashboard data..."}
            </p>
          )}
        </section>
      </main>
    </AdminShell>
  );
}
