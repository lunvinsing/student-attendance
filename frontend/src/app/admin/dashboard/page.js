import Link from "next/link";

const navigationItems = [
  { label: "Dashboard", icon: "dashboard", href: "/admin/dashboard", active: true },
  { label: "Students", icon: "groups", href: "/admin/student" },
  { label: "Classes", icon: "book", href: "/admin/classes" },
  { label: "Teachers", icon: "people", href: "/admin/teacher" },
  { label: "View Attendance", icon: "check", href: "/admin/viewAttendance" },
  { label: "Reports", icon: "chart", href: "/admin/reports" },
  { label: "Settings", icon: "settings", href: "/admin/settingAndProfile" },
];

const statistics = [
  { label: "Total students", value: "1,420", icon: "school" },
  { label: "Teachers", value: "84", icon: "people" },
  { label: "Active classes", value: "126", icon: "book" },
  { label: "Today's rate", value: "91.4%", icon: "trending", positive: true },
];

const attendance = [
  { day: "Monday", percentage: "92%", height: "84%" },
  { day: "Tuesday", percentage: "89%", height: "76%" },
  { day: "Wednesday", percentage: "94%", height: "90%" },
  { day: "Thursday", percentage: "88%", height: "72%" },
  { day: "Friday", percentage: "91%", height: "82%" },
];

function Icon({ name, className = "" }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="5" rx="1" />
        <rect x="13" y="10" width="8" height="11" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
      </>
    ),
    groups: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-9a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 4.6V20h-3" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-12a3 3 0 1 1 3 3m-2 3a5 5 0 0 1 4 5v1h-3" />
      </>
    ),
    check: (
      <>
        <path d="M8 4H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-3M8 2h8v4H8z" />
        <path d="m7 13 3 3 7-7" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10m5 10V4m5 16v-7m5 7V7" />
        <path d="M2 20h20" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" />
      </>
    ),
    school: (
      <>
        <path d="m2 9 10-6 10 6-10 6L2 9Z" />
        <path d="M6 12v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
      </>
    ),
    trending: (
      <>
        <path d="m3 17 6-6 4 4 8-9" />
        <path d="M15 6h6v6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 md:flex-row">
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r md:p-4">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-700 text-base font-semibold text-white">
              U
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-slate-900">
                UniAttend
              </span>
              <span className="text-xs font-medium text-indigo-700">
                Admin Console
              </span>
            </div>
          </div>

          <nav
            aria-label="Admin sidebar navigation"
            className="grid grid-cols-2 gap-1 md:flex md:flex-col"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-indigo-100 text-indigo-900"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon
                  name={item.icon}
                  className={`h-5 w-5 shrink-0 ${item.active ? "fill-indigo-800/10" : ""}`}
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-4 hidden items-center gap-3 border-t border-slate-200 px-2 pt-4 md:flex">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-900">
            RO
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-slate-900">
              Registrar Office
            </span>
            <span className="text-xs text-slate-500">Administrator</span>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <span className="text-xs font-medium text-slate-600">
              Northbridge University
            </span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Admin Dashboard
            </h1>
          </div>
          <span className="shrink-0 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900">
            Fall Semester 2026
          </span>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 sm:p-6">
          <section
            aria-label="University overview"
            className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {statistics.map((statistic) => (
              <article
                key={statistic.label}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">
                    {statistic.label}
                  </span>
                  <Icon
                    name={statistic.icon}
                    className={`h-[22px] w-[22px] ${
                      statistic.positive ? "text-green-700" : "text-indigo-700"
                    }`}
                  />
                </div>
                <span
                  className={`text-3xl font-bold tracking-tight tabular-nums ${
                    statistic.positive ? "text-green-700" : "text-slate-900"
                  }`}
                >
                  {statistic.value}
                </span>
              </article>
            ))}
          </section>

          <section
            aria-labelledby="weekly-attendance-title"
            className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="weekly-attendance-title"
                  className="text-lg font-semibold tracking-tight text-slate-900"
                >
                  Weekly attendance
                </h2>
                <p className="text-xs leading-5 text-slate-600">
                  Dec 8 – Dec 12 · Campus average
                </p>
              </div>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold tabular-nums text-green-900">
                90.8% avg
              </span>
            </div>

            <div className="grid h-56 grid-cols-5 items-end gap-3 border-b border-slate-200 pb-2 sm:gap-6">
              {attendance.map((day, index) => (
                <div
                  key={day.day}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-slate-600">
                    {day.percentage}
                  </span>
                  <div
                    aria-label={`${day.day}: ${day.percentage}`}
                    className={`w-full max-w-14 rounded-t-lg ${
                      index % 2 === 0 ? "bg-indigo-700" : "bg-indigo-700/80"
                    }`}
                    style={{ height: day.height }}
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-5 gap-3 text-center text-xs font-medium text-slate-600 sm:gap-6">
              {attendance.map((day) => (
                <span key={day.day}>{day.day}</span>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
