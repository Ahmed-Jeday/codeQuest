import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import CodeEditor from "../CodeEditor/CodeEditor";
import Console from "./Console";
import { runJava, submitJava } from "./api";
import { fetchExerciseBySlug } from "../courseApi";
import { JavaCertificateModal } from "../JavaModals";
import { JAVA_CERT_IMAGE } from "../java-data";
import {
  HELLO_WORLD_SLUG,
  HELLO_WORLD_XP,
  isExercisePassed,
  markExercisePassed,
} from "../exerciseProgress";
import "../java.css";
import "./style.css";

const GLYPHS = "!<>-_\\/[]{}=+*^?#ネー";

function Coin({ s = 22 }) {
  return (
    <svg width={s} height={s} viewBox="0 0 20 20" shapeRendering="crispEdges">
      <g fill="#FACC15">
        <rect x="6" y="0" width="8" height="2" /><rect x="4" y="2" width="2" height="2" />
        <rect x="14" y="2" width="2" height="2" /><rect x="2" y="4" width="2" height="2" />
        <rect x="16" y="4" width="2" height="2" /><rect x="1" y="6" width="1" height="2" />
        <rect x="18" y="6" width="1" height="2" /><rect x="0" y="8" width="1" height="4" />
        <rect x="19" y="8" width="1" height="4" /><rect x="1" y="12" width="1" height="2" />
        <rect x="18" y="12" width="1" height="2" /><rect x="2" y="14" width="2" height="2" />
        <rect x="16" y="14" width="2" height="2" /><rect x="4" y="16" width="2" height="2" />
        <rect x="14" y="16" width="2" height="2" /><rect x="6" y="18" width="8" height="2" />
      </g>
      <g fill="#A16207">
        <rect x="8" y="5" width="4" height="2" /><rect x="7" y="7" width="2" height="3" />
        <rect x="7" y="12" width="6" height="2" />
      </g>
    </svg>
  );
}

function Cup() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" shapeRendering="crispEdges">
      <g fill="#52A5FF">
        <rect x="2" y="6" width="9" height="8" /><rect x="11" y="8" width="2" height="4" />
        <rect x="3" y="3" width="1" height="2" /><rect x="6" y="2" width="1" height="2" />
        <rect x="9" y="3" width="1" height="2" />
      </g>
      <rect x="3" y="14" width="8" height="1" fill="#F8FAFC" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="spin" width="11" height="11" viewBox="0 0 12 12">
      <path d="M12 6a6 6 0 1 1-6-6v2a4 4 0 1 0 4 4h2z" fill="#64748B" />
    </svg>
  );
}

function Icon({ d, box = 24 }) {
  return (
    <svg width="17" height="17" viewBox={`0 0 ${box} ${box}`}>
      <path fillRule="evenodd" clipRule="evenodd" d={d} />
    </svg>
  );
}

