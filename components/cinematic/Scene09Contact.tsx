"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  Loader2,
  ArrowUp,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Button } from "../ui/Button";

const socials = [
  {
    name: "GitHub",
    handle: "@rishabhkankariya",
    url: "https://github.com/rishabhkankariya",
    icon: <FaGithub className="w-5 h-5" />,
  },
  {
    name: "LinkedIn",
    handle: "/in/rishabh-kankariya",
    url: "https://www.linkedin.com/in/rishabh-kankariya-939a34257",
    icon: <FaLinkedin className="w-5 h-5" />,
  },
  {
    name: "Twitter / X",
    handle: "@rishabhkankariya",
    url: "https://x.com/rishabhkankariya",
    icon: <FaXTwitter size={18} />,
  },
  {
    name: "Direct Email",
    handle: "rishabhkankariya53@gmail.com",
    url: "mailto:rishabhkankariya53@gmail.com",
    icon: <Mail className="w-5 h-5" />,
  },
];

export default function Scene09Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rishabhkankariya53@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const googleFormUrl =
        "https://docs.google.com/forms/d/e/1FAIpQLSfIehg2p2gG0-7cNuoa2lSbZnUANmEy6kaXDdF6UQHBaKiqCQ/formResponse";
      const formPayload = new URLSearchParams();
      formPayload.append("emailAddress", email);
      formPayload.append("entry.154236407", name);
      formPayload.append("entry.648505000", message);

      await fetch(googleFormUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formPayload.toString(),
      });

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      window.location.href = `mailto:rishabhkankariya53@gmail.com?subject=Inquiry%20from%20${encodeURIComponent(
        name
      )}&body=${encodeURIComponent(message)}`;
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="cinematic-scene min-h-screen flex flex-col justify-between relative overflow-hidden pt-16 pb-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10 my-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Ready to Build?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Open for cloud engineering roles, DevOps automation, open-source initiatives, and technical collaborations.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Info & Socials */}
          <div className="lg:col-span-5 space-y-4">
            <div className="architect-card p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                    Email Address
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[var(--text-color)] truncate font-mono">
                    rishabhkankariya53@gmail.com
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-xs font-mono font-medium flex items-center gap-1.5 text-[var(--text-color)] cursor-pointer shrink-0 transition-colors"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="architect-card p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  Location
                </div>
                <div className="text-sm font-semibold text-[var(--text-color)]">
                  Ujjain, Madhya Pradesh, India
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {socials.map((s) => (
                <Link
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="architect-card p-4 flex flex-col items-center justify-center text-center gap-2.5 group hover:border-blue-500/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)] group-hover:text-blue-600 dark:group-hover:text-cyan-400 flex items-center justify-center transition-colors">
                    {s.icon}
                  </div>
                  <div className="max-w-full">
                    <span className="text-xs font-bold text-[var(--text-color)] block">
                      {s.name}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block truncate max-w-[130px]">
                      {s.handle}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="architect-card p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-color)] tracking-tight">
                  Direct Inquiry
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Send a direct message for engineering opportunities or project inquiries.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-medium flex items-center gap-2.5"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Your message has been sent successfully. Thank you for reaching out!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-semibold text-[var(--text-secondary)] uppercase tracking-wider"
                    >
                      Full Name <span className="text-blue-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Rishabh Kankariya"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] focus:border-blue-500 user-invalid:border-red-500 text-sm text-[var(--text-color)] placeholder:text-[var(--text-muted)] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-semibold text-[var(--text-secondary)] uppercase tracking-wider"
                    >
                      Email Address <span className="text-blue-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] focus:border-blue-500 user-invalid:border-red-500 text-sm text-[var(--text-color)] placeholder:text-[var(--text-muted)] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-semibold text-[var(--text-secondary)] uppercase tracking-wider"
                  >
                    Your Message <span className="text-blue-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about your project, role, or technical collaboration..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] focus:border-blue-500 text-sm text-[var(--text-color)] placeholder:text-[var(--text-muted)] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    icon={
                      isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )
                    }
                  >
                    {isSubmitting ? "Transmitting..." : "Transmit Message"}
                  </Button>

                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    STATUS: ALL SYSTEMS OPERATIONAL
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto pt-12 mt-12 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>&copy; 2026 RISHABH KANKARIYA · CLOUD &amp; DEVOPS ARCHITECTURE</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--border-strong)] text-[var(--text-color)] transition-colors cursor-pointer"
        >
          <span>Return to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </footer>
    </section>
  );
}
