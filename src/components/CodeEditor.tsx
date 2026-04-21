"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Save, RotateCcw, Download } from "lucide-react";

interface CodeEditorProps {
  initialCode?: string;
}

export default function CodeEditor({ initialCode = "" }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);

  const handleSave = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pandas_exercise.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setCode(initialCode);
  };

  return (
    <div className="rounded-xl border border-border-default overflow-hidden bg-bg-tertiary">
      <div className="flex items-center justify-between px-4 py-2.5 bg-bg-secondary border-b border-border-default">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-accent-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-accent-secondary/60" />
            <div className="w-3 h-3 rounded-full bg-accent-primary/60" />
          </div>
          <span className="text-xs font-mono text-text-muted">pandas_exercise.py</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs text-text-muted hover:text-text-primary hover:bg-bg-hover transition-all"
            title="重置代码"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs text-text-muted hover:text-accent-primary hover:bg-accent-primary/5 transition-all"
            title="下载代码"
          >
            <Download className="w-3.5 h-3.5" />
            <span>下载</span>
          </button>
        </div>
      </div>
      <Editor
        height="400px"
        defaultLanguage="python"
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          minimap: { enabled: false },
          scrollBeyondLastLine: true,
          lineNumbers: "on",
          renderLineHighlight: "line",
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          wordWrap: "on",
          tabSize: 4,
          cursorBlinking: "smooth",
          smoothScrolling: true,
        }}
      />
    </div>
  );
}