const ICON = {
  feedback: "M3 2H13V4H21V18H11V16H5V22H3V2ZM5 14H13V16H19V6H11V4H5V14Z",
  search: "M4 20H7V18H11V22H13V18H17V20H15V24H9V20H7V22H2V17H4V20ZM22 22H17V20H20V17H22V22ZM6 11H2V13H6V17H4V15H0V9H4V7H6V11ZM20 9H24V15H20V17H18V13H22V11H18V7H20V9ZM14 16H10V14H14V16ZM10 14H8V10H10V14ZM16 14H14V10H16V14ZM14 10H10V8H14V10ZM7 4H4V7H2V2H7V4ZM15 4H17V2H22V7H20V4H17V6H13V2H11V6H7V4H9V0H15V4Z",
  bell: "M14 4V2H10V4H5V6H19V4H14ZM19 16H5V12H3V18H8V22H10V18H14V20H10V22H14V18H21V16L21 12H19V6H17V14H19V16ZM5 6V14H7V6H5Z",
  user: "M6 2H14V4H12V6H10V4H6V2ZM4 6V4H6V6H4ZM4 16H2V6H4V16ZM6 18H4V16H6V18ZM8 20H6V18H8V20ZM18 20V22H8V20H18ZM20 18V20H18V18H20ZM18 14H20V18H22V10H20V12H18V14ZM12 14V16H18V14H12ZM10 12H12V14H10V12ZM10 12V6H8V12H10Z",
  copy: "M1 9.5A1.5 1.5 0 0 1 2.5 8H4V9H2.5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V15h1v1.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 1 16.5v-7zM5.5 4A1.5 1.5 0 0 0 4 5.5v7A1.5 1.5 0 0 0 5.5 14h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 4h-7zM5 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-7z",
  screen: "M5 2H3V5H0V7H3V10H5V7H8V5H5V2ZM17 3H15V5H17V5H20V19H5V12H3V19V21H5H22V19H22V5H20V5H17V3ZM10 9H14V11L16 11V15H14V17H10V15H14V11H10V9ZM8 11H10V15H8V11Z",
  gear: "M14 21H10V17H14V21ZM17 5H19V11H17V13H14V15H10V11H15V5H9V9H5V5H7V3H17V5Z",
  play: "M0 18H2V16H4V14H6V12H8V10H10V8H8V6H6V4H4V2H2V0H0V18Z",
  list: "M2 0H0V2H2V0ZM16 0H4V2H16V0ZM0 5H2V7H0V5ZM16 5H4V7H16V5ZM0 10H2V12H0V10ZM16 10H4V12H16V10Z",
  close: "M5 5H7V7H5V5ZM9 9H7V7H9V9ZM11 11H9V9H11V11ZM13 11H11V13H9V15H7V17H5V19H7V17H9V15H11V13H13V15H15V17H17V19H19V17H17V15H15V13H13V11ZM15 9V11H13V9H15ZM17 7V9H15V7H17ZM17 7V5H19V7H17Z",
  lock: "M7.5 6.7H12.5V3.3H14.2V6.7H16.7V18.3H3.3V6.7H5.8V3.3H7.5V6.7ZM5 16.7H15V8.3H5V16.7Z",
  check: "M18.5 6H20.5V8H18.5V6ZM16.5 10V8H18.5V10H16.5ZM14.5 12V10H16.5V12H14.5ZM12.5 14H14.5V12H12.5V14ZM10.5 16H12.5V14H10.5V16ZM8.5 16V18H10.5V16H8.5ZM6.5 14H8.5V16H6.5V14ZM6.5 14H4.5V12H6.5V14Z",
  term: "M12 0H16V4H12V0ZM8 4H12V8H8V4ZM4 8H8V12H4V8ZM0 12H4V16H0V12ZM4 16H8V20H4V16ZM8 20H12V24H8V20ZM12 24H16V28H12V24ZM28 0H24V4H28V0ZM32 4H28V8H32V4ZM36 8H32V12H36V8ZM40 12H36V16H40V12ZM36 16H32V20H36V16ZM32 20H28V24H32V20ZM28 24H24V28H28V24Z",
  help: "M15 22H9V16H15V22ZM11 20H13V18H11V20ZM9 16H7V14H9V16ZM17 16H15V14H17V16ZM7 14H5V6H7V14ZM19 14H17V6H19V14ZM11 10H9V8H11V10ZM13 8H11V6H13V8ZM9 6H7V4H9V6ZM17 6H15V4H17V6ZM15 4H9V2H15V4Z",
  chev: "M16 5.5V7.5H14V5.5H16ZM12 9.5V7.5H14V9.5H12ZM10 11.5V9.5H12V11.5H10ZM10 13.5H8V11.5H10V13.5ZM12 15.5V13.5H10V15.5H12ZM12 15.5H14V17.5H12V15.5ZM16 19.5V17.5H14V19.5H16Z",
  gh: "M11 0C5 0 0 5 0 11c0 5 3.2 9.1 7.6 10.6.6.1.8-.2.8-.5v-2c-3.1.7-3.7-1.3-3.7-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7 0-.7 0-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 .1a10.3 10.3 0 0 1 5.5 0c2.1-.4 3-.1 3-.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.1-5 5.4.4.4.8 1.1.8 2.2v3.2c0 .3.2.6.8.5C19.8 20.1 23 16 23 11c0-6-5-11-11-11z",
  discord: "M11.4.5c-.2.3-.3.6-.4.9a12 12 0 0 0-3.9 0 7 7 0 0 0-.4-.9 12 12 0 0 0-3.5 1.1C.9 4.8.3 8 .6 11.2a12 12 0 0 0 3.7 2c.3-.4.6-.9.9-1.4-.5-.2-1-.4-1.4-.7l.3-.3a8.6 8.6 0 0 0 8.6 0l.3.3c-.4.3-.9.5-1.4.7.3.5.6 1 .9 1.4a12 12 0 0 0 3.7-2c.3-3.7-.6-6.8-2.5-9.7A12 12 0 0 0 11.4.5zM6.2 9.3c-.8 0-1.5-.8-1.5-1.7 0-.9.7-1.7 1.5-1.7s1.5.8 1.5 1.7c0 .9-.6 1.7-1.5 1.7zm5.6 0c-.8 0-1.5-.8-1.5-1.7 0-.9.7-1.7 1.5-1.7s1.5.8 1.5 1.7c0 .9-.6 1.7-1.5 1.7z",
};

