"use client";

import React from "react";
import { Users, Globe, Server, Database, Layers, Activity } from "lucide-react";
import { SiAmazonroute53, SiAmazons3, SiRedis } from "react-icons/si";

export default function CloudArchitectureDiagram() {
  return (
    <div className="relative w-full h-full py-2 px-1 flex flex-col items-center justify-between text-[var(--text-color)] select-none gap-2">
      {/* 1. Users */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-mono font-semibold shadow-xs">
        <Users className="w-3.5 h-3.5" />
        <span>Global Traffic</span>
      </div>

      <div className="h-2.5 w-px bg-[var(--border-strong)]" />

      {/* 2. Route 53 */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)]">
        <div className="w-5 h-5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <SiAmazonroute53 size={12} />
        </div>
        <span className="text-xs font-mono font-semibold">Route 53 DNS</span>
      </div>

      <div className="h-2.5 w-px bg-[var(--border-strong)]" />

      {/* 3. CloudFront CDN */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)]">
        <div className="w-5 h-5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
          <Globe className="w-3.5 h-3.5" />
        </div>
        <span className="text-xs font-mono font-semibold">CloudFront CDN · WAF</span>
      </div>

      <div className="h-2.5 w-px bg-[var(--border-strong)]" />

      {/* 4. Application Load Balancer */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)]">
        <div className="w-5 h-5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
          <Layers className="w-3.5 h-3.5" />
        </div>
        <span className="text-xs font-mono font-semibold">Application Load Balancer</span>
      </div>

      {/* Forking connector */}
      <div className="w-3/4 h-2.5 border-t border-l border-r border-[var(--border-strong)] rounded-t-md" />

      {/* 5. Compute Tier */}
      <div className="grid grid-cols-2 gap-2.5 w-full">
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)]/80 border border-blue-500/30 flex flex-col gap-2">
          <div className="text-[11px] font-mono font-semibold flex items-center justify-between">
            <span>ECS Backend</span>
            <Server className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <div className="flex gap-1 justify-center">
            {["api-1", "api-2", "api-3"].map((pod) => (
              <span
                key={pod}
                className="px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/25 text-[9px] font-mono font-medium text-blue-600 dark:text-blue-300"
              >
                {pod}
              </span>
            ))}
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)]/80 border border-cyan-500/30 flex flex-col gap-2">
          <div className="text-[11px] font-mono font-semibold flex items-center justify-between">
            <span>ECS Frontend</span>
            <Globe className="w-3.5 h-3.5 text-cyan-500" />
          </div>
          <div className="flex gap-1 justify-center">
            {["web-1", "web-2", "web-3"].map((pod) => (
              <span
                key={pod}
                className="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-[9px] font-mono font-medium text-cyan-600 dark:text-cyan-300"
              >
                {pod}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-2 w-px bg-[var(--border-strong)]" />

      {/* 6. Managed Data Tier */}
      <div className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
          <Database className="w-3.5 h-3.5 text-blue-500" />
          <span>RDS Multi-AZ</span>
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

      <div className="h-2 w-px bg-[var(--border-strong)]" />

      {/* 7. CloudWatch */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
        <Activity className="w-3.5 h-3.5" />
        <span className="text-[11px] font-mono font-semibold">
          CloudWatch &amp; Prometheus Telemetry
        </span>
      </div>
    </div>
  );
}
