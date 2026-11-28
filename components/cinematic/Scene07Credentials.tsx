"use client";

import React, { useState, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { Spotlight } from "../motion-primitives/Spotlight";
import { AnimatedTabs } from "../motion-primitives/AnimatedTabs";

interface CertificateItem {
  title: string;
  desc: string;
  badge: string;
  category: "Cloud & DevOps" | "AI & Data" | "Software & Web";
  img: string;
  link: string;
}

const certificates: CertificateItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    desc: "Certified in OCI Core Architecture, Cloud Security, Networking, IAM Governance, and Autonomous Cloud Services. (ID: 103138957OCI25FNDCFA)",
    badge: "Oracle OCI",
    category: "Cloud & DevOps",
    img: "/images/oracle-oci.png",
    link: "https://brm-certview.oracle.com/ords/certview/ecertificate?ssn=OC7675937&trackId=OCI25FNDCFA&key=e052811990480d8f75fc852074c87eaa29e49524",
  },
  {
    title: "Introduction to Generative AI — Google Cloud",
    desc: "Mastery in Generative AI Fundamentals, Large Language Models (LLMs), Machine Learning Concepts, AI Applications, and Responsible AI Principles.",
    badge: "Google Cloud",
    category: "AI & Data",
    img: "/images/google-genai.png",
    link: "https://www.cloudskillsboost.google/",
  },
  {
    title: "Internal Smart India Hackathon 2025",
    desc: "Certificate of Active Participation awarded to Team PathKeepers (Rishabh Kankariya) for engineering innovative solutions at MIT-ADT University.",
    badge: "SIH 2025",
    category: "Software & Web",
    img: "/images/smartindiahackathon.png",
    link: "/images/smartindiahackathon.png",
  },
  {
    title: "Cloud Computing Workshop — Techfest IIT Bombay",
    desc: "Hands-on participation certificate in Cloud Computing infrastructure, virtualization, and distributed systems conducted by Techfest, IIT Bombay.",
    badge: "IIT Bombay",
    category: "Cloud & DevOps",
    img: "/images/techfest-iitb.png",
    link: "/images/techfest-iitb.png",
  },
  {
    title: "GFG Python Skill Up — GeeksforGeeks",
    desc: "Mastered core Python programming, data structures, and Database Management Systems (DBMS) connectivity. (ID: 541430a8cc58ed86b9951f8ece5f5e95)",
    badge: "GeeksforGeeks",
    category: "AI & Data",
    img: "/images/gfg-python.png",
    link: "https://www.geeksforgeeks.org/certificate/541430a8cc58ed86b9951f8ece5f5e95",
  },
  {
    title: "DevOps Workshop — CoreXTech",
    desc: "Hands-on participation certificate in modern DevOps tooling, CI/CD automation, and container workflows from CoreXTech.",
    badge: "DevOps",
    category: "Cloud & DevOps",
    img: "/images/corextech.png",
    link: "https://drive.google.com/file/d/1Y4Y5-EUqoZHpP14EMLq8ql7F19nh66WX/view?usp=sharing",
  },
  {
    title: "AI For Engineers — Outskill",
    desc: "Generative AI and modern AI engineering workshop covering applied LLM workflows from Outskill.",
    badge: "GenAI",
    category: "AI & Data",
    img: "/images/GenAi.png",
    link: "https://drive.google.com/file/d/1xWBzRHetCM5WsO9XC9XLnuIzaJ1zdrSz/view?usp=sharing",
  },
  {
    title: "Thinking Machines E-Coaching",
    desc: "Java and J2EE programming certification course covering core architectures, OOP patterns, and JDBC.",
    badge: "Java & J2EE",
    category: "Software & Web",
    img: "/images/thinking.jpg",
    link: "https://drive.google.com/file/d/156JPFx61TJmEXnEH0qEEfbamS8Hycdzz/view?usp=sharing",
  },
  {
    title: "Manal Softtech Pvt Ltd",
    desc: "Comprehensive HTML5, CSS3, JavaScript, jQuery, and Bootstrap web development training.",
    badge: "Web Dev",
    category: "Software & Web",
    img: "/images/manal.jpg",
    link: "https://drive.google.com/file/d/1hZtA6uDwsp2A91cg51OXiWAWXD2rbuGc/view?usp=sharing",
  },
  {
    title: "Programmers Point Ujjain",
    desc: "Solid foundation in C and C++ programming, OOP, and data structures.",
    badge: "C / C++",
    category: "Software & Web",
    img: "/images/Programmer.jpg",
    link: "https://drive.google.com/file/d/15JEl24wPIXKRYrziA7nnb-nTPet1Ow6W/view?usp=sharing",
  },
  {
    title: "Allsoft Infotech Pvt Ltd",
    desc: "Advanced web layout implementation and front-end interface engineering.",
    badge: "Web Dev",
    category: "Software & Web",
    img: "/images/all.jpg",
    link: "https://drive.google.com/file/d/1cEu65xtP2JRD9CA3xdmw1kwh-J0NvUjr/view?usp=drive_link",
  },
  {
    title: "UNXT by Unnati Foundation",
    desc: "Soft Skill Development Program and professional workplace communication.",
    badge: "Leadership",
    category: "Software & Web",
    img: "/images/unati.jpg",
    link: "https://drive.google.com/file/d/1bzrFaiXsjOe9S1SOKKDdB6sRqTflEOiu/view?usp=sharing",
  },
];