function highlight(src) {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|\b(public|class|static|void|private|new)\b|\b(Main|String|System|args)\b|\b(main|println)\b|(\d+)/g;
  return esc.replace(re, (m, c, s, k, cl, fn, n) => {
    if (c) return `<span class="t-com">${c}</span>`;
    if (s) return `<span class="t-str">${s}</span>`;
    if (k) return `<span class="t-kw">${k}</span>`;
    if (cl) return `<span class="t-cls">${cl}</span>`;
    if (fn) return `<span class="t-fn">${fn}</span>`;
    return `<span class="t-num">${n}</span>`;
  });
}

function CodeBlock({ code }) {
  const [ok, setOk] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setOk(true);
    setTimeout(() => setOk(false), 1200);
  };
  return (
    <div className="code">
      <pre><code dangerouslySetInnerHTML={{ __html: highlight(code) }} /></pre>
      <button className="copy" onClick={copy} title="Copy">
        <svg width="12" height="12" viewBox="0 0 15 15" style={{ transform: "rotate(270deg)" }}>
          <path fill="currentColor" d={ICON.copy} />
        </svg>
      </button>
    </div>
  );
}

function Accordion({ icon, title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="acc">
      <div className="acc-h" onClick={() => setOpen(!open)}>
        <p>
          <svg width="16" height="16" viewBox="0 0 24 24"><path d={icon} fill="#F8FAFC" /></svg>
          {title}
        </p>
        <svg className={"chev" + (open ? " open" : "")} width="16" height="16" viewBox="0 0 24 24">
          <path d={ICON.chev} fill="#64748B" />
        </svg>
      </div>
      {open && <div className="acc-b">{children}</div>}
    </div>
  );
}

