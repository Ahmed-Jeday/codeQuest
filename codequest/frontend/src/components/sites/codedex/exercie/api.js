/**
 * Client for the Java code runner backend (see `server/index.js`).
 *
 * In development, Vite proxies `/api` to http://127.0.0.1:3001.
 * Set VITE_API_URL to point at another backend, e.g. VITE_API_URL=http://localhost:3001/api.
 */
const API_BASE = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/+$/, "");

async function postJson(path, payload) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Cannot reach the code runner. Start it with `npm run server`, then try again.",
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response (proxy error, crashed server, ...)
  }

  if (!response.ok) {
    throw new Error(data?.error ?? `Code runner error (HTTP ${response.status}).`);
  }

  if (!data || typeof data !== "object") {
    throw new Error("The code runner returned an invalid response.");
  }

  return data;
}

/** Compile and run Java code on the backend. */
export function runJava(code) {
  return postJson("/run", { code, language: "java" });
}

/** Compile, run and evaluate the hidden tests for an exercise on the backend. */
export function submitJava(code, exerciseId = "hello-world") {
  return postJson("/submit", { code, exerciseId });
}
