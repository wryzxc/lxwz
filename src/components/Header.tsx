"use client";

import Link from "next/link";
import { Terminal } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border-default">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors duration-200">
            <Terminal className="w-4 h-4 text-accent-primary" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-text-primary">
            Pandas Bootcamp
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
            首页
          </Link>
          <Link href="/#projects" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
            特训项目
          </Link>
          <Link href="/about" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
            关于
          </Link>
          <Link
            href="/#projects"
            className="px-4 h-10 rounded-lg bg-accent-primary text-bg-primary text-sm font-semibold hover:bg-accent-primary/90 transition-all duration-150 active:scale-98"
          >
            开始学习
          </Link>
        </nav>

        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border-default bg-bg-primary px-6 py-4 space-y-3">
          <Link href="/" className="block text-sm text-text-secondary hover:text-text-primary transition-colors">
            首页
          </Link>
          <Link href="/#projects" className="block text-sm text-text-secondary hover:text-text-primary transition-colors">
            特训项目
          </Link>
          <Link href="/about" className="block text-sm text-text-secondary hover:text-text-primary transition-colors">
            关于
          </Link>
        </div>
      )}
    </header>
  );
}
