import Link from "next/link";

export const metadata = { title: "Teacher My Classes — UniAttend Web" };

export default function Page() {
  return (
    <div className="bg-background text-on-background font-body antialiased" style={{ "--background": "#F8FAFC", colorScheme: "light" }}>
  <div className="min-h-screen flex" data-stitch-vh="min-h-screen===min-h-screen">
    <aside className="w-64 shrink-0 bg-surface border-r border-surface-container-high min-h-screen p-gutter-lg flex flex-col justify-between" data-stitch-vh="min-h-screen===min-h-screen">
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex items-center gap-gutter-sm px-gutter-sm">
          <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center font-headline text-title-md">U</div>
          <div className="flex flex-col"><span className="font-title text-title-md text-on-surface">UniAttend</span><span className="font-label text-label-sm text-primary">Faculty Portal</span></div>
        </div>
        <nav aria-label="Teacher sidebar navigation" className="flex flex-col gap-gutter-xs">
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
      <header className="sticky top-0 z-20 bg-surface border-b border-surface-container-high px-gutter-xl py-gutter-lg flex items-center justify-between">
        <div>
          <span className="font-label text-label-sm text-on-surface-variant">Dr. Elena Vance</span>
          <h1 className="font-headline text-headline-lg text-on-surface">My Classes</h1>
        </div>
        <span className="font-label text-label-sm px-gutter-md py-gutter-xs rounded-full bg-secondary text-on-secondary tabular-nums">3 Assigned Classes</span>
      </header>

      <main className="flex-1 p-gutter-xl max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface rounded-lg p-gutter-xl shadow-sm border border-surface-container-high flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-code text-code-sm text-primary tabular-nums">CS-301</span>
                <span className="px-gutter-sm py-0.5 rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm">Today</span>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface"><Link href="/teacher/classDetail">Algorithms</Link></h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">Room 402 · Mon, Wed 09:00 AM</p>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">34 enrolled students</span>
            </div>
            <Link href="/teacher/takeAttendance" className="min-h-[44px] w-full rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px]">fact_check</span><span>Take attendance</span>
            </Link>
          </article>

          <article className="bg-surface rounded-lg p-gutter-xl shadow-sm border border-surface-container-high flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-code text-code-sm text-primary tabular-nums">CS-340</span>
                <span className="px-gutter-sm py-0.5 rounded-full bg-status-present-bg text-on-status-present-bg font-label text-label-sm">Today</span>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface"><Link href="/teacher/classDetail">Database Systems</Link></h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">Lab 205 · Mon, Thu 02:00 PM</p>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">28 enrolled students</span>
            </div>
            <Link href="/teacher/takeAttendance" className="min-h-[44px] w-full rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px]">fact_check</span><span>Take attendance</span>
            </Link>
          </article>

          <article className="bg-surface rounded-lg p-gutter-xl shadow-sm border border-surface-container-high flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-code text-code-sm text-primary tabular-nums">CS-355</span>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface"><Link href="/teacher/classDetail">Operating Systems</Link></h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">Room 318 · Tue, Thu 10:30 AM</p>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">31 enrolled students</span>
            </div>
            <Link href="/teacher/takeAttendance" className="min-h-[44px] w-full rounded-md bg-secondary text-on-secondary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px]">fact_check</span><span>Take attendance</span>
            </Link>
          </article>
        </div>
      </main>
    </div>
  </div>



    </div>
  );
}
