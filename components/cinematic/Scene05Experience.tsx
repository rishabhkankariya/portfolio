"use client";

import React from "react";
import { GraduationCap, Briefcase } from "lucide-react";

const workRoles = [
  {
    title: "CodeAlpha",
    role: "Cloud Computing Intern",
    period: "May 2026 – Jun 2026",
    desc: "Executed cloud deployment workflows on Linux and Microsoft Azure configuring Nginx, Cloudflare, and SSL. Took Smart Bus Pass System and AI Chatbot Platform from build to live production hosting.",
    tag: "Cloud Intern",
  },
  {
    title: "Zone Of Engineering Innovators (ZEN)",
    role: "Technical Secretary",
    period: "Feb 2026 – Present",
    desc: "Spearheaded technical workflows, campus-wide engineering initiatives, and student infrastructure development.",
    tag: "Leadership",
  },
  {
    title: "Techfest, IIT Bombay",
    role: "Campus Ambassador",
    period: "Jun 2026 – Present",
    desc: "Representing Asia's largest science and technology festival, driving technical engagements and student outreach.",
    tag: "Ambassador",
  },
  {
    title: "Thinking Machines E-Learning Center",
    role: "Java Trainee",
    period: "Aug 2024 – Oct 2025",
    desc: "Trained in Core and Advanced Java (OOP, JDBC, servlets, file I/O) and built backend mini-projects with database connectivity.",
    tag: "Trainee",
  },
  {
    title: "Allsoft Infotech & Multimedia Pvt. Ltd.",
    role: "Front-End Development Intern",
    period: "Nov 2024 – Jan 2025",
    desc: "Built and debugged responsive, cross-browser web layouts with HTML/CSS, aligning front-end interfaces with backend systems.",
    tag: "Internship",
  },
  {
    title: "Manal Softtech Pvt. Ltd.",
    role: "Web Development Intern",
    period: "Mar 2023 – Jun 2023",
    desc: "Built responsive websites with HTML, CSS, and JavaScript, and collaborated on backend integration and cross-browser testing.",
    tag: "Internship",
  },
  {
    title: "Programmers Point Software Training Institute",
    role: "Student Trainee",
    period: "Sep 2022 – Mar 2023",
    desc: "Built strong foundations in C and C++ pointers, memory management, and OOP through hands-on problem-solving.",
    tag: "Training",
  },
];

const educationHistory = [
  {
    title: "MIT ADT University, Pune",
    degree: "B.Tech, Computer Science Engineering (Cloud Computing)",
    period: "Aug 2025 – Jun 2028 (Expected)",
    desc: "Maintaining CGPA: 8.70. Specializing in Cloud Computing, DevOps Automation, Microservices Architectures, and Linux Systems.",
    tag: "CGPA: 8.70",
  },
  {
    title: "Govt. Polytechnic College, Ujjain",
    degree: "Diploma, Computer Science Engineering",
    period: "Aug 2022 – Jun 2025",
    desc: "Completed with CGPA: 7.94. Built deep core competence in data structures, DBMS, computer networks, and operating systems.",
    tag: "CGPA: 7.94",
  },
  {
    title: "Govt. Excellence H.S. School, Ujjain",
    degree: "Higher Secondary (PCM Science Stream)",
    period: "Apr 2020 – Mar 2022",
    desc: "Focused on analytical problem solving, Physics, Chemistry, and Mathematics.",
    tag: "High School",
  },
];

export default function Scene05Experience() {
  return (
    <section
      id="experience"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              Roadmap &amp; Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Engineering Tenure
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Chronological progression across industry internships, organizational leadership, and academic degrees.
          </p>
        </div>

        {/* Dual Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-color)]">
                Experience &amp; Roles
              </h3>
            </div>

            <div className="relative border-l border-[var(--border-strong)] ml-4 pl-6 space-y-4">
              {workRoles.map((job, idx) => (
                <div key={idx} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-cyan-400 ring-4 ring-[var(--bg-color)]"
                  />

                  <div className="architect-card p-5">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                      <h4 className="text-base font-bold text-[var(--text-color)]">
                        {job.title}
                      </h4>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)]">
                        {job.tag}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-blue-600 dark:text-cyan-400 font-medium mb-2.5">
                      {job.role} · {job.period}
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {job.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-color)]">
                Academic Journey
              </h3>
            </div>

            <div className="relative border-l border-[var(--border-strong)] ml-4 pl-6 space-y-4">
              {educationHistory.map((edu, idx) => (
                <div key={idx} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-sm rotate-45 bg-emerald-500 ring-4 ring-[var(--bg-color)]"
                  />

                  <div className="architect-card p-5">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                      <h4 className="text-base font-bold text-[var(--text-color)]">
                        {edu.title}
                      </h4>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400">
                        {edu.tag}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-blue-600 dark:text-cyan-400 font-medium mb-1">
                      {edu.degree}
                    </div>

                    <div className="text-[11px] font-mono text-[var(--text-muted)] mb-2.5">
                      {edu.period}
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
