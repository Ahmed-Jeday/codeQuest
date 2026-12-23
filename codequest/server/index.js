/**
 * Local Java code runner for the Codédex exercise page.
 *
 * POST /api/run     { code }                -> compiles and runs the Java code
 * POST /api/submit  { code, exerciseId? }   -> runs the code and evaluates the exercise tests
 * GET  /api/health                          -> { ok: true }
 *
 * Requires a JDK (`javac` and `java`) available on PATH.
 * In production, run untrusted code in a real sandbox (container, nsjail, Judge0...).
 */
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateExercise, getExercise } from "./exercises.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "..", "dist");

const PORT = Number(process.env.PORT ?? 3001);
const HOST = process.env.HOST ?? "127.0.0.1";
const JAVA_BIN = process.env.JAVA_BIN ?? "java";
const JAVAC_BIN = process.env.JAVAC_BIN ?? "javac";
const COMPILE_TIMEOUT_MS = Number(process.env.JAVA_COMPILE_TIMEOUT_MS ?? 10_000);
const RUN_TIMEOUT_MS = Number(process.env.JAVA_RUN_TIMEOUT_MS ?? 5_000);
const MAX_CODE_CHARS = 64 * 1024;
const MAX_OUTPUT_CHARS = 64 * 1024;
const MAX_BODY_BYTES = 128 * 1024;
const MAX_CONCURRENT_RUNS = Number(process.env.JAVA_MAX_CONCURRENT ?? 2);
const DEFAULT_EXERCISE_ID = "hello-world";

let activeRuns = 0;

/* -------------------------------------------------------------------------- */
/*                              Java execution                                */
/* -------------------------------------------------------------------------- */

function createCollector(limit) {
  let text = "";
  let truncated = false;

  return {
    push(chunk) {
      if (truncated) return;
      text += chunk;
      if (text.length > limit) {
        text = `${text.slice(0, limit)}\n...[output truncated]`;
        truncated = true;
      }
    },
    get value() {
      return text;
    },
  };
}

function killProcess(child) {
  if (!child) return;

  if (process.platform === "win32" && child.pid) {
    // On Windows, java.exe can launch a child JVM that inherits stdout/stderr.
    // Kill the whole process tree with taskkill, otherwise the pipes stay open
    // and the 'close' event never fires. Do not call child.kill() here: killing
    // the launcher first would leave the child JVM running.
    let killer = null;
    try {
      killer = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
        windowsHide: true,
        stdio: "ignore",
      });
    } catch {
      killer = null;
    }

    if (killer) {
      killer.on("error", () => {
        try {
          child.kill("SIGKILL");
        } catch {
          // Process already exited.
        }
      });
      killer.unref();
      return;
    }
  }

  try {
    child.kill("SIGKILL");
  } catch {
    // Process already exited.
  }
}

function runProcess(command, args, { cwd, timeoutMs }) {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const stdout = createCollector(MAX_OUTPUT_CHARS);
    const stderr = createCollector(MAX_OUTPUT_CHARS);

    let child;
    try {
      child = spawn(command, args, {
        cwd,
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      resolve({
        stdout: "",
        stderr: `Failed to start ${command}: ${error.message}`,
        exitCode: null,
        timedOut: false,
        spawnError: true,
        durationMs: Date.now() - startedAt,
      });
      return;
    }

    let settled = false;
    let timedOut = false;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout: stdout.value,
        stderr: stderr.value,
        timedOut,
        spawnError: false,
        durationMs: Date.now() - startedAt,
        ...result,
      });
    };

    const timer = setTimeout(() => {
      timedOut = true;
      killProcess(child);

      // Safety net: never let a stuck process hang the HTTP request forever.
      setTimeout(() => {
        if (settled) return;
        child.stdout.destroy();
        child.stderr.destroy();
        finish({ exitCode: null, signal: "SIGKILL" });
      }, 1500).unref();
    }, timeoutMs);

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => stdout.push(chunk));
    child.stderr.on("data", (chunk) => stderr.push(chunk));

    child.on("error", (error) => {
      stderr.push(`Failed to start ${command}: ${error.message}`);
      finish({ exitCode: null, spawnError: true });
    });

    child.on("close", (code) => {
      finish({ exitCode: code });
    });
  });
}

