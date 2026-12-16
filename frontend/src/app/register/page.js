"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "../api";

const fieldClass =
  "min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100";

export default function RegisterPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: {
          school_name: formData.get("school_name").trim(),
          name: formData.get("name").trim(),
          email: formData.get("email").trim(),
          password: formData.get("password"),
          password_confirmation: formData.get("password_confirmation"),
        },
      });
      router.replace("/admin/dashboard");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-5 text-slate-900">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="mb-6">
          <Image
            src="/school-attendance-logo.png"
            alt="School Attendance"
            width={165}
            height={180}
            priority
            className="mb-4 h-auto w-32"
          />
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            Register your school
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Create a school workspace and its first administrator account.
          </p>
        </header>

        {errorMessage && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-semibold">
            School name
            <input
              name="school_name"
              type="text"
              autoComplete="organization"
              required
              maxLength={255}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Your name
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={255}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Administrator email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              className={fieldClass}
            />
            <span className="text-xs font-normal text-slate-500">
              Use at least 12 characters.
            </span>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Confirm password
            <input
              name="password_confirmation"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              className={fieldClass}
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 min-h-11 rounded-xl bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-60"
          >
            {isSubmitting ? "Creating school..." : "Create school and admin"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-700 hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
