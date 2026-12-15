"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Page() {
  const router = useRouter();


  function handleSubmit(event) {
    event.preventDefault();
    router.push("/teacher/takeAttendance");
  }

  return (
    <div className="bg-background text-on-background font-body antialiased" style={{ "--background": "#F8FAFC", colorScheme: "light" }}>
  <div className="min-h-screen flex relative" data-stitch-vh="min-h-screen===min-h-screen">
    
    <aside className="w-64 shrink-0 bg-surface border-r border-surface-container-high min-h-screen p-gutter-lg opacity-40" aria-hidden="true" data-stitch-vh="min-h-screen===min-h-screen">
      <div className="h-10 bg-surface-container rounded-md mb-6"></div>
      <div className="h-9 bg-secondary rounded-md mb-2"></div>
      <div className="h-9 bg-surface-container rounded-md mb-2"></div>
    </aside>
    <div className="flex-1 p-gutter-xl opacity-30" aria-hidden="true">
      <div className="h-16 bg-surface rounded-lg mb-6"></div>
      <div className="h-64 bg-surface rounded-lg"></div>
    </div>

    
    <div role="dialog" aria-modal="true" aria-labelledby="web-new-session-title" className="fixed inset-0 z-50 bg-on-background/40 flex items-center justify-center p-gutter-lg">
      <section className="w-full max-w-lg bg-surface rounded-lg p-gutter-xl shadow-xl flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between">
          <div>
            <h1 id="web-new-session-title" className="font-headline text-headline-md text-on-surface">New session</h1>
            <p className="font-body text-body-sm text-on-surface-variant">CS-301 · Algorithms</p>
          </div>
          <Link href="/teacher/classDetail" aria-label="Close modal" className="w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </Link>
        </header>

        <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface">Session date</span>
            <input type="date" defaultValue="2026-12-15" required className="min-h-[44px] w-full rounded-md border border-outline-variant bg-surface px-gutter-lg font-body text-body-md text-on-surface tabular-nums" />
          </label>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Start time</span>
              <input type="time" defaultValue="09:00" required className="min-h-[44px] w-full rounded-md border border-outline-variant bg-surface px-gutter-md font-body text-body-md text-on-surface tabular-nums" />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">End time</span>
              <input type="time" defaultValue="10:15" required className="min-h-[44px] w-full rounded-md border border-outline-variant bg-surface px-gutter-md font-body text-body-md text-on-surface tabular-nums" />
            </label>
          </div>
          <div className="flex justify-end gap-gutter-md pt-gutter-sm">
            <Link href="/teacher/classDetail" className="min-h-[44px] px-gutter-lg rounded-md bg-surface-container text-on-surface font-label text-label-lg inline-flex items-center">Cancel</Link>
            <button type="submit" className="min-h-[44px] px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px]">fact_check</span><span>Create and take attendance</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  </div>



    </div>
  );
}
