"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Sun,
  Moon,
  FileDown,
  Mail,
  Code2,
  GraduationCap,
  Award,
  Wrench,
  Home,
  Bot,
  Check,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/contexts/ThemeContext";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedNotice, setCopiedNotice] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("toggle-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("toggle-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const actions = [
    {
      id: "ai-assistant",
      title: "Ask Rishabh's AI Assistant",
      icon: <Bot className="w-4 h-4 text-blue-500" />,
      category: "AI",
      run: () => {
        window.dispatchEvent(new CustomEvent("open-ai-chatbot"));
        setIsOpen(false);
      },
    },
    {
      id: "hero",
      title: "Go to Hero & 3D Cluster Core",
      icon: <Home className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "about",
      title: "Go to About & Leadership",
      icon: <Code2 className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "capabilities",
      title: "Go to Core Disciplines",
      icon: <Wrench className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "projects",
      title: "Go to Selected Works",
      icon: <Code2 className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "experience",
      title: "Go to Roadmap & Experience",
      icon: <GraduationCap className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "credentials",
      title: "Go to Certificates & Tech Matrix",
      icon: <Award className="w-4 h-4" />,
      category: "Navigate",
      run: () => {
        document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "theme",
      title: "Toggle Light / Dark Mode",
      icon: theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      category: "Preferences",
      run: () => {
        toggleTheme();
        setIsOpen(false);
      },
    },
    {
      id: "resume",
      title: "Download Resume (PDF)",
      icon: <FileDown className="w-4 h-4" />,
      category: "Action",
      run: () => {
        window.open("/Profile (1).pdf", "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "github",
      title: "View GitHub Profile",
      icon: <FaGithub className="w-4 h-4" />,
      category: "External",
      run: () => {
        window.open("https://github.com/rishabhkankariya", "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "email",
      title: copiedNotice ? "Email Copied to Clipboard" : "Copy Email Address",
      icon: copiedNotice ? <Check className="w-4 h-4 text-emerald-500" /> : <Mail className="w-4 h-4" />,
      category: "Action",
      run: () => {
        navigator.clipboard.writeText("rishabhkankariya53@gmail.com");
        setCopiedNotice(true);
        setTimeout(() => {
          setCopiedNotice(false);
          setIsOpen(false);
        }, 700);
      },
    },
  ];

  const filtered = actions.filter(
    (act) =>
      act.title.toLowerCase().includes(query.toLowerCase()) ||
      act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[200] flex items-start justify-center pt-20 sm:pt-28 px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden shadow-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] rounded-2xl z-10"
          >
            <div className="p-3.5 border-b border-[var(--border-color)] flex items-center gap-3">
              <Search className="w-4 h-4 text-blue-500 shrink-0" />
              <label htmlFor="command-palette-search" className="sr-only">
                Search commands
              </label>
              <input
                id="command-palette-search"
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, toggle theme, or run action..."
                className="w-full bg-transparent border-none outline-none text-sm font-medium text-[var(--text-color)] placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close command palette"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={act.run}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[var(--bg-secondary)] text-left transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 text-[var(--text-color)]">
                      <div className="w-7 h-7 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {act.icon}
                      </div>
                      <span className="text-sm font-medium">{act.title}</span>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-muted)] font-mono">
                      {act.category}
                    </span>
                  </button>
                ))
              ) : (
                <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No commands matching &ldquo;{query}&rdquo;
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>COMMAND PALETTE</span>
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
