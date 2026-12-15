import Link from "next/link";

export const metadata = { title: "Teacher Profile — UniAttend Web" };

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
        <nav className="flex flex-col gap-gutter-xs">
          <Link href="/teacher/myClass" className="min-h-[44px] px-gutter-md rounded-md text-on-surface-variant hover:bg-surface-container font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]">menu_book</span><span>My Classes</span></Link>
          <Link href="/teacher/attendanceHistory" className="min-h-[44px] px-gutter-md rounded-md text-on-surface-variant hover:bg-surface-container font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]">history</span><span>Attendance History</span></Link>
          <Link href="/teacher/profile" aria-current="page" className="min-h-[44px] px-gutter-md rounded-md bg-secondary text-on-secondary font-label text-label-lg flex items-center gap-gutter-md"><span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>person</span><span>Profile</span></Link>
        </nav>
      </div>
      <div className="border-t border-surface-container-high pt-gutter-md flex items-center gap-gutter-md px-gutter-sm">
        <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label text-label-lg">EV</div>
        <div className="flex flex-col min-w-0"><span className="font-label text-label-lg text-on-surface truncate">Dr. Elena Vance</span><span className="font-body text-body-sm text-outline truncate">Computer Science</span></div>
      </div>
    </aside>

    <div className="flex-1 min-w-0 flex flex-col">
      <header className="sticky top-0 z-20 bg-surface border-b border-surface-container-high px-gutter-xl py-gutter-lg flex items-center justify-between">
        <h1 className="font-headline text-headline-lg text-on-surface">Profile</h1>
        <Link href="/login" className="min-h-[44px] px-gutter-lg rounded-md bg-error-container text-on-error-container font-label text-label-lg inline-flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px]">logout</span><span>Log out</span>
        </Link>
      </header>
      <main className="flex-1 p-gutter-xl max-w-4xl w-full mx-auto flex flex-col gap-gutter-xl">
        <section className="bg-surface rounded-lg p-gutter-xl shadow-sm border border-surface-container-high flex items-center gap-gutter-xl">
          <div className="w-24 h-24 rounded-full bg-primary text-on-primary flex items-center justify-center font-display text-display-lg shrink-0">EV</div>
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface">Dr. Elena Vance</h2>
            <p className="font-body text-body-md text-on-surface-variant">Department of Computer Science · Faculty</p>
          </div>
        </section>
        <section className="bg-surface rounded-lg p-gutter-xl shadow-sm border border-surface-container-high grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
          <div><span className="font-label text-label-sm text-on-surface-variant block">Email</span><span className="font-body text-body-md text-on-surface">elena.vance@northbridge.edu</span></div>
          <div><span className="font-label text-label-sm text-on-surface-variant block">Phone</span><span className="font-body text-body-md text-on-surface tabular-nums">+1 (555) 482-1930</span></div>
        </section>
      </main>
    </div>
  </div>



    </div>
  );
}
