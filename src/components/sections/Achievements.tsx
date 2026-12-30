"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Award, Code, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

function AnimatedCounter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      if (current !== start) {
        start = current;
        setCount(current);
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono text-3xl font-bold text-accent sm:text-4xl">
      {count}
      {suffix}
    </span>
  );
}

const categoryIconMap = {
  Competition: Trophy,
  Hackathon: Award,
  "Problem Solving": Code,
  Experience: Briefcase,
};

export function Achievements() {
  return (
    <SectionWrapper
      id="achievements"
      index="05"
      label="Achievements"
      title="Milestones & Recognition"
      subtitle="Verified national competition results, hackathon wins, and consistent algorithmic problem solving."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {portfolioData.achievements.map((item, idx) => {
          const Icon = categoryIconMap[item.category];
          const isDSA = item.id === "dsa-300";
          const isFeatured =
            item.id === "flipkart-grid" || item.id === "spark-tank";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="h-full"
            >
              <SpotlightCard
                className={`group h-full rounded-xl border bg-bg-surface p-6 ${
                  isFeatured ? "border-accent/40" : "border-border-subtle"
                }`}
              >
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

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-bold text-text-primary transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  {isDSA && <AnimatedCounter target={300} suffix="+" />}
                </div>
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
