"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const categoryIconMap = {
  Competition: Trophy,
  Hackathon: Award,
  "Problem Solving": Trophy,
  Experience: Award,
};

export function Achievements() {
  return (
    <SectionWrapper
      id="achievements"
      index="05"
      label="Achievements"
      title="Milestones & Recognition"
      subtitle="Verified national competition results and hackathon wins."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {portfolioData.achievements.map((item, idx) => {
          const Icon = categoryIconMap[item.category];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="h-full"
            >
              <SpotlightCard className="group h-full rounded-xl border border-accent/40 bg-bg-surface p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-accent/50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        {item.category}
                      </span>
                      <p className="font-mono text-xs text-text-muted">
                        {item.context}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-text-muted">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-text-primary transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
