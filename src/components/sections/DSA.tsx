"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, TerminalSquare } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function DSA() {
  const { dsa } = portfolioData;

  return (
    <SectionWrapper
      id="dsa"
      index="07"
      label="DSA & Problem Solving"
      title="Algorithmic Practice"
      subtitle={dsa.summary}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
        >
          <SpotlightCard className="group h-full rounded-xl border border-accent/40 bg-bg-surface p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              Primary Language
            </span>
            <p className="mt-3 font-mono text-3xl font-bold text-text-primary">
              {dsa.primaryLanguage}
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Used for data structures, recursion, dynamic programming, and graph algorithms.
            </p>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.06 }}
        >
          <SpotlightCard className="group h-full rounded-xl border border-border-subtle bg-bg-surface p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
              <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Problems Solved</span>
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-accent">
              {dsa.problemsSolved}
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Consistent daily problem solving across coding platforms.
            </p>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.12 }}
        >
          <SpotlightCard className="group h-full rounded-xl border border-border-subtle bg-bg-surface p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
              <TerminalSquare className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Platforms</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {dsa.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 font-mono text-sm font-semibold text-text-primary"
                >
                  {platform}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-text-secondary">
              Practicing structured problem solving and time/space optimization.
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
