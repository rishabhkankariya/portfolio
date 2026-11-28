"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Globe, Server, Database, Layers, Activity } from "lucide-react";
import { SiAmazonroute53, SiAmazons3, SiRedis } from "react-icons/si";

export default function CloudArchitectureDiagram() {
  return (
    <div className="relative w-full h-full py-2 px-1 flex flex-col items-center justify-between text-[var(--text-color)] select-none gap-2">
      {/* 1. Top Tier: Global Users */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-mono font-semibold shadow-sm"
      >
        <Users className="w-3.5 h-3.5" />
        <span>Users</span>
      </motion.div>

      <div className="h-3 w-px border-l border-dashed border-blue-500/50" />

      {/* 2. Route 53 DNS */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-2.5 px-4 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xs"
      >
        <div className="w-5 h-5 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <SiAmazonroute53 size={11} />
        </div>
        <span className="text-xs font-mono font-semibold">Route 53</span>
      </motion.div>

      <div className="h-3 w-px border-l border-dashed border-blue-500/50" />

      {/* 3. CloudFront CDN */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-2.5 px-4 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xs"
      >
        <div className="w-5 h-5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
          <Globe className="w-3.5 h-3.5" />
        </div>
        <span className="text-xs font-mono font-semibold">CloudFront (CDN)</span>
      </motion.div>

      <div className="h-3 w-px border-l border-dashed border-blue-500/50" />

      {/* 4. Application Load Balancer */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-2.5 px-4 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xs"
      >
        <div className="w-5 h-5 rounded-md bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
          <Layers className="w-3.5 h-3.5" />
        </div>
        <span className="text-xs font-mono font-semibold">Application Load Balancer</span>
      </motion.div>

      {/* Forking connector */}
      <div className="w-3/4 h-2.5 border-t border-l border-r border-dashed border-blue-500/45 rounded-t-md" />

      {/* 5. Compute Tier: ECS Backend & Frontend */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        <motion.div
          whileHover={{ y: -1 }}
          className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-blue-500/35 shadow-2xs flex flex-col gap-2"
        >
          <div className="text-[11px] font-mono font-semibold flex items-center justify-between">
            <span>ECS (Backend)</span>
            <Server className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <div className="flex gap-1 justify-center">
            {["api-1", "api-2", "api-3"].map((pod) => (
              <span
                key={pod}
                className="px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-[9px] font-mono font-semibold text-blue-700 dark:text-blue-300"
              >
                {pod}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -1 }}
          className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-cyan-500/35 shadow-2xs flex flex-col gap-2"
        >
          <div className="text-[11px] font-mono font-semibold flex items-center justify-between">
            <span>ECS (Frontend)</span>
            <Globe className="w-3.5 h-3.5 text-cyan-500" />
          </div>
          <div className="flex gap-1 justify-center">
            {["web-1", "web-2", "web-3"].map((pod) => (
              <span
                key={pod}
                className="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-[9px] font-mono font-semibold text-cyan-700 dark:text-cyan-300"
              >
                {pod}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="h-2.5 w-px border-l border-dashed border-blue-500/45" />

      {/* 6. Managed Data Tier */}
      <div className="w-full max-w-sm px-3.5 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xs flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
          <Database className="w-3.5 h-3.5 text-blue-500" />
          <span>RDS</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
          <SiRedis className="text-amber-500" size={12} />
          <span>ElastiCache</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
          <SiAmazons3 className="text-emerald-500" size={12} />
          <span>S3 Bucket</span>
        </div>
      </div>

      <div className="h-2.5 w-px border-l border-dashed border-blue-500/45" />

      {/* 7. Bottom Monitoring Tier */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-700 dark:text-emerald-400"
      >
        <Activity className="w-3.5 h-3.5" />
        <span className="text-xs font-mono font-semibold">
          CloudWatch (Monitoring &amp; Logs)
        </span>
      </motion.div>
    </div>
  );
}
