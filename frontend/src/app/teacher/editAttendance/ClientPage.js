"use client";

import { useState } from "react";
import Link from "next/link";

const students = [
  { id: "STU-2026-014", name: "Alex Rivera", status: "present" },
  { id: "STU-2026-029", name: "Priya Kapoor", status: "absent" },
  { id: "STU-2026-041", name: "Marcus Chen", status: "late" },
];

const attendanceStatuses = ["present", "absent", "late", "excused"];
const selectedStatusClasses = {
  present: "bg-status-present text-on-status-present",
  absent: "bg-status-absent text-on-status-absent",
  late: "bg-status-late text-on-status-late",
  excused: "bg-status-excused text-on-status-excused",
};

export default function Page() {
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(students.map((student) => [student.id, student.status]))
  );


  return (
    <div className="bg-background text-on-background font-body antialiased" style={{ "--background": "#F8FAFC", colorScheme: "light" }}>
  <div className="min-h-screen flex" data-stitch-vh="min-h-screen===min-h-screen">
    <aside className="w-64 shrink-0 bg-surface border-r border-surface-container-high min-h-screen p-gutter-lg flex flex-col justify-between" data-stitch-vh="min-h-screen===min-h-screen">
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex items-center gap-gutter-sm px-gutter-sm">
          <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center font-headline text-title-md">U</div>
          <div className="flex flex-col"><span className="font-title text-title-md text-on-surface">UniAttend</span><span className="font-label text-label-sm text-primary">Faculty Portal</span></div>
        </div>
        <nav className="flex flex-col gap-gutter-xs">
          <Link href="/teacher/myClass" className="min-h-[44px] px-gutter-md rounded-md text-on-surface-variant hover:bg-surface-container font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]">menu_book</span><span>My Classes</span></Link>
          <Link href="/teacher/attendanceHistory" aria-current="page" className="min-h-[44px] px-gutter-md rounded-md bg-secondary text-on-secondary font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>history</span><span>Attendance History</span></Link>
          <Link href="/teacher/profile" className="min-h-[44px] px-gutter-md rounded-md text-on-surface-variant hover:bg-surface-container font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]">person</span><span>Profile</span></Link>
        </nav>
      </div>
      <div className="border-t border-surface-container-high pt-gutter-md flex items-center gap-gutter-md px-gutter-sm">
        <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label text-label-lg">EV</div>
        <div className="flex flex-col min-w-0"><span className="font-label text-label-lg text-on-surface truncate">Dr. Elena Vance</span><span className="font-body text-body-sm text-outline truncate">Computer Science</span></div>
      </div>
    </aside>

    <div className="flex-1 min-w-0 flex flex-col">
      <header className="sticky top-0 z-20 bg-surface border-b border-surface-container-high px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <Link href="/teacher/attendanceHistory" aria-label="Back" className="w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
          <div>
            <span className="font-code text-code-sm text-primary tabular-nums">CS-301 · Edit Mode · Mon, Dec 14</span>
            <h1 className="font-headline text-headline-lg text-on-surface">Edit Attendance — Algorithms</h1>
          </div>
        </div>
        <Link href="/teacher/attendanceSave" className="min-h-[44px] px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center gap-gutter-sm shadow-sm">
          <span className="material-symbols-outlined text-[20px]">save</span><span>Update attendance</span>
        </Link>
      </header>

      <main className="flex-1 p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div role="status" className="rounded-lg bg-secondary border border-primary/15 px-gutter-lg py-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-[20px]">history</span>
          <span className="font-label text-label-lg text-on-secondary tabular-nums">Last saved Mon, Dec 14 at 09:42 AM</span>
        </div>

        <section className="bg-surface rounded-lg shadow-sm border border-surface-container-high overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-surface-container-high">
              <tr>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Student</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Code</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">{student.name}</td>
                  <td className="px-gutter-xl py-gutter-md font-code text-code-sm text-on-surface-variant tabular-nums">{student.id}</td>
                  <td className="px-gutter-xl py-gutter-md text-right">
                    <div className="inline-grid grid-cols-4 gap-1">
                      {attendanceStatuses.map((status) => {
                        const selected = statuses[student.id] === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setStatuses((currentStatuses) => ({
                                ...currentStatuses,
                                [student.id]: status,
                              }))
                            }
                            className={`min-h-[40px] px-gutter-md rounded-sm font-label text-label-sm ${
                              selected
                                ? selectedStatusClasses[status]
                                : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {status[0].toUpperCase() + status.slice(1)}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  </div>



    </div>
  );
}
