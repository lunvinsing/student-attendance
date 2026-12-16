"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SignOutButton from "../../SignOutButton";
import Image from "next/image";
import SchoolIdentity from "../../SchoolIdentity";
import { apiRequest } from "../../api";

export default function TeacherDashboardPage() {
  const [classes, setClasses] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadClasses() {
      try {
        const result = await apiRequest("/api/teacher/classes", {
          signal: controller.signal,
        });
        setClasses(result.classes);
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadClasses();
    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium text-indigo-700">
            <Image
              src="/school-attendance-mark.png"
              alt=""
              width={24}
              height={24}
              className="rounded"
            />
            School Attendance · <SchoolIdentity />
          </p>
          <h1 className="text-xl font-bold tracking-tight">Teacher portal</h1>
        </div>
        <SignOutButton />
      </header>
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-5 sm:p-8">
        <div>
          <h2 className="text-lg font-semibold">Your classes</h2>
          <p className="mt-1 text-sm text-slate-600">
            Open a class to record attendance for its enrolled students.
          </p>
        </div>

        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}

        {isLoading ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            Loading your classes...
          </p>
        ) : classes.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            No classes are assigned to your account yet. Ask an administrator to
            assign you to a class.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {classes.map((courseClass) => (
              <Link
                key={courseClass.id}
                href={`/teacher/classes/${courseClass.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="font-mono text-xs font-semibold text-indigo-700">
                  {courseClass.code}
                </span>
                <h3 className="mt-1 text-lg font-semibold">{courseClass.name}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {courseClass.room || "Room not set"} · {courseClass.students_count} students
                </p>
                {courseClass.schedule && (
                  <p className="mt-1 text-sm text-slate-600">{courseClass.schedule}</p>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