function Typewriter({ text }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setOut(text.split("").map((c, x) => (x < i || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
      if (++i > text.length) clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, [text]);
  return <h1 className="h1">{out}</h1>;
}

const STARTER = `public class Main {
  public static void main(String[] args) {
    // Write code below 💖
    
    
  }
}`;

/** Exercice affiché par défaut (sans slug dans l'URL, ou tant que course-service répond). */
const FALLBACK_EXERCISE = {
  id: null,
  slug: "02-hello-world",
  label: "Exercise 2",
  title: "Hello World",
  chapterTitle: "Hello World",
  question: null,
  description: null,
  hint: null,
  solution: null,
  starterCode: STARTER,
  xpReward: 10,
};

/** Transforme "Exercise 1" + "First Program" en "01. First Program". */
function headingFor(exercise) {
  const title = (exercise.title || "Exercise").trim();
  const match = /(\d+)/.exec(exercise.label || "");
  return match ? `${match[1].padStart(2, "0")}. ${title}` : title;
}

const CH = [
  { n: "Exercise 01", t: "First Program", xp: "10 XP" },
  { n: "Exercise 02", t: "Hello World", xp: "10 XP", cur: true },
  { n: "Exercise 03", t: "Cooking Mama", xp: "10 XP" },
  { n: "Exercise 04", t: "RuneScape Logs", xp: "10 XP" },
  { n: "Exercise 05", t: "Spotify Wrapped", xp: "10 XP" },
  { n: "Bonus Article", t: "Set Up your Java Environment with BlueJ", xp: "0 XP" },
];

const CHAPTERS = ["Variables", "Control Flow", "Loops", "Checkpoint Project", "Arrays", "Methods", "Classes and Objects", "Utility Classes"];

function Header({ chapterTitle = "Hello World" }) {
  return (
    <header className="hdr">
      <div className="logo-wrap">
        <a className="logo" href="#"><Coin /><span>Codédex</span></a>
        <div className="crumb">
          <a className="c1" href="/java">Java</a><span className="sl">/</span><span className="c2">{chapterTitle}</span>
        </div>
        <div className="prog-wrap">
          <div className="prog"><i style={{ width: "10%" }} /></div>
          <span className="pct">0%</span>
        </div>
      </div>
      <div className="hdr-right">
        <div className="conn"><Spinner /><span>Connecting...</span></div>
        <div className="ico"><Icon d={ICON.feedback} /></div>
        <div className="ico"><Icon d={ICON.search} /></div>
        <div className="ico"><Icon d={ICON.bell} /></div>
        <div className="ico"><Icon d={ICON.user} /></div>
        <button className="btn">Sign up</button>
      </div>
    </header>
  );
}

function Doc({ exercise = FALLBACK_EXERCISE }) {
  return (
    <div className="pane">
      <div className="doc">
        <div className="bar">Exercise</div>
        <Typewriter text={headingFor(exercise)} />
        {exercise.question ? <p>{exercise.question}</p> : null}
        {exercise.description ? <p>{exercise.description}</p> : null}
        <h2><span>#</span> Print Line</h2>
        <p>So, what did we just do? 🤔</p>
        <p>Let's look at the code we pasted in the previous exercise and zoom in on the middle line:</p>
        <CodeBlock code={`public class Main {
  public static void main(String[] args) {
    System.out.println("Your coffe is ready! ☕️");
  }
}`} />
        <p>In Java, we use <code>System.out.println()</code>, short for “print line”, to display a text to what we call the <strong>console</strong>. We can use this code to print any message inside <code>"</code> <code>"</code> double quotes:</p>
        <CodeBlock code={`System.out.println("Hello, World!");`} />
        <p>Here, we are sending <code>"Hello, World!"</code> to the console.</p>
        <CodeBlock code={`Hello, World!`} />
        <p>Note that every line of code ends with a semicolon <code>;</code>. Java requires it!</p>

        <h2><span>#</span> Boilerplate Code</h2>
        <p>Now, let's zoom out and look at the entire code.</p>
        <p><strong>Boilerplate code</strong> is the basic code structure we write to set up a new program.</p>
        <p>To run any line of Java code, we need a <strong>class</strong> and a <strong>method</strong>. In our example, we have a class called <code>Main</code> and a method called <code>main()</code>. Every single Java program has this!</p>
        <CodeBlock code={`public class Main {
  public static void main(String[] args) {
    
  }
}`} />
        <p>There's a lot going on here! The good news is you don't need to memorize everything just yet.</p>
        <ul>
          <li><code>public class Main</code> creates a class named <code>Main</code>. Think of it as a container for our code.</li>
          <li><code>public static void main(String[] args)</code> is the <code>main()</code> method. It's where Java starts running our program.</li>
          <li><code>{"{"}</code> <code>{"}"}</code> are curly braces that mark the beginning and end of a block of code.</li>
        </ul>
        <p><strong>Note:</strong> This class name determines the file name. So here, our file is called <strong>Main.java</strong>.</p>
        <p>For now, just focus on what's inside the <code>{"{"}</code> <code>{"}"}</code> curly brackets!</p>
        <p>Let's practice printing! 🖨️</p>

        <h2><span>#</span> Instructions</h2>
        <p>The boilerplate code should be already loaded in the code editor. We gotchu! 👌</p>
        <p>Use <code>System.out.println()</code> to print your name in the following format:</p>
        <CodeBlock code={`Hello, Name!`} />
        <p>Replace <code>Name</code> with your own name, like <code>Ellie</code>:</p>
        <CodeBlock code={`Hello, Ellie!`} />
        <p>Run your program to see the output in the console!</p>

        <div style={{ background: "#1E293B", margin: "18px -16px 0", padding: "10px 16px", fontSize: 12, fontWeight: 700, color: "#CBD5E1" }}>Help</div>
        <Accordion icon={ICON.help} title="Hint">
          {exercise.hint ? (
            <p>{exercise.hint}</p>
          ) : (
            <>
              <p>Your program needs a class and a <code>main()</code> method, so don't delete the boilerplate code!</p>
              <p>For this exercise, type a print line statement like this:</p>
              <CodeBlock code={`System.out.println("Text goes here");`} />
              <p>Don't forget the semicolon <code>;</code> at the end of the statement!</p>
            </>
          )}
        </Accordion>
        <Accordion icon={ICON.gh} title="Solution">
          {exercise.solution ? (
            <CodeBlock code={exercise.solution} />
          ) : (
            <CodeBlock code={`public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, Ellie!");
  }
}`} />
          )}
        </Accordion>
        <Accordion icon={ICON.gh} title="AI coding companion">
          <p>Stuck? Ask the Rubber Duck anything about this exercise.</p>
        </Accordion>

        <div style={{ marginTop: 18 }}>
          <p style={{ fontWeight: 600 }}>Still want help? Get live help from other learners in our Discord.</p>
          <button className="btn dark">
            <svg width="16" height="16" viewBox="0 0 23 22" style={{ marginRight: 8 }}>
              <path d={ICON.discord} fill="#F8FAFC" />
            </svg>
            Join Discord
          </button>
        </div>
      </div>
    </div>
  );
}

function Editor({ code, setCode, run, submit, result, running, action, editorKey, submitDisabled = false }) {
  return (
    <div className="editor-col">
      <div className="ed-wrap">
        <div className="ed-hdr">
          <div className="tab"><Cup /> Main.java</div>
          <div className="ico"><Icon d={ICON.gear} /></div>
        </div>
        <div className="ed-area">
          <CodeEditor
            key={editorKey}
            initialCode={code}
            onCodeChange={setCode}
          />
        </div>
        <div className="tools">
          <div className="l">
            <button className="sq" title="Copy"><svg width="13" height="13" viewBox="0 0 24 24"><path d={ICON.copy} fill="#020617" /></svg></button>
            <button className="sq" title="Screenshot"><svg width="13" height="13" viewBox="0 0 24 24"><path d={ICON.screen} fill="#F8FAFC" /></svg></button>
            <button className="sq" disabled><svg width="12" height="12" viewBox="0 0 24 24"><path d={ICON.gear} fill="#020617" /></svg></button>
          </div>
          <div className="r">
            <button className="btn dark" onClick={run} disabled={running} style={{ padding: "9px 14px" }}>
              <svg width="9" height="11" viewBox="0 0 10 18" style={{ marginRight: 7 }}><path d={ICON.play} fill="#fff" /></svg>{running && action === "run" ? "Running…" : "Run"}
            </button>
            <button
              className="btn blue"
              onClick={submit}
              disabled={running || submitDisabled}
              title={submitDisabled ? "Seul le node Hello World est validé dans ce mini-projet" : undefined}
              style={{ padding: "9px 14px" }}
            >
              {running && action === "submit" ? "Checking…" : "Submit answer"}
            </button>
          </div>
        </div>
      </div>
      <div className="gutter-h" />
      <Console result={result} running={running} action={action} />
    </div>
  );
}

function Footer({ openToc, setOpenToc, status, exercise = FALLBACK_EXERCISE, nextEnabled = false, onNext }) {
  const xp = exercise.xpReward ? `${exercise.xpReward} XP` : "10 XP";
  return (
    <footer className="ftr">
      <div className="ftr-l">
        <button className="btn dark" onClick={() => setOpenToc(!openToc)} style={{ padding: "9px 12px" }}>
          <svg width="13" height="10" viewBox="0 0 16 12"><path d={ICON.list} fill="#CBD5E1" /></svg>
        </button>
        <div>
          <div className="ttl">{exercise.title || "Hello World"}</div>
          <div className="meta">
            {exercise.label || "Exercise 2"}
            <span className={"xp" + (status ? " won" : "")}>{status ? "Passed" : xp}</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn dark" style={{ padding: "9px 16px" }}>Back</button>
        <button
          className="btn dark"
          disabled={!nextEnabled}
          onClick={onNext}
          title={nextEnabled ? undefined : "Validez le node Hello World pour débloquer Next"}
          style={{ padding: "9px 16px" }}
        >
          Next
        </button>
      </div>
    </footer>
  );
}

function Toc({ onClose }) {
  return (
    <div className="toc">
      <div className="toc-h">
        <span>Java</span>
        <div className="ico" onClick={onClose}>
          <svg width="14" height="14" viewBox="0 0 24 24"><path d={ICON.close} fill="#020617" /></svg>
        </div>
      </div>
      <div className="toc-b">
        <div className="toc-group">
          <p>Hello World</p>
          {CH.map((c) => (
            <div key={c.n} className={"toc-row" + (c.cur ? " cur" : "")}>
              {c.cur
                ? <svg width="12" height="12" viewBox="0 0 20 20"><path d={ICON.lock} fill="#CBD5E1" /></svg>
                : <svg width="12" height="12" viewBox="0 0 25 24"><path d={ICON.check} fill="#84CC16" /></svg>}
              <span className="n">{c.n}</span>
              <span className="nm">{c.t}</span>
              <span className="x">{c.xp}</span>
            </div>
          ))}
        </div>
        {CHAPTERS.map((c) => (
          <div className="toc-group" key={c}>
            <p>{c}<span className="club">CLUB</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { slug } = useParams();
  const [exercise, setExercise] = useState(FALLBACK_EXERCISE);
  const [code, setCode] = useState(STARTER);
  const [out, setOut] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [lastAction, setLastAction] = useState(null);
  const [busy, setBusy] = useState(null);
  const [toc, setToc] = useState(false);
  const [toast, setToast] = useState(null);
  // Mini-projet : seul le node Hello World est validable, et sa réussite (XP en
  // localStorage) active le bouton Next vers la certification.
  const [nodePassed, setNodePassed] = useState(() => isExercisePassed(HELLO_WORLD_SLUG));
  const [certOpen, setCertOpen] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // Charge l'exercice depuis course_db (course-service) d'après le slug de l'URL.
  // Sans slug (/exercie), l'exercice par défaut est affiché.
  useEffect(() => {
    let cancelled = false;
    setCertOpen(false);
    setOut(null);
    setSubmitted(null);
    setLastAction(null);
    if (!slug) {
      setExercise(FALLBACK_EXERCISE);
      setCode(STARTER);
      setNodePassed(isExercisePassed(HELLO_WORLD_SLUG));
      return undefined;
    }
    fetchExerciseBySlug(slug)
      .then((data) => {
        if (cancelled) return;
        setExercise(data);
        setCode(data.starterCode || STARTER);
        setNodePassed(data.slug === HELLO_WORLD_SLUG && isExercisePassed(HELLO_WORLD_SLUG));
      })
      .catch(() => {
        /* course-service indisponible : le modèle par défaut reste affiché */
        if (!cancelled) setNodePassed(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  // Send the code to the backend: javac + java really execute it.
  const run = async () => {
    if (busy) return;
    setBusy("run");
    setLastAction("run");
    try {
      setOut(await runJava(code));
    } catch (error) {
      const message = error?.message || "Cannot reach the code runner.";
      setOut({
        ok: false,
        compiled: false,
        stage: "network",
        output: "",
        stderr: message,
        error: message,
      });
    } finally {
      setBusy(null);
    }
  };

  const isHelloWorld = exercise.slug === HELLO_WORLD_SLUG;
  const exerciseXp = exercise.xpReward > 0 ? exercise.xpReward : HELLO_WORLD_XP;

  // Run the code on the backend, then check the real output against the exercise tests.
  const submit = async () => {
    if (busy) return;
    if (!isHelloWorld) {
      showToast("Seul le node Hello World est validé dans ce mini-projet");
      return;
    }
    setBusy("submit");
    setLastAction("submit");
    try {
      const result = await submitJava(code, HELLO_WORLD_SLUG);
      setSubmitted(result);
      if (result.passed) {
        const { alreadyPassed, totalXp } = markExercisePassed(HELLO_WORLD_SLUG, exerciseXp);
        setNodePassed(true);
        showToast(
          alreadyPassed
            ? "Exercise passed! XP already earned"
            : `Exercise passed! +${exerciseXp} XP earned (total ${totalXp} XP)`,
        );
      } else {
        showToast("Not quite — check the console");
      }
    } catch (error) {
      const message = error?.message || "Cannot reach the code runner.";
      setSubmitted({
        ok: false,
        compiled: false,
        stage: "network",
        passed: false,
        output: "",
        stderr: message,
        error: message,
        tests: [],
      });
      showToast("Could not reach the code runner");
    } finally {
      setBusy(null);
    }
  };

  const result = lastAction === "submit" ? submitted : out;
  const passed = isHelloWorld && nodePassed;
  const nextEnabled = passed;
  const openCertificate = () => {
    if (!nextEnabled) return;
    setCertOpen(true);
  };

  return (
    <div className="app">
      <Header chapterTitle={exercise.chapterTitle || "Hello World"} />
      <div className="body">
        <Doc exercise={exercise} />
        <div className="gutter-v" />
        <Editor
          code={code}
          setCode={setCode}
          run={run}
          submit={submit}
          result={result}
          running={busy !== null}
          action={busy ?? lastAction}
          editorKey={exercise.id ?? exercise.slug ?? "default"}
          submitDisabled={!isHelloWorld}
        />
      </div>
      <Footer
        openToc={toc}
        setOpenToc={setToc}
        status={passed}
        exercise={exercise}
        nextEnabled={nextEnabled}
        onNext={openCertificate}
      />
      {toc && <Toc onClose={() => setToc(false)} />}
      {certOpen ? (
        <div
          className="codedex codedex-java"
          style={{ minHeight: 0, height: 0, background: "transparent" }}
        >
          <JavaCertificateModal image={JAVA_CERT_IMAGE} onClose={() => setCertOpen(false)} />
        </div>
      ) : null}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}