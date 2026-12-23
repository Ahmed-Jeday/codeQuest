import React from "react";
import Editor from "@monaco-editor/react";

/**
 * Java code editor backed by Monaco Editor.
 *
 * Monaco only handles editing (syntax highlighting, indentation, brackets...).
 * It does not compile or run anything: execution is done by the backend
 * (`server/index.js`) through the /api/run and /api/submit endpoints.
 */
export default function CodeEditor({
  initialCode = "",
  onCodeChange,
  readOnly = false,
}) {
  return (
    <div className="code-editor">
      <Editor
        height="100%"
        width="100%"
        language="java"
        theme="vs-dark"
        defaultValue={initialCode}
        onChange={(value) => onCodeChange?.(value ?? "")}
        loading={<span className="editor-loading">Loading Java editor…</span>}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          automaticLayout: true,
          tabSize: 4,
          insertSpaces: true,
          wordWrap: "on",
          readOnly,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}
