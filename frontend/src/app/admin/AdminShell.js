"use client";

import Link from "next/link";
import Image from "next/image";
import SignOutButton from "../SignOutButton";
import SchoolIdentity from "../SchoolIdentity";

const navigation = [
  { id: "dashboard", label: "Dashboard", href: "/admin/dashboard", icon: "▦" },
  { id: "students", label: "Students", href: "/admin/student", icon: "♙" },
  { id: "classes", label: "Classes", href: "/admin/classes", icon: "▤" },
  { id: "teachers", label: "Teachers", href: "/admin/teacher", icon: "♧" },
  {
    id: "attendance",
    label: "View Attendance",
    href: "/admin/viewAttendance",
    icon: "✓",
  },
  { id: "reports", label: "Reports", href: "/admin/reports", icon: "▥" },
  {
    id: "settings",
    label: "Settings",
    href: "/admin/settingAndProfile",
    icon: "⚙",
  },
];

export default function AdminShell({
  activePage,
  title,
  eyebrow = "Admin portal",
  actions,
  children,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 md:flex-row">
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex flex-col gap-5">
          <Link href="/admin/dashboard" className="flex items-center gap-2 px-2">
            <Image
              src="/school-attendance-mark.png"
              alt=""
              width={36}
              height={36}
              className="rounded-lg"
            />
            <span className="flex flex-col">
              <span className="text-base font-semibold">School Attendance</span>
              <span className="text-xs font-medium text-indigo-700">
                Admin Console
              </span>
            </span>
          </Link>

          <nav
            aria-label="Admin navigation"
            className="grid grid-cols-2 gap-1 md:flex md:flex-col"
          >
            {navigation.map((item) => {
              const isActive = item.id === activePage;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-100 text-indigo-900"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-base"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-4 hidden items-center gap-3 border-t border-slate-200 px-2 pt-4 md:flex">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-900">
            AD
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">Admin account</span>
            <span className="text-xs text-slate-500">Administrator</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <span className="text-xs font-medium text-slate-600">
              <SchoolIdentity /> · {eyebrow}
            </span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {actions}
            <SignOutButton />
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
