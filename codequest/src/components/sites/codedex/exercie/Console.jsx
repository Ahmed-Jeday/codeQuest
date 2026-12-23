import React from "react";

const TERM_ICON =
  "M12 0H16V4H12V0ZM8 4H12V8H8V4ZM4 8H8V12H4V8ZM0 12H4V16H0V12ZM4 16H8V20H4V16ZM8 20H12V24H8V20ZM12 24H16V28H12V24ZM28 0H24V4H28V0ZM32 4H28V8H32V4ZM36 8H32V12H36V8ZM40 12H36V16H40V12ZM36 16H32V20H36V16ZM32 20H28V24H32V20ZM28 24H24V28H28V24Z";

function isTestRun(result) {
  return Array.isArray(result.tests);
}

function isSuccess(result) {
  return isTestRun(result) ? result.passed === true : result.ok === true;
}

function badgeLabel(result) {
  if (result.stage === "network") return "Offline";
  if (isTestRun(result)) return result.passed ? "Passed" : "Failed";
  if (!result.compiled) return "Compile error";
  if (result.stage === "timeout") return "Timeout";
  if (result.exitCode !== 0) return "Runtime error";
  return "Finished";
}

function truncate(text, max = 20_000) {
  if (typeof text !== "string" || text.length <= max) return text;
  return `${text.slice(0, max)}\n...[output truncated]`;
}

function ConsoleResult({ result }) {
  if (result.stage === "network") {
    return (
      <p className="line err">
        ✗ {result.error || result.stderr || "Cannot reach the code runner."}
      </p>
    );
  }

  const className = result.className || "Main";
  const stdout = truncate(result.output ?? "");
  const stderr = truncate(result.stderr ?? "");
  const showEmptyOutput =
    result.compiled && result.ok && !stdout.trim() && !isTestRun(result);

  return (
    <>
      <p className={"line " + (result.compiled ? "muted" : "err")}>
        {result.compiled
          ? `> Compiled ${className}.java`
          : "> Compilation failed"}
      </p>

      {stdout ? <pre className="stdout">{stdout.replace(/\s+$/, "")}</pre> : null}

      {showEmptyOutput ? (
        <p className="line muted">(program produced no output)</p>
      ) : null}

      {stderr ? <pre className="stderr">{stderr.replace(/\s+$/, "")}</pre> : null}

      {!isTestRun(result) && result.compiled && result.stage === "run" ? (
        <p className={"line exit" + (result.exitCode === 0 ? "" : " fail")}>
          {result.exitCode === 0
            ? `Process finished with exit code 0${
                typeof result.durationMs === "number"
                  ? ` in ${result.durationMs} ms`
                  : ""
              }`
            : `Process exited with code ${result.exitCode}`}
        </p>
      ) : null}

      {isTestRun(result) ? (
        <div className="tests">
          <p className="tests-title">Tests</p>
          {result.tests.map((test) => (
            <div
              key={test.id || test.name}
              className={"test " + (test.passed ? "ok" : "fail")}
            >
              <span className="mark" aria-hidden="true">
                {test.passed ? "✓" : "✗"}
              </span>
              <div>
                <p className="test-name">{test.name}</p>
                {!test.passed && test.detail ? (
                  <p className="test-detail">{test.detail}</p>
                ) : null}
              </div>
            </div>
          ))}
          <p className={"verdict " + (result.passed ? "ok" : "fail")}>
            {result.passed
              ? "✓ All tests passed. +10 XP"
              : "✗ Some tests failed. Fix the code and submit again."}
          </p>
        </div>
      ) : null}
    </>
  );
}

/**
 * Displays the real output returned by the backend for the last Run or Submit.
 *
 * Props:
 *  - result: latest backend result ({ ok, compiled, stage, output, stderr, tests? }) or null
 *  - running: true while a /api/run or /api/submit request is in flight
 *  - action: "run" | "submit" | null (the action currently running / last triggered)
 */
export default function Console({ result, running = false, action = null }) {
  const badge = running ? null : result ? badgeLabel(result) : null;

  return (
    <div className="console">
      <div className="console-bar">
        <span>Console</span>
        {running ? (
          <span className="console-badge run">
            {action === "submit" ? "Checking…" : "Running…"}
          </span>
        ) : badge ? (
          <span className={"console-badge " + (isSuccess(result) ? "ok" : "fail")}>
            {badge}
          </span>
        ) : null}
      </div>

      {running ? (
        <div className="console-running">
          <span className="console-spinner" aria-hidden="true" />
          <p>
            {action === "submit"
              ? "Compiling, running and checking tests…"
              : "Compiling and running Main.java…"}
          </p>
        </div>
      ) : result ? (
        <div className="out" aria-live="polite">
          <ConsoleResult result={result} />
        </div>
      ) : (
        <div className="overlay">
          <svg width="34" height="24" viewBox="0 0 40 28">
            <path d={TERM_ICON} fill="#64748B" />
          </svg>
          <p>
            Click <b>Run</b> to view your results
          </p>
        </div>
      )}
    </div>
  );
}
