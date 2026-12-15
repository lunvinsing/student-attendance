"use client";

import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [activeTab, setActiveTab] = useState("students");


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
            <span className="font-code text-code-sm text-primary tabular-nums">CS-301 · Room 402 · Mon, Wed 09:00 AM</span>
            <h1 className="font-headline text-headline-lg text-on-surface">Algorithms</h1>
          </div>
        </div>
        <Link href="/teacher/newSession" className="min-h-[44px] px-gutter-lg rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px]">add</span><span>New session</span>
        </Link>
      </header>

      <main className="flex-1 p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <div role="tablist" className="bg-surface-container p-1 rounded-md inline-flex gap-1">
            <button
              id="wt-tab-stu"
              type="button"
              role="tab"
              aria-selected={activeTab === "students"}
              onClick={() => setActiveTab("students")}
              className={`min-h-[40px] px-gutter-lg rounded-sm font-label text-label-lg ${
                activeTab === "students"
                  ? "bg-surface text-primary shadow-sm"
                  : "text-on-surface-variant"
              }`}
            >
              Students (34)
            </button>
            <button
              id="wt-tab-ses"
              type="button"
              role="tab"
              aria-selected={activeTab === "sessions"}
              onClick={() => setActiveTab("sessions")}
              className={`min-h-[40px] px-gutter-lg rounded-sm font-label text-label-lg ${
                activeTab === "sessions"
                  ? "bg-surface text-primary shadow-sm"
                  : "text-on-surface-variant"
              }`}
            >
              Sessions (18)
            </button>
          </div>
          <label className="relative flex items-center w-72">
            <span className="material-symbols-outlined text-outline text-[20px] absolute left-gutter-md pointer-events-none">search</span>
            <input type="search" placeholder="Search students..." className="min-h-[44px] w-full rounded-md border border-outline-variant bg-surface pl-10 pr-gutter-md font-body text-body-md text-on-surface" />
          </label>
        </div>

        <section id="wt-panel-stu" role="tabpanel" hidden={activeTab !== "students"} className="bg-surface rounded-lg shadow-sm border border-surface-container-high overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-surface-container-high">
              <tr>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Student</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Code</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Email</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant text-right">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              <tr><td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">Alex Rivera</td><td className="px-gutter-xl py-gutter-md font-code text-code-sm text-primary tabular-nums">STU-2026-014</td><td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant">alex.rivera@northbridge.edu</td><td className="px-gutter-xl py-gutter-md text-right"><span className="px-gutter-md py-gutter-xs rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm tabular-nums">96%</span></td></tr>
              <tr><td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">Priya Kapoor</td><td className="px-gutter-xl py-gutter-md font-code text-code-sm text-primary tabular-nums">STU-2026-029</td><td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant">priya.kapoor@northbridge.edu</td><td className="px-gutter-xl py-gutter-md text-right"><span className="px-gutter-md py-gutter-xs rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm tabular-nums">92%</span></td></tr>
              <tr><td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface">Marcus Chen</td><td className="px-gutter-xl py-gutter-md font-code text-code-sm text-primary tabular-nums">STU-2026-041</td><td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant">marcus.chen@northbridge.edu</td><td className="px-gutter-xl py-gutter-md text-right"><span className="px-gutter-md py-gutter-xs rounded-full bg-status-late-bg text-on-status-late-bg font-label text-label-sm tabular-nums">84%</span></td></tr>
            </tbody>
          </table>
        </section>

        <section id="wt-panel-ses" role="tabpanel" hidden={activeTab !== "sessions"} className="bg-surface rounded-lg shadow-sm border border-surface-container-high overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-surface-container-high">
              <tr>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Date &amp; Time</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant">Summary</th>
                <th className="px-gutter-xl py-gutter-md font-label text-label-sm text-on-surface-variant text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              <tr><td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface tabular-nums">Mon, Dec 14 · 09:00 AM</td><td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant tabular-nums">31 present · 2 absent · 1 late</td><td className="px-gutter-xl py-gutter-md text-right"><Link href="/teacher/editAttendance" className="font-label text-label-lg text-primary">Edit</Link></td></tr>
              <tr><td className="px-gutter-xl py-gutter-md font-title text-title-md text-on-surface tabular-nums">Wed, Dec 09 · 09:00 AM</td><td className="px-gutter-xl py-gutter-md font-body text-body-md text-on-surface-variant tabular-nums">32 present · 1 absent · 1 excused</td><td className="px-gutter-xl py-gutter-md text-right"><Link href="/teacher/editAttendance" className="font-label text-label-lg text-primary">Edit</Link></td></tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  </div>
  



    </div>
  );
}
