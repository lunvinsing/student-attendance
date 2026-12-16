"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "./api";

export default function SchoolIdentity() {
  const [schoolName, setSchoolName] = useState("School workspace");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    apiRequest("/api/auth/user", { signal: controller.signal })
      .then(({ user }) => setSchoolName(user.school?.name || "School workspace"))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      });

    return () => controller.abort();
  }, []);

  return errorMessage ? (
    <span role="alert" title={errorMessage}>
      School information unavailable
    </span>
  ) : (
    schoolName
  );
}
