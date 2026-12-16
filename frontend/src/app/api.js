const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(
  /\/$/,
  "",
);

function getErrorMessage(result) {
  const validationMessage = result.errors
    ? Object.values(result.errors).flat()[0]
    : null;

  return validationMessage || result.message || "The request could not be completed.";
}

export async function apiRequest(path, { method = "GET", body, signal } = {}) {
  const headers = { Accept: "application/json" };

  if (method !== "GET" && method !== "HEAD") {
    const csrfResponse = await fetch(`${apiUrl}/api/auth/csrf`, {
      credentials: "include",
      headers,
      signal,
    });
    const csrfResult = await csrfResponse.json();

    if (!csrfResponse.ok) {
      throw new Error(getErrorMessage(csrfResult));
    }

    headers["X-CSRF-TOKEN"] = csrfResult.csrfToken;
  }

  const request = { method, credentials: "include", headers, signal };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    request.body = JSON.stringify(body);
  }

  const response = await fetch(`${apiUrl}${path}`, request);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(getErrorMessage(result));
  }

  return result;
}
