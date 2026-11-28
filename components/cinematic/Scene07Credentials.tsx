"use client";

import React, { useState, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X, ExternalLink } from "lucide-react";

interface CertificateItem {
  title: string;
  desc: string;
  badge: string;
  category: "Cloud & DevOps" | "AI & Data" | "Software & Web";
  img: string;
  link: string;
  color: string;
}

const certificates: CertificateItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    desc: "Certified in OCI Core Architecture, Cloud Security, Networking, IAM Governance, and Autonomous Cloud Services. (ID: 103138957OCI25FNDCFA)",
    badge: "Oracle OCI",
    category: "Cloud & DevOps",
    img: "/images/oracle-oci.png",
    link: "https://brm-certview.oracle.com/ords/certview/ecertificate?ssn=OC7675937&trackId=OCI25FNDCFA&key=e052811990480d8f75fc852074c87eaa29e49524",
    color: "#FBBF24",
  },
  {
    title: "Introduction to Generative AI — Google Cloud",
    desc: "Mastery in Generative AI Fundamentals, Large Language Models (LLMs), Machine Learning Concepts, AI Applications, and Responsible AI Principles.",
    badge: "Google Cloud",
    category: "AI & Data",
    img: "/images/google-genai.png",
    link: "https://www.cloudskillsboost.google/",
    color: "#38BDF8",
  },
  {
    title: "Internal Smart India Hackathon 2025",
    desc: "Certificate of Active Participation awarded to Team PathKeepers (Rishabh Kankariya) for engineering innovative solutions at MIT-ADT University.",
    badge: "SIH 2025",
    category: "Software & Web",
    img: "/images/smartindiahackathon.png",
    link: "/images/smartindiahackathon.png",
    color: "#34D399",
  },
  {
    title: "Cloud Computing Workshop — Techfest IIT Bombay",
    desc: "Hands-on participation certificate in Cloud Computing infrastructure, virtualization, and distributed systems conducted by Techfest, IIT Bombay.",
    badge: "IIT Bombay",
    category: "Cloud & DevOps",
    img: "/images/techfest-iitb.png",
    link: "/images/techfest-iitb.png",
    color: "#8B5CF6",
  },
  {
    title: "GFG Python Skill Up — GeeksforGeeks",
    desc: "Mastered core Python programming, data structures, and Database Management Systems (DBMS) connectivity. (ID: 541430a8cc58ed86b9951f8ece5f5e95)",
    badge: "GeeksforGeeks",
    category: "AI & Data",
    img: "/images/gfg-python.png",
    link: "https://www.geeksforgeeks.org/certificate/541430a8cc58ed86b9951f8ece5f5e95",
    color: "#34D399",
  },
  {
    title: "Thinking Machines E-Coaching",
    desc: "Java and J2EE programming certification course covering core architectures, OOP patterns, and JDBC.",
    badge: "Java & J2EE",
    category: "Software & Web",
    img: "/images/thinking.jpg",
    link: "https://drive.google.com/file/d/156JPFx61TJmEXnEH0qEEfbamS8Hycdzz/view?usp=sharing",
    color: "#FBBF24",
  },
  {
    title: "DevOps Workshop — CoreXTech",
    desc: "Hands-on participation certificate in modern DevOps tooling from CoreXTech.",
    badge: "DevOps",
    category: "Cloud & DevOps",
    img: "/images/corextech.png",
    link: "https://drive.google.com/file/d/1Y4Y5-EUqoZHpP14EMLq8ql7F19nh66WX/view?usp=sharing",
    color: "#FBBF24",
  },
  {
    title: "AI For Engineers — Outskill",
    desc: "Generative AI and modern AI engineering workshop from Outskill.",
    badge: "GenAI",
    category: "AI & Data",
    img: "/images/GenAi.png",
    link: "https://drive.google.com/file/d/1xWBzRHetCM5WsO9XC9XLnuIzaJ1zdrSz/view?usp=sharing",
    color: "#8B5CF6",
  },
  {
    title: "Manal Softtech Pvt Ltd",
    desc: "Comprehensive HTML5, CSS3, JS, jQuery, and Bootstrap development training.",
    badge: "Web Dev",
    category: "Software & Web",
    img: "/images/manal.jpg",
    link: "https://drive.google.com/file/d/1hZtA6uDwsp2A91cg51OXiWAWXD2rbuGc/view?usp=sharing",
    color: "#38BDF8",
  },
  {
    title: "Programmers Point Ujjain",
    desc: "Solid foundation in C and C++ programming, OOP, and data structures.",
    badge: "C/C++",
    category: "Software & Web",
    img: "/images/Programmer.jpg",
    link: "https://drive.google.com/file/d/15JEl24wPIXKRYrziA7nnb-nTPet1Ow6W/view?usp=sharing",
    color: "#8B5CF6",
  },
  {
    title: "Allsoft Infotech Pvt Ltd",
    desc: "Advanced web layout implementation and front-end interface engineering.",
    badge: "Web Dev",
    category: "Software & Web",
    img: "/images/all.jpg",
    link: "https://drive.google.com/file/d/1cEu65xtP2JRD9CA3xdmw1kwh-J0NvUjr/view?usp=drive_link",
    color: "#38BDF8",
  },
  {
    title: "UNXT by Unnati Foundation",
    desc: "Soft Skill Development Program and professional workplace communication.",
    badge: "Soft Skills",
    category: "Software & Web",
    img: "/images/unati.jpg",
    link: "https://drive.google.com/file/d/1bzrFaiXsjOe9S1SOKKDdB6sRqTflEOiu/view?usp=sharing",
    color: "#34D399",
  },
];