function detectClassName(code) {
  const match =
    code.match(/\bpublic\s+(?:(?:final|abstract|strictfp)\s+)*class\s+([A-Za-z_$][\w$]*)/) ??
    code.match(/\bclass\s+([A-Za-z_$][\w$]*)/);
  return match ? match[1] : "Main";
}

function cleanCompilerOutput(text, workDir) {
  return text
    .split(workDir + path.sep)
    .join("")
    .split(workDir)
    .join("")
    .trim();
}

async function executeJava(code) {
  const workDir = await mkdtemp(path.join(tmpdir(), "codedex-java-"));

  try {
    const className = detectClassName(code);
    const sourceName = `${className}.java`;
    const sourcePath = path.join(workDir, sourceName);
    const classesDir = path.join(workDir, "classes");

    await mkdir(classesDir);
    await writeFile(sourcePath, code, "utf8");

    const compile = await runProcess(
      JAVAC_BIN,
      [
        "-encoding",
        "UTF-8",
        "-J-Duser.language=en",
        "-d",
        classesDir,
        sourcePath,
      ],
      { cwd: workDir, timeoutMs: COMPILE_TIMEOUT_MS },
    );

    const compileErrors = cleanCompilerOutput(compile.stderr, workDir);

    if (compile.spawnError) {
      return {
        ok: false,
        compiled: false,
        stage: "compile",
        className,
        output: "",
        stderr: `Unable to run javac. Make sure a JDK is installed and available on PATH.\n${compileErrors}`.trim(),
        exitCode: compile.exitCode,
        durationMs: compile.durationMs,
      };
    }

    if (compile.timedOut) {
      return {
        ok: false,
        compiled: false,
        stage: "compile",
        className,
        output: "",
        stderr: `Compilation timed out after ${COMPILE_TIMEOUT_MS} ms.`,
        exitCode: null,
        durationMs: compile.durationMs,
      };
    }

    if (compile.exitCode !== 0) {
      return {
        ok: false,
        compiled: false,
        stage: "compile",
        className,
        output: compile.stdout,
        stderr: compileErrors || "Compilation failed.",
        exitCode: compile.exitCode,
        durationMs: compile.durationMs,
      };
    }

    const run = await runProcess(
      JAVA_BIN,
      [
        "-Xmx128m",
        "-Dfile.encoding=UTF-8",
        "-Dstdout.encoding=UTF-8",
        "-Dstderr.encoding=UTF-8",
        "-Duser.language=en",
        "-cp",
        classesDir,
        className,
      ],
      { cwd: workDir, timeoutMs: RUN_TIMEOUT_MS },
    );

    if (run.spawnError) {
      return {
        ok: false,
        compiled: true,
        stage: "run",
        className,
        output: run.stdout,
        stderr: `Unable to start java. Make sure a JDK is installed and available on PATH.\n${run.stderr}`.trim(),
        exitCode: run.exitCode,
        durationMs: compile.durationMs + run.durationMs,
      };
    }

    if (run.timedOut) {
      const prefix = run.stderr.trim() ? `${run.stderr.trim()}\n` : "";
      return {
        ok: false,
        compiled: true,
        stage: "timeout",
        className,
        output: run.stdout,
        stderr: `${prefix}Execution timed out after ${RUN_TIMEOUT_MS} ms. Check for infinite loops.`,
        exitCode: null,
        durationMs: compile.durationMs + run.durationMs,
      };
    }

    return {
      ok: run.exitCode === 0,
      compiled: true,
      stage: "run",
      className,
      output: run.stdout,
      stderr: run.stderr,
      exitCode: run.exitCode,
      durationMs: compile.durationMs + run.durationMs,
    };
  } finally {
    await rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
}

/* -------------------------------------------------------------------------- */
/*                                HTTP helpers                                */
/* -------------------------------------------------------------------------- */

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;

    req.on("data", (chunk) => {
      if (tooLarge) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        tooLarge = true;
        reject(Object.assign(new Error("Request body is too large."), { status: 413 }));
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      if (tooLarge) return;
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body."), { status: 400 }));
      }
    });

    req.on("error", reject);
  });
}

