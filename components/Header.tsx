"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, Bot, Command } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Practice", href: "#capabilities" },
    { label: "Work", href: "#projects" },
    { label: "Roadmap", href: "#experience" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact", isContact: true },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none"
      >
        <div className="w-full max-w-5xl flex items-center justify-between px-4 sm:px-5 py-2 rounded-2xl bg-[var(--bg-card)]/85 backdrop-blur-xl border border-[var(--border-color)] shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] pointer-events-auto transition-all">
          {/* Brand Mark */}
          <Link href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold tracking-tight shadow-xs group-hover:scale-105 transition-transform">
              RK
            </div>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-bold tracking-tight text-[var(--text-color)] group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                Rishabh Kankariya
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)] hidden sm:inline">
                Cloud &amp; DevOps Architect
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 text-xs font-medium">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  item.isContact
                    ? "bg-blue-600 text-white hover:bg-blue-700 font-semibold ml-1"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-color)] hover:bg-[var(--bg-secondary)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("toggle-command-palette"))}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors cursor-pointer"
              title="Open Command Palette (Ctrl+K)"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-ai-chatbot"))}
              className="whitespace-nowrap px-3 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 dark:text-cyan-300 border border-blue-500/25 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              title="Open AI Assistant"
            >
              <Bot className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">AI Assistant</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-color)] flex items-center justify-center cursor-pointer transition-colors shrink-0"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-color)] flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 bg-[var(--bg-card)]/95 backdrop-blur-xl border border-[var(--border-strong)] rounded-2xl p-4 shadow-2xl flex flex-col gap-2 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    item.isContact
                      ? "bg-blue-600 text-white"
                      : "text-[var(--text-color)] hover:bg-[var(--bg-secondary)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent("open-ai-chatbot"));
              }}
              className="mt-1 px-4 py-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-cyan-400 border border-blue-500/25 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Open AI Assistant</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
