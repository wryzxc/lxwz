"use client";

import { useState } from "react";
import { FileText, Braces } from "lucide-react";
import CodeBlock from "./CodeBlock";

interface DatasetViewerProps {
  csv: string;
  json: string;
}

export default function DatasetViewer({ csv, json }: DatasetViewerProps) {
  const [activeTab, setActiveTab] = useState<"csv" | "json">("csv");

  return (
    <div className="rounded-xl border border-border-default overflow-hidden bg-bg-tertiary">
      <div className="flex items-center gap-0 border-b border-border-default">
        <button
          onClick={() => setActiveTab("csv")}
          className={`flex items-center gap-2 px-4 h-10 text-sm font-medium transition-colors duration-150 ${
            activeTab === "csv"
              ? "text-accent-primary border-b-2 border-accent-primary bg-bg-hover"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          <FileText className="w-4 h-4" />
          CSV 格式
        </button>
        <button
          onClick={() => setActiveTab("json")}
          className={`flex items-center gap-2 px-4 h-10 text-sm font-medium transition-colors duration-150 ${
            activeTab === "json"
              ? "text-accent-primary border-b-2 border-accent-primary bg-bg-hover"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          <Braces className="w-4 h-4" />
          JSON 格式
        </button>
      </div>
      <div className="p-4">
        <CodeBlock code={activeTab === "csv" ? csv : json} />
      </div>
    </div>
  );
}