const categories = ["All", "Cloud & DevOps", "AI & Data", "Software & Web"] as const;

const techStack = [
  { name: "AWS", icon: "/icons/aws.svg" },
  { name: "Docker", icon: "/icons/docker.svg" },
  { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
  { name: "Terraform", icon: "/icons/terraform.svg" },
  { name: "Linux", icon: "/icons/linux.svg" },
  { name: "ArgoCD", icon: "/icons/argocd.svg" },
  { name: "Grafana", icon: "/icons/grafana.svg" },
  { name: "Prometheus", icon: "/icons/prometheus.svg" },
  { name: "JavaScript", icon: "/icons/javascript.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "Next.js", icon: "/icons/nextjs.svg" },
  { name: "Golang", icon: "/icons/golang.svg" },
  { name: "MySQL", icon: "/icons/mysql.svg" },
  { name: "MongoDB", icon: "/icons/mongodb.svg" },
  { name: "GitHub", icon: "/icons/github.svg" },
  { name: "Jenkins", icon: "/icons/jenkins.svg" },
];

const ITEMS_PER_PAGE = 6;

export default function Scene07Credentials() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCerts = useMemo(() => {
    if (selectedCategory === "All") return certificates;
    return certificates.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredCerts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedCerts = filteredCerts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setDirection(-1);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    if (next === safePage) return;
    setDirection(next > safePage ? 1 : -1);
    setCurrentPage(next);
  };

  const openModal = (cert: CertificateItem) => {
    setActiveCert(cert);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      id="credentials"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden my-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Scene Header & Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-dashed border-[#1E293B]/20 dark:border-white/10 pb-6">
          <div>
            <span className="sticker-badge bg-[#34D399] text-[#1E293B] mb-3">
              CREDENTIALS &amp; CAPABILITIES
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1E293B] dark:text-white tracking-tight">
              Certificates &amp; Matrix
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all duration-200 border-2 border-[#1E293B] dark:border-white cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#FBBF24] text-[#1E293B] shadow-[3px_3px_0px_0px_#1E293B] translate-x-[-1px] translate-y-[-1px]"
                    : "bg-white dark:bg-[#1E293B] text-[#1E293B] dark:text-white hover:bg-[#8B5CF6]/15 shadow-[2px_2px_0px_0px_#1E293B] dark:shadow-[2px_2px_0px_0px_#F8FAFC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Paginated Certificates Grid */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${selectedCategory}-${safePage}`}
            custom={direction}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * 24 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * -24 }
            }
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {paginatedCerts.map((cert, index) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -5, rotate: index % 2 === 0 ? -1 : 1, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="sticker-card overflow-hidden rounded-3xl border-2 border-[#1E293B] dark:border-white bg-white dark:bg-[#1E293B] shadow-[6px_6px_0px_0px_#1E293B] dark:shadow-[6px_6px_0px_0px_#F8FAFC] flex flex-col justify-between h-full group"
              >
                <div className="relative h-56 sm:h-60 w-full border-b-2 border-[#1E293B] dark:border-white/20 overflow-hidden bg-[#FFFDF5] dark:bg-[#0F172A] p-2.5 flex items-center justify-center">
                  <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xs">
                    <Image
                      src={cert.img}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain object-center transition-transform duration-500 group-hover:scale-105 select-none pointer-events-none"
                    />
                  </div>

                  <div
                    className="absolute top-4 right-4 border-2 border-[#1E293B] text-[#1E293B] font-black rounded-full text-xs px-3 py-0.5 shadow-[2px_2px_0px_0px_#1E293B]"
                    style={{ backgroundColor: cert.color }}
                  >
                    ★ {cert.badge}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="text-lg font-black text-[#1E293B] dark:text-white mb-2 leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#1E293B]/70 dark:text-[#94A3B8] font-medium leading-relaxed">
                      {cert.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t-2 border-dashed border-[#1E293B]/15 dark:border-white/10 flex items-center justify-between text-xs font-mono font-bold">
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="inline-flex items-center gap-1.5 text-[#1E293B] dark:text-white hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>PREVIEW</span>
                    </button>

                    <Link
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#8B5CF6] dark:text-[#A78BFA] hover:underline"
                    >
                      <span>VIEW CREDENTIAL</span>
                      <span className="text-base font-black">↗</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t-2 border-dashed border-[#1E293B]/20 dark:border-white/10">
          <p className="text-xs font-mono font-bold text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            SHOWING{" "}
            <span className="text-[#1E293B] dark:text-white">
              {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredCerts.length)}
            </span>{" "}
            OF{" "}
            <span className="text-[#1E293B] dark:text-white">
              {filteredCerts.length}
            </span>{" "}
            CREDENTIALS
          </p>

          <nav aria-label="Certifications pagination" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              aria-label="Previous certification page"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-[#1E293B] border-2 border-[#1E293B] dark:border-white shadow-[2px_2px_0px_0px_#1E293B] dark:shadow-[2px_2px_0px_0px_#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-mono font-bold text-[#1E293B] dark:text-white hover:bg-[#FBBF24] hover:text-[#1E293B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>PREV</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isCurrent = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-label={`Page ${page}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`min-w-8 h-8 px-2.5 rounded-full text-xs font-mono font-black border-2 border-[#1E293B] dark:border-white transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-[#8B5CF6] text-white shadow-[3px_3px_0px_0px_#1E293B] dark:shadow-[3px_3px_0px_0px_#F8FAFC]"
                        : "bg-white dark:bg-[#1E293B] text-[#1E293B] dark:text-white shadow-[2px_2px_0px_0px_#1E293B] dark:shadow-[2px_2px_0px_0px_#F8FAFC] hover:bg-[#FBBF24] hover:text-[#1E293B]"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              aria-label="Next certification page"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-[#1E293B] border-2 border-[#1E293B] dark:border-white shadow-[2px_2px_0px_0px_#1E293B] dark:shadow-[2px_2px_0px_0px_#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-mono font-bold text-[#1E293B] dark:text-white hover:bg-[#FBBF24] hover:text-[#1E293B] transition-colors cursor-pointer"
            >
              <span>NEXT</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>

        {/* Complete Technology Matrix Pill Cloud */}
        <div className="space-y-4 pt-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8] font-black block">
            Complete Technology &amp; Tooling Matrix
          </span>

          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <motion.div
                key={tech.name}
                whileHover={{ y: -2, rotate: 2 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#1E293B] border-2 border-[#1E293B] dark:border-white text-xs font-mono font-bold text-[#1E293B] dark:text-white shadow-[3px_3px_0px_0px_#1E293B] dark:shadow-[3px_3px_0px_0px_#F8FAFC] hover:bg-[#FBBF24] hover:text-[#1E293B] transition-colors"
              >
                <Image
                  src={tech.icon}
                  alt={tech.name}
                  width={18}
                  height={18}
                  className="object-contain"
                />
                <span className="font-extrabold">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Native Credential Preview Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-[min(680px,calc(100vw-2rem))] rounded-3xl bg-[#FFFDF5] dark:bg-[#1E293B] text-[#1E293B] dark:text-white border-2 border-[#1E293B] dark:border-white p-0 shadow-[8px_8px_0px_0px_#1E293B] dark:shadow-[8px_8px_0px_0px_#F8FAFC] overflow-hidden backdrop:bg-[#0F172A]/75 backdrop:backdrop-blur-xs"
      >
        {activeCert && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-[#1E293B] dark:border-white/20">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="px-2.5 py-0.5 rounded-full border-2 border-[#1E293B] text-[#1E293B] text-[11px] font-mono font-black shrink-0"
                  style={{ backgroundColor: activeCert.color }}
                >
                  ★ {activeCert.badge}
                </span>
                <h4
                  id="cert-dialog-title"
                  className="text-sm sm:text-base font-black truncate"
                >
                  {activeCert.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close credential preview"
                className="p-1.5 rounded-full border-2 border-[#1E293B] dark:border-white bg-white dark:bg-[#0F172A] hover:bg-[#FBBF24] hover:text-[#1E293B] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-72 sm:h-96 w-full bg-[#FFFDF5] dark:bg-[#0F172A] p-4 flex items-center justify-center">
              <Image
                src={activeCert.img}
                alt={activeCert.title}
                fill
                sizes="(max-width: 768px) 95vw, 640px"
                className="object-contain p-3"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-2 border-dashed border-[#1E293B]/20 dark:border-white/10">
              <p className="text-xs sm:text-sm text-[#1E293B]/80 dark:text-[#94A3B8] font-medium leading-relaxed">
                {activeCert.desc}
              </p>

              <Link
                href={activeCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#8B5CF6] text-white border-2 border-[#1E293B] shadow-[3px_3px_0px_0px_#1E293B] text-xs font-mono font-black hover:bg-[#7C3AED] transition-colors"
              >
                <span>VERIFY</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