function validateCode(body) {
  if (!body || typeof body.code !== "string") {
    return 'Missing "code": expected a JSON body like { "code": "public class Main { ... }" }.';
  }
  if (!body.code.trim()) {
    return "The code is empty. Write some Java before running it.";
  }
  if (body.code.length > MAX_CODE_CHARS) {
    return `The code is too long (max ${MAX_CODE_CHARS} characters).`;
  }
  return null;
}

async function handleApi(req, res, pathname) {
  res.setHeader("Access-Control-Allow-Origin", process.env.CORS_ORIGIN ?? "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, { ok: true, java: JAVA_BIN, javac: JAVAC_BIN });
    return;
  }

  if (req.method !== "POST" || (pathname !== "/api/run" && pathname !== "/api/submit")) {
    sendJson(res, 404, { error: "Not found." });
    return;
  }

  let body;
  try {
    body = await readJson(req);
  } catch (error) {
    sendJson(res, error.status ?? 400, { error: error.message });
    return;
  }

  const validationError = validateCode(body);
  if (validationError) {
    sendJson(res, 400, { error: validationError });
    return;
  }

  const isSubmit = pathname === "/api/submit";
  const exerciseId = typeof body.exerciseId === "string" ? body.exerciseId : DEFAULT_EXERCISE_ID;

  if (isSubmit && !getExercise(exerciseId)) {
    sendJson(res, 404, { error: `Unknown exercise: ${exerciseId}` });
    return;
  }

  if (activeRuns >= MAX_CONCURRENT_RUNS) {
    sendJson(res, 429, { error: "The code runner is busy. Please try again in a moment." });
    return;
  }

  activeRuns += 1;
  try {
    const execution = await executeJava(body.code);

    if (!isSubmit) {
      sendJson(res, 200, execution);
      return;
    }

    const tests = evaluateExercise(exerciseId, execution);
    const passed = tests.every((test) => test.passed);
    sendJson(res, 200, { ...execution, exerciseId, passed, tests });
  } catch (error) {
    console.error("[codedex] Java execution failed:", error);
    sendJson(res, 500, { error: "The code runner failed to execute the program." });
  } finally {
    activeRuns -= 1;
  }
}

/* -------------------------------------------------------------------------- */
/*                     Static serving of the built frontend                   */
/* -------------------------------------------------------------------------- */

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
};

async function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method not allowed");
    return;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  const relative = decoded.replace(/^\/+/, "");
  let filePath = path.resolve(DIST_DIR, relative || "index.html");

  if (filePath !== DIST_DIR && !filePath.startsWith(DIST_DIR + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  let info = await stat(filePath).catch(() => null);

  if (!info || info.isDirectory()) {
    if (path.extname(relative)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    filePath = path.join(DIST_DIR, "index.html");
    info = await stat(filePath).catch(() => null);

    if (!info) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(
        "Frontend build not found. Run `npm run build` first, or use `npm run dev` during development.",
      );
      return;
    }
  }

  const data = await readFile(filePath);
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "Content-Length": data.length,
  });
  res.end(req.method === "HEAD" ? undefined : data);
}

/* -------------------------------------------------------------------------- */
/*                                   Server                                   */
/* -------------------------------------------------------------------------- */

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url.pathname);
      return;
    }

    await serveStatic(req, res, url.pathname);
  } catch (error) {
    console.error("[codedex] Unhandled request error:", error);
    if (!res.headersSent) {
      sendJson(res, 500, { error: "Internal server error." });
    } else {
      res.end();
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[codedex] Java runner listening on http://${HOST}:${PORT}`);
  console.log(`[codedex] Run endpoint:    POST http://${HOST}:${PORT}/api/run`);
  console.log(`[codedex] Submit endpoint: POST http://${HOST}:${PORT}/api/submit`);
});
