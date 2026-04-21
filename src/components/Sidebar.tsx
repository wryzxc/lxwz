"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, BookOpen } from "lucide-react";
import { projects } from "@/data/projects";

interface SidebarProps {
  currentId: number;
}

const difficultyColors = {
  "入门": "text-accent-primary",
  "进阶": "text-accent-secondary",
  "高级": "text-accent-destructive",
};

export default function Sidebar({ currentId }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`hidden lg:block flex-shrink-0 transition-all duration-200 ${collapsed ? "w-12" : "w-64"}`}>
      <div className="sticky top-16 h-[calc(100vh-4rem)] border-r border-border-default bg-bg-primary flex flex-col">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="h-10 px-3 flex items-center justify-between text-xs text-text-muted hover:text-text-secondary transition-colors border-b border-border-default"
        >
          {!collapsed && <span className="font-medium">特训项目</span>}
          <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${collapsed ? "" : "rotate-180"}`} />
        </button>

        <nav className="flex-1 overflow-y-auto py-3">
          {projects.map((project) => {
            const isActive = project.id === currentId;
            return (
              <Link
                key={project.id}
                href={`/project/${project.id}`}
                className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-accent-primary/5 text-accent-primary border-r-2 border-accent-primary"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                }`}
              >
                {!collapsed && (
                  <>
                    <span className="text-xs font-mono text-text-muted w-5 flex-shrink-0">
                      {String(project.id).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="truncate">{project.title}</div>
                      <div className={`text-xs ${difficultyColors[project.difficulty]}`}>
                        {project.difficulty}
                      </div>
                    </div>
                  </>
                )}
                {collapsed && (
                  <span className="text-xs font-mono text-text-muted">
                    {String(project.id).padStart(2, "0")}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="p-4 border-t border-border-default">
            <Link href="/" className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors">
              <BookOpen className="w-4 h-4" />
              <span>返回首页</span>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
