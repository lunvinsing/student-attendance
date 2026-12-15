"use client";

import { useState } from "react";
import Link from "next/link";

const students = [
  { id: "STU-2026-014", name: "Alex Rivera", status: "present" },
  { id: "STU-2026-029", name: "Priya Kapoor", status: "absent" },
  { id: "STU-2026-041", name: "Marcus Chen", status: "late" },
  { id: "STU-2026-053", name: "Sofia Okafor", status: "present" },
  { id: "STU-2026-067", name: "Daniel Morales", status: "present" },
  { id: "STU-2026-082", name: "Emma Walsh", status: "present" },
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
  const counts = Object.values(statuses).reduce(
    (total, status) => ({ ...total, [status]: total[status] + 1 }),
    { present: 0, absent: 0, late: 0, excused: 0 }
  );


  function updateStatus(studentId, status) {
    setStatuses((currentStatuses) => ({
      ...currentStatuses,
      [studentId]: status,
    }));
  }

  function markAllPresent() {
    setStatuses(
      Object.fromEntries(students.map((student) => [student.id, "present"]))
    );
  }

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
          <Link href="/teacher/myClass" aria-current="page" className="min-h-[44px] px-gutter-md rounded-md bg-secondary text-on-secondary font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span><span>My Classes</span></Link>
          <Link href="/teacher/attendanceHistory" className="min-h-[44px] px-gutter-md rounded-md text-on-surface-variant hover:bg-surface-container font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]">history</span><span>Attendance History</span></Link>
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
          <Link href="/teacher/myClass" aria-label="Back" className="w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">arrow_back</span></Link>
          <div>
            <span className="font-code text-code-sm text-primary tabular-nums">CS-301 · Room 402 · Mon, Dec 14 · 09:00 AM</span>
            <h1 className="font-headline text-headline-lg text-on-surface">Take Attendance — Algorithms</h1>
          </div>
        </div>
        <div className="flex items-center gap-gutter-md">
          <button id="web-mark-all" type="button" onClick={markAllPresent} className="min-h-[44px] px-gutter-lg rounded-md bg-secondary text-on-secondary font-label text-label-lg inline-flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[18px]">done_all</span><span>Mark all present</span>
          </button>
          <Link href="/teacher/attendanceSave" className="min-h-[44px] px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center gap-gutter-sm shadow-sm">
            <span className="material-symbols-outlined text-[20px]">save</span><span>Save attendance</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        
        <div className="bg-surface rounded-lg p-gutter-lg shadow-sm border border-surface-container-high flex items-center justify-between">
          <span id="web-att-counter" className="font-title text-title-md text-on-surface tabular-nums">{counts.present} present · {counts.absent} absent · {counts.late} late · {counts.excused} excused</span>
          <span className="font-label text-label-sm px-gutter-md py-gutter-xs rounded-full bg-secondary text-on-secondary tabular-nums">{students.length} students</span>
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
                            onClick={() => updateStatus(student.id, status)}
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