const categoryTabs = [
  { id: "All", label: "All", badge: certificates.length },
  {
    id: "Cloud & DevOps",
    label: "Cloud & DevOps",
    badge: certificates.filter((c) => c.category === "Cloud & DevOps").length,
  },
  {
    id: "AI & Data",
    label: "AI & Data",
    badge: certificates.filter((c) => c.category === "AI & Data").length,
  },
  {
    id: "Software & Web",
    label: "Software & Web",
    badge: certificates.filter((c) => c.category === "Software & Web").length,
  },
];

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
  const [selectedCategory, setSelectedCategory] = useState("All");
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
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Credentials &amp; Capabilities</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Certifications &amp; Tech Matrix
            </h2>
          </div>

          <div className="overflow-x-auto max-w-full">
            <AnimatedTabs
              tabs={categoryTabs}
              activeTab={selectedCategory}
              onChange={handleCategoryChange}
            />
          </div>
        </div>

        {/* Paginated Certificates Grid with Directional Transition */}
        <div className="min-h-[420px]">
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {paginatedCerts.map((cert) => (
                <Spotlight
                  key={cert.title}
                  className="architect-card overflow-hidden flex flex-col justify-between h-full group"
                >
                  {/* Certificate Image Frame */}
                  <div className="relative h-52 w-full border-b border-[var(--border-color)] overflow-hidden bg-[var(--bg-secondary)] p-3 flex items-center justify-center">
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <Image
                        src={cert.img}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <span className="absolute top-3 right-3 bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-strong)] text-[var(--text-color)] font-mono font-semibold rounded-full text-[11px] px-2.5 py-0.5 shadow-xs">
                      {cert.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-color)] mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                        {cert.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(cert)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-color)] cursor-pointer transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>

                      <Link
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </Spotlight>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[var(--border-color)]">
          <p className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
            Showing{" "}
            <span className="font-semibold text-[var(--text-color)]">
              {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredCerts.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[var(--text-color)]">
              {filteredCerts.length}
            </span>{" "}
            verified credentials
          </p>

          <nav aria-label="Certifications pagination" className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              aria-label="Previous certification page"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--border-strong)] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[var(--text-color)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isCurrent = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-label={`Page ${page}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`min-w-8 h-8 px-2.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? "bg-blue-600 text-white border border-blue-600 shadow-xs"
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:text-[var(--text-color)]"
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--border-strong)] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[var(--text-color)] transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>

        {/* Complete Technology Matrix */}
        <div className="space-y-4 pt-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold block">
            Complete Technology &amp; Tooling Matrix
          </span>

          <div className="flex flex-wrap gap-2.5">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-blue-500/40 text-xs font-mono font-medium text-[var(--text-color)] shadow-2xs transition-colors"
              >
                <Image
                  src={tech.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="object-contain"
                />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Native Accessible Credential Preview Modal (<dialog>) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="credential-dialog m-auto w-[min(680px,calc(100vw-2rem))] rounded-2xl bg-[var(--bg-card)] text-[var(--text-color)] border border-[var(--border-strong)] p-0 shadow-2xl overflow-hidden"
      >
        {activeCert && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-cyan-400 text-[11px] font-mono font-semibold shrink-0">
                  {activeCert.badge}
                </span>
                <h1
                  id="cert-dialog-title"
                  className="text-sm sm:text-base font-bold truncate"
                >
                  {activeCert.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close credential preview"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-72 sm:h-96 w-full bg-[var(--bg-secondary)] p-4 flex items-center justify-center">
              <Image
                src={activeCert.img}
                alt={activeCert.title}
                fill
                sizes="(max-width: 768px) 95vw, 640px"
                className="object-contain p-3"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--border-color)]">
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeCert.desc}
              </p>

              <Link
                href={activeCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
              >
                <span>Open Official Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
