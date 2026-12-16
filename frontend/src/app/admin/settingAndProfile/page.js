"use client";

import { useEffect, useState } from "react";
import AdminShell from "../AdminShell";
import { apiRequest } from "../../api";

export default function SettingsAndProfilePage() {
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    apiRequest("/api/auth/user", { signal: controller.signal })
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <AdminShell activePage="settings" title="Account">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 p-4 sm:p-6">
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Signed-in account</h2>
          {user ? (
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-500">Name</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {user.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Email</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {user.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Role</dt>
                <dd className="mt-1 text-sm font-semibold capitalize text-slate-900">
                  {user.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">School</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {user.school?.name || "School not assigned"}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-sm text-slate-600">Loading account details...</p>
          )}
        </section>
      </main>
    </AdminShell>
  );
}
