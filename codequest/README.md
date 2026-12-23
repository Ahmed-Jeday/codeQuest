# Codédex React project

This is a standalone React + TypeScript project containing the Codédex homepage, Java course page, and local assets.

## Contents

- `src/App.tsx` and `src/main.tsx` — React application and browser entry point, including the `/java` course route.
- `src/components/sites/codedex/` — homepage and Java course components, data, and styles.
- `public/sites/codedex/` — images, fonts, video, and audio used by the page.
- `index.html` — document metadata and Vite mount point.

## Run locally

Install dependencies, start the Java code runner (requires a JDK: `javac` and `java` on PATH), then start the Vite development server in a second terminal:

```sh
npm install
npm run server   # Java runner + API on http://127.0.0.1:3001
npm run dev      # Vite on http://localhost:5173 (proxies /api to the runner)
```

The Java exercise page is available at `/exercie` (and `/java/1`). The editor is Monaco Editor configured for Java; it only edits code. **Run** sends the code to `POST /api/run`, which compiles it with `javac` and executes it with `java` in a temporary directory. **Submit answer** calls `POST /api/submit`, which runs the code and checks its real output against the exercise tests defined in `server/exercises.js`.

After `npm run build`, `npm run server` also serves the production build on http://127.0.0.1:3001.

Runner configuration (environment variables): `PORT` (default `3001`), `HOST` (`127.0.0.1`), `JAVA_BIN`, `JAVAC_BIN`, `JAVA_COMPILE_TIMEOUT_MS` (`10000`), `JAVA_RUN_TIMEOUT_MS` (`5000`), `JAVA_MAX_CONCURRENT` (`2`), `CORS_ORIGIN` (`*`). The frontend uses `/api` by default; set `VITE_API_URL` to call another backend.

> The local runner executes arbitrary Java with a timeout and an output limit. It is meant for local development only; in production, run untrusted code in an isolated sandbox (container, nsjail, Judge0, ...).

Run the TypeScript check, production build, and test:

```sh
npm run build
npm test
```

The page uses React hooks and standard HTML; no additional UI library is required. Its Next.js-only wrappers under `src/app/codedex/` are not used by this Vite application. The homepage link resolves to `/codedex`, while other source-site links open on `https://www.codedex.io`.
