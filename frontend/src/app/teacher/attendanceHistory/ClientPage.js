"use client";

import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [selectedSession, setSelectedSession] = useState(null);


  return (
    <div className="bg-background text-on-background font-body antialiased" style={{ "--background": "#F8FAFC", colorScheme: "light" }}>
  <div className="min-h-screen flex relative" data-stitch-vh="min-h-screen===min-h-screen">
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
        <div>
          <span className="font-label text-label-sm text-on-surface-variant">Dr. Elena Vance</span>
          <h1 className="font-headline text-headline-lg text-on-surface">Attendance History</h1>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <select aria-label="Filter by class" className="min-h-[44px] rounded-md border border-outline-variant bg-background px-gutter-md font-body text-body-sm text-on-surface">
            <option>All classes</option><option>CS-301 · Algorithms</option><option>CS-340 · Database Systems</option>
          </select>
          <select aria-label="Date range" className="min-h-[44px] rounded-md border border-outline-variant bg-background px-gutter-md font-body text-body-sm text-on-surface">
            <option>Last 7 days</option><option>Last 30 days</option><option>Fall 2026</option>
          </select>
        </div>
      </header>

      <main className="flex-1 p-gutter-xl max-w-6xl w-full mx-auto">
        <section className="bg-surface rounded-lg shadow-sm border border-surface-container-high overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-surface-container-high">
              <tr>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Class</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Date &amp; Time</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Counts</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              <tr>
                <td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">CS-301 · Algorithms</td>
                <td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant tabular-nums">Mon, Dec 14 · 09:00 AM</td>
                <td className="px-gutter-xl py-gutter-md"><div className="flex gap-gutter-xs"><span className="px-gutter-sm py-0.5 rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm tabular-nums">31 P</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-absent-bg text-on-status-absent-bg font-label text-label-sm tabular-nums">2 A</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-late-bg text-on-status-late-bg font-label text-label-sm tabular-nums">1 L</span></div></td>
                <td className="px-gutter-xl py-gutter-md text-right"><button type="button" onClick={() => setSelectedSession({ course: "CS-301 · Algorithms", date: "Mon, Dec 14 · 09:00 AM" })} className="font-label text-label-lg text-primary">View summary</button></td>
              </tr>
              <tr>
                <td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">CS-340 · Database Systems</td>
                <td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant tabular-nums">Fri, Dec 11 · 02:00 PM</td>
                <td className="px-gutter-xl py-gutter-md"><div className="flex gap-gutter-xs"><span className="px-gutter-sm py-0.5 rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm tabular-nums">26 P</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-excused-bg text-on-status-excused-bg font-label text-label-sm tabular-nums">2 E</span></div></td>
                <td className="px-gutter-xl py-gutter-md text-right"><button type="button" onClick={() => setSelectedSession({ course: "CS-340 · Database Systems", date: "Fri, Dec 11 · 02:00 PM" })} className="font-label text-label-lg text-primary">View summary</button></td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>

    <div id="w-sum-modal" hidden={!selectedSession} role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-on-background/40 flex items-center justify-center p-gutter-lg">
      <div className="w-full max-w-md bg-surface rounded-lg p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <div><h2 className="font-headline text-headline-md text-on-surface">Session summary</h2><p className="font-body text-body-sm text-on-surface-variant tabular-nums">{selectedSession?.course} · {selectedSession?.date}</p></div>
          <button id="close-w-sum" type="button" aria-label="Close" onClick={() => setSelectedSession(null)} className="w-[44px] h-[44px] rounded-full bg-surface-container inline-flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">close</span></button>
        </div>
        <div className="divide-y divide-surface-container-high border-t border-b border-surface-container-high">
          <div className="py-gutter-sm flex justify-between"><span>Alex Rivera</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm">Present</span></div>
          <div className="py-gutter-sm flex justify-between"><span>Priya Kapoor</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-absent-bg text-on-status-absent-bg font-label text-label-sm">Absent</span></div>
          <div className="py-gutter-sm flex justify-between"><span>Marcus Chen</span><span className="px-gutter-sm py-0.5 rounded-full bg-status-late-bg text-on-status-late-bg font-label text-label-sm">Late</span></div>
        </div>
        <Link href="/teacher/editAttendance" className="min-h-[44px] w-full rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center">Edit attendance</Link>
      </div>
    </div>
  </div>
  



    </div>
  );
}
