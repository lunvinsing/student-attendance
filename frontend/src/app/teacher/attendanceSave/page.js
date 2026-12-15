import Link from "next/link";

export const metadata = { title: "Attendance Saved — UniAttend Web" };

export default function Page() {
  return (
    <div className="bg-background text-on-background font-body antialiased" style={{ "--background": "#F8FAFC", colorScheme: "light" }}>
  <div className="min-h-screen flex items-center justify-center p-gutter-xl" data-stitch-vh="min-h-screen===min-h-screen">
    <main className="w-full max-w-lg bg-surface rounded-lg p-10 shadow-sm border border-surface-container-high flex flex-col items-center text-center gap-gutter-xl">
      <div className="w-20 h-20 rounded-full bg-status-present-bg text-on-status-present-bg flex items-center justify-center">
        <span className="material-symbols-outlined text-[42px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Attendance saved</h1>
        <p className="font-body text-body-md text-on-surface-variant tabular-nums">CS-301 · Algorithms · Mon, Dec 14 · 09:00 AM</p>
      </div>
      <div className="w-full grid grid-cols-4 gap-gutter-md bg-background p-gutter-lg rounded-lg border border-surface-container-high">
        <div><span className="font-headline text-headline-md text-status-present tabular-nums block">31</span><span className="font-label text-label-sm text-on-surface-variant">Present</span></div>
        <div><span className="font-headline text-headline-md text-status-absent tabular-nums block">2</span><span className="font-label text-label-sm text-on-surface-variant">Absent</span></div>
        <div><span className="font-headline text-headline-md text-status-late tabular-nums block">1</span><span className="font-label text-label-sm text-on-surface-variant">Late</span></div>
        <div><span className="font-headline text-headline-md text-status-excused tabular-nums block">0</span><span className="font-label text-label-sm text-on-surface-variant">Excused</span></div>
      </div>
      <div className="w-full grid grid-cols-2 gap-gutter-md">
        <Link href="/teacher/editAttendance" className="min-h-[44px] rounded-md bg-secondary text-on-secondary font-label text-label-lg inline-flex items-center justify-center">Edit attendance</Link>
        <Link href="/teacher/myClass" className="min-h-[44px] rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center">Back to classes</Link>
      </div>
    </main>
  </div>



    </div>
  );
}
