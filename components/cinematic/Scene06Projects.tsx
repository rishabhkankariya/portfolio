"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Spotlight } from "../motion-primitives/Spotlight";
import { AnimatedTabs } from "../motion-primitives/AnimatedTabs";

const projects = [
  {
    num: "01",
    name: "Smart Bus Pass System",
    category: "Cloud & DevOps",
    description:
      "A cloud-native digital pass platform deployed on Azure, Nginx, and SSL with secure session authentication, Razorpay gateway, automated PDF receipts, and admin metric dashboards.",
    icons: [
      "/icons/react.svg",
      "/icons/javascript.svg",
      "/icons/mysql.svg",
      "/icons/aws.svg",
      "/icons/docker.svg",
    ],
    github: "https://github.com/rishabhkankariya/bus-pass-system",
    live: "https://smart-bus-pass-system.pages.dev/",
  },
  {
    num: "02",
    name: "AI Chatbot Platform",
    category: "AI & Automation",
    description:
      "Built and deployed a login-enabled AI chatbot platform with secure cloud hosting, knowledge base embeddings, user session persistence, and database integration.",
    icons: [
      "/icons/react.svg",
      "/icons/javascript.svg",
      "/icons/python.svg",
      "/icons/aws.svg",
      "/icons/docker.svg",
    ],
    github: "https://github.com/rishabhkankariya",
    live: "https://ai-chatbot-system-by-rishabhkankariya.pages.dev/",
  },
  {
    num: "03",
    name: "Student-Institute Portal",
    category: "Full-Stack",
    description:
      "Full-stack student-institute portal featuring registration management, document verification, admin approval workflows, and interactive dashboards built with PHP, MySQL, and JavaScript.",
    icons: ["/icons/javascript.svg", "/icons/mysql.svg", "/icons/react.svg"],
    github: "https://github.com/rishabhkankariya",
    live: "https://ekitabhghar-project.onrender.com/",
  },
  {
    num: "04",
    name: "Personal Portfolio Website",
    category: "Full-Stack",
    description:
      "Designed and deployed a responsive engineering portfolio featuring interactive Three.js 3D infrastructure models, Tailwind CSS, dark mode support, and fast static delivery.",
    icons: ["/icons/react.svg", "/icons/typescript.svg", "/icons/nextjs.svg"],
    github: "https://github.com/rishabhkankariya",
    live: "https://rishabhkankariya.pages.dev/",
  },
  {
    num: "05",
    name: "ZEN Project Hub",
    category: "Full-Stack",
    description:
      "Shared engineering repository, cloud architecture design templates, and workflow collaboration utilities built for innovators across the Zone Of Engineering Innovators.",
    icons: ["/icons/react.svg", "/icons/javascript.svg", "/icons/mysql.svg"],
    github: "https://github.com/rishabhkankariya/ZEN_Project",
    live: "",
  },
  {
    num: "06",
    name: "Company Discovery Engine",
    category: "AI & Automation",
    description:
      "Automated web crawler, structured data indexer, and discovery engine configured with automated GitHub Actions CI/CD pipelines.",
    icons: ["/icons/javascript.svg", "/icons/mysql.svg", "/icons/github.svg"],
    github: "https://github.com/adityarajlonkar09-commits/CDE",
    live: "",
  },
];

const categories = [
  { id: "All", label: "All" },
  { id: "Cloud & DevOps", label: "Cloud & DevOps" },
  { id: "AI & Automation", label: "AI & Automation" },
  { id: "Full-Stack", label: "Full-Stack" },
];

export default function Scene06Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              Featured Works · Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Selected Works
            </h2>
          </div>

          <div className="overflow-x-auto max-w-full">
            <AnimatedTabs
              tabs={categories}
              activeTab={selectedCategory}
              onChange={setSelectedCategory}
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <Spotlight className="architect-card p-6 flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20">
                        {project.num}
                      </span>

                      <span className="text-[11px] font-mono font-medium text-[var(--text-secondary)] px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-color)] mb-2.5 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                      {project.name}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Stack Icons */}
                    <div className="flex items-center gap-2 mb-5 pt-4 border-t border-[var(--border-color)] flex-wrap">
                      {project.icons.map((icon, i) => (
                        <div
                          key={i}
                          className="w-7 h-7 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center p-1"
                        >
                          <Image
                            src={icon}
                            alt=""
                            width={16}
                            height={16}
                            className="object-contain"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-2.5">
                      {project.live && (
                        <Link
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      )}

                      {project.github && (
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`py-2 px-3 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--border-color)] text-[var(--text-color)] text-xs font-semibold border border-[var(--border-color)] flex items-center justify-center gap-1.5 transition-colors ${
                            !project.live ? "w-full" : ""
                          }`}
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </Spotlight>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
