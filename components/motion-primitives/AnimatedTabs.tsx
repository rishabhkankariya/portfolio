"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  badge?: string | number;
}

interface AnimatedTabsProps {
  tabs: Tab[];
  activeTab?: string;
  onChange?: (id: string) => void;
  className?: string;
  tabClassName?: string;
  activePillClassName?: string;
}

export function AnimatedTabs({
  tabs,
  activeTab: controlledActiveTab,
  onChange,
  className = "",
  tabClassName = "",
  activePillClassName = "bg-blue-600 text-white",
}: AnimatedTabsProps) {
  const [internalActive, setInternalActive] = useState(tabs[0]?.id || "");
  const currentActive = controlledActiveTab !== undefined ? controlledActiveTab : internalActive;

  const handleSelect = (id: string) => {
    if (controlledActiveTab === undefined) {
      setInternalActive(id);
    }
    onChange?.(id);
  };

  return (
    <div
      role="tablist"
      className={`inline-flex items-center p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = currentActive === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(tab.id)}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors z-10 cursor-pointer ${
              isActive
                ? "text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-color)]"
            } ${tabClassName}`}
          >
            {isActive && (
              <motion.div
                layoutId="animatedTabPill"
                className={`absolute inset-0 rounded-lg -z-10 shadow-xs ${activePillClassName}`}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/15 dark:bg-white/15 font-mono">
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
