"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  X,
  Minus,
  Maximize2,
  Minimize2,
  FolderOpen,
  Wrench,
  Briefcase,
  GraduationCap,
  Mail,
  FileDown,
  ExternalLink,
  Check,
  Copy,
  ArrowRight,
  User,
  Terminal,
  Trash2,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  processPortfolioQuery,
  ChatMessage,
  QuickActionItem,
  ROOT_QUICK_ACTIONS,
} from "@/lib/portfolioChatService";

function renderActionIcon(iconName: string) {
  switch (iconName) {
    case "projects":
      return <FolderOpen className="w-3 h-3" />;
    case "skills":
      return <Wrench className="w-3 h-3" />;
    case "experience":
      return <Briefcase className="w-3 h-3" />;
    case "contact":
      return <Mail className="w-3 h-3" />;
    case "resume":
      return <FileDown className="w-3 h-3" />;
    case "user":
      return <User className="w-3 h-3" />;
    case "credentials":
      return <GraduationCap className="w-3 h-3" />;
    default:
      return <Code2 className="w-3 h-3" />;
  }
}

export default function AiChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, posX: 0, posY: 0 });
  const modalRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      type: "TEXT",
      message:
        "Welcome! I am Rishabh Kankariya's AI Portfolio Assistant. Ask me anything about his cloud architecture, DevOps pipelines, selected projects, or professional background.",
      verified: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [quickActions, setQuickActions] = useState<QuickActionItem[]>(ROOT_QUICK_ACTIONS);
  const [inputVal, setInputVal] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateInitialPos = () => {
      const pad = 20;
      const modalWidth = Math.min(460, window.innerWidth - 32);
      const modalHeight = Math.min(620, window.innerHeight - 100);
      setPos({
        x: Math.max(pad, window.innerWidth - modalWidth - pad),
        y: Math.max(pad, window.innerHeight - modalHeight - pad),
      });
    };
    updateInitialPos();
    window.addEventListener("resize", updateInitialPos);
    return () => window.removeEventListener("resize", updateInitialPos);
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("open-ai-chatbot", handleOpen);
    return () => window.removeEventListener("open-ai-chatbot", handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isMinimized, isBusy]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isMaximized) return;
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input") || target.closest("a")) return;

    setIsDragging(true);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      posX: pos.x,
      posY: pos.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || isMaximized) return;
    const deltaX = e.clientX - dragStartRef.current.mouseX;
    const deltaY = e.clientY - dragStartRef.current.mouseY;

    const modalWidth = modalRef.current?.offsetWidth || 440;
    const modalHeight = modalRef.current?.offsetHeight || 600;

    const maxX = window.innerWidth - modalWidth - 10;
    const maxY = window.innerHeight - modalHeight - 10;

    const newX = Math.min(Math.max(10, dragStartRef.current.posX + deltaX), maxX);
    const newY = Math.min(Math.max(10, dragStartRef.current.posY + deltaY), maxY);

    setPos({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const scrollToSection = (hash: string) => {
    if (!hash) return;
    if (hash.startsWith("#")) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (hash.endsWith(".pdf")) {
      window.open(hash, "_blank");
    }
  };

  const sendMessage = async (textToSend: string, actionId?: string) => {
    const query = textToSend.trim();
    if (!query && !actionId) return;

    setInputVal("");
    const userMsg: ChatMessage = {
      id: "usr_" + Date.now(),
      role: "user",
      message: actionId ? `[Action] ${query}` : query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsBusy(true);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.message }));
      const result = await processPortfolioQuery(query, actionId, history);

      const botMsg: ChatMessage = {
        id: "bot_" + Date.now(),
        role: "bot",
        type: result.type,
        message: result.message,
        data: result.data,
        sources: result.sources,
        verified: result.verified,
        navigationId: result.navigationId,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);

      if (result.type === "NAVIGATION" && result.data?.path) {
        scrollToSection(result.data.path);
      }

      if (Array.isArray(result.quickActions) && result.quickActions.length > 0) {
        setQuickActions(result.quickActions);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "bot_err_" + Date.now(),
          role: "bot",
          type: "TEXT",
          message:
            "Could not process your question at this moment. You can browse Rishabh's sections directly or try a quick action below.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsBusy(false);
    }
  };

  const handleCopyEmail = (email = "rishabhkankariya53@gmail.com") => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome_reset",
        role: "bot",
        type: "TEXT",
        message:
          "Conversation restarted. Ask about Rishabh's cloud architectures, Kubernetes deployments, skills, or career milestones.",
        verified: true,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setQuickActions(ROOT_QUICK_ACTIONS);
  };

  return (
    <>
      {/* Floating Action Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="chatbot-fab"
            type="button"
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 16 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--bg-card)]/95 backdrop-blur-xl text-[var(--text-color)] border border-[var(--border-strong)] shadow-[0_12px_32px_rgba(15,23,42,0.16)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.55)] group cursor-pointer transition-all"
            aria-label="Open AI Assistant"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-blue-600 text-white">
              <Bot className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[var(--bg-card)]" />
            </div>

            <div className="flex flex-col text-left pr-1">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                Portfolio AI
              </span>
              <span className="text-xs font-bold tracking-tight">
                Ask Assistant
              </span>
            </div>

            <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-blue-500 transition-all" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-label="Rishabh Portfolio AI Assistant"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: isMaximized ? 0 : pos.x,
              y: isMaximized ? 0 : pos.y,
            }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", damping: 28, stiffness: 340 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              zIndex: 9999,
              width: isMaximized ? "100vw" : "min(460px, calc(100vw - 24px))",
              height: isMinimized ? "auto" : isMaximized ? "100vh" : "min(620px, calc(100vh - 40px))",
            }}
            className={`flex flex-col bg-[var(--bg-card)] border border-[var(--border-strong)] overflow-hidden shadow-2xl text-[var(--text-color)] ${
              isMaximized ? "rounded-none" : "rounded-2xl"
            }`}
          >
            {/* Header */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className={`flex items-center justify-between px-4 py-3 bg-slate-900 dark:bg-[#0B1120] text-white border-b border-white/10 select-none ${
                isMaximized ? "cursor-default" : "cursor-move"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold tracking-tight">
                      Rishabh&apos;s Portfolio AI
                    </h4>
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      ONLINE
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400">
                    Cloud &amp; DevOps Architecture Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMinimized(!isMinimized)}
                  title={isMinimized ? "Expand" : "Minimize"}
                  aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
                  className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMaximized(!isMaximized)}
                  title={isMaximized ? "Restore window" : "Maximize window"}
                  aria-label={isMaximized ? "Restore chat window" : "Maximize chat window"}
                  className="w-7 h-7 rounded-lg hover:bg-white/10 hidden sm:flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close Assistant"
                  aria-label="Close Assistant"
                  className="w-7 h-7 rounded-lg hover:bg-red-500/20 text-slate-300 hover:text-red-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-sm bg-[var(--bg-color)]">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 border ${
                          m.role === "user"
                            ? "bg-blue-600 text-white border-blue-500"
                            : "bg-[var(--bg-card)] text-[var(--text-color)] border-[var(--border-color)] shadow-xs"
                        }`}
                      >
                        {m.role === "bot" && (
                          <div className="flex items-center justify-between gap-3 pb-1.5 mb-1.5 border-b border-[var(--border-color)]">
                            <span className="flex items-center gap-1 text-[10px] font-mono font-semibold text-blue-600 dark:text-cyan-400">
                              <Bot className="w-3 h-3" />
                              <span>Rishabh AI</span>
                            </span>
                            {m.verified && (
                              <span className="inline-flex items-center gap-1 text-[9px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded">
                                <Check className="w-2.5 h-2.5" /> Verified
                              </span>
                            )}
                          </div>
                        )}

                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                          {m.message}
                        </p>

                        {m.data?.projects && Array.isArray(m.data.projects) && (
                          <div className="mt-2.5 space-y-2 pt-2 border-t border-[var(--border-color)]">
                            {m.data.projects.slice(0, 3).map((proj: any) => (
                              <div
                                key={proj.id}
                                className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs space-y-1.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-bold text-[var(--text-color)] flex items-center gap-1.5">
                                    <FolderOpen className="w-3 h-3 text-blue-500" />
                                    {proj.name}
                                  </span>
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-cyan-400 font-semibold">
                                    {proj.category}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[var(--text-muted)]">
                                  {proj.description}
                                </p>
                                <div className="flex items-center gap-3 pt-1">
                                  {proj.liveUrl && (
                                    <a
                                      href={proj.liveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                                    >
                                      <ExternalLink className="w-2.5 h-2.5" />
                                      <span>Live Demo</span>
                                    </a>
                                  )}
                                  {proj.githubUrl && (
                                    <a
                                      href={proj.githubUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--text-muted)] hover:underline"
                                    >
                                      <FaGithub className="w-2.5 h-2.5" />
                                      <span>GitHub</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {m.data?.categories && Array.isArray(m.data.categories) && (
                          <div className="mt-2.5 space-y-2 pt-2 border-t border-[var(--border-color)]">
                            {m.data.categories.slice(0, 4).map((cat: any) => (
                              <div key={cat.name} className="space-y-1">
                                <span className="text-[10px] font-mono font-semibold uppercase text-blue-600 dark:text-cyan-400 flex items-center gap-1">
                                  <Wrench className="w-2.5 h-2.5" />
                                  {cat.name}
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  {cat.skills?.map((s: string) => (
                                    <span
                                      key={s}
                                      className="text-[10px] bg-[var(--bg-secondary)] border border-[var(--border-color)] px-1.5 py-0.5 rounded font-mono"
                                    >
                                      {s}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {m.data?.roles && Array.isArray(m.data.roles) && (
                          <div className="mt-2.5 space-y-2 pt-2 border-t border-[var(--border-color)]">
                            {m.data.roles.slice(0, 3).map((r: any) => (
                              <div
                                key={r.company}
                                className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-bold flex items-center gap-1 text-[var(--text-color)]">
                                    <Briefcase className="w-3 h-3 text-cyan-500" />
                                    {r.role}
                                  </span>
                                  <span className="text-[9px] font-mono text-[var(--text-muted)]">
                                    {r.period}
                                  </span>
                                </div>
                                <p className="text-[10px] text-[var(--text-secondary)] font-semibold">
                                  {r.company}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {m.data?.email && (
                          <div className="mt-2.5 p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-mono font-semibold flex items-center gap-1.5 truncate">
                                <Mail className="w-3 h-3 text-blue-500 shrink-0" />
                                <span className="truncate">{m.data.email}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyEmail(m.data.email)}
                                className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-600 text-white flex items-center gap-1 cursor-pointer hover:bg-blue-700 shrink-0"
                              >
                                {copiedEmail ? <Check className="w-2.5 h-2.5" /> : <Copy className="w-2.5 h-2.5" />}
                                <span>{copiedEmail ? "Copied" : "Copy"}</span>
                              </button>
                            </div>
                          </div>
                        )}

                        {m.data?.downloadLabel && (
                          <div className="mt-2.5 p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-between">
                            <span className="text-xs font-semibold flex items-center gap-1.5">
                              <FileDown className="w-3.5 h-3.5 text-blue-500" />
                              <span>{m.data.title || "Resume PDF"}</span>
                            </span>
                            <a
                              href={m.data.url || "/Profile (1).pdf"}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold flex items-center gap-1 hover:bg-blue-700"
                            >
                              <FileDown className="w-3 h-3" />
                              <span>Download</span>
                            </a>
                          </div>
                        )}

                        {m.type === "NAVIGATION" && m.data?.path && (
                          <div className="mt-2 pt-1.5 border-t border-[var(--border-color)]">
                            <button
                              type="button"
                              onClick={() => scrollToSection(m.data.path)}
                              className="w-full py-1.5 px-3 rounded-lg bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-blue-700 transition-colors cursor-pointer"
                            >
                              <ArrowRight className="w-3 h-3" />
                              <span>Jump to {m.data.path}</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <span className="text-[9px] font-mono text-[var(--text-muted)] mt-1 px-1">
                        {m.timestamp}
                      </span>
                    </div>
                  ))}

                  {isBusy && (
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] p-2.5 bg-[var(--bg-card)] rounded-xl w-fit border border-[var(--border-color)]">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                      <span>Compiling response...</span>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="px-3 py-2 bg-[var(--bg-secondary)] border-t border-[var(--border-color)] overflow-x-auto flex gap-1.5">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => sendMessage(action.label, action.actionId)}
                      disabled={isBusy}
                      className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-blue-500 text-[var(--text-color)] transition-colors cursor-pointer"
                    >
                      <span className="text-blue-600 dark:text-cyan-400">
                        {renderActionIcon(action.icon)}
                      </span>
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(inputVal);
                  }}
                  className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)] flex items-center gap-2"
                >
                  <div className="relative flex-1">
                    <label htmlFor="ai-chat-input" className="sr-only">
                      Ask about projects, skills, or experience
                    </label>
                    <input
                      id="ai-chat-input"
                      type="text"
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      placeholder="Ask about projects, skills, or experience..."
                      disabled={isBusy}
                      className="w-full pl-3 pr-8 py-2 text-xs sm:text-sm bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-xl focus:outline-none focus:border-blue-500 text-[var(--text-color)] placeholder:text-[var(--text-muted)]"
                    />
                    <Terminal className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  </div>

                  <button
                    type="submit"
                    disabled={!inputVal.trim() || isBusy}
                    className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white transition-colors cursor-pointer flex items-center justify-center"
                    aria-label="Send Message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
