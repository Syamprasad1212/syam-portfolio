"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Experience() {
  return (
    <SectionWrapper
      id="experience"
      index="04"
      label="Experience"
      title="Industry Internship"
      subtitle="Applying Python development, full-stack fundamentals, and machine learning in a production engineering setting."
    >
      <div className="relative pl-6 sm:pl-8">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-2 top-2 w-px bg-border-subtle sm:left-3"
        />

        <div className="space-y-8">
          {portfolioData.experience.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-7 z-20 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg-primary sm:-left-[26px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <SpotlightCard className="group rounded-xl border border-border-subtle bg-bg-surface p-6 sm:p-7">

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-accent">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-text-primary">
                    {exp.role}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-elevated px-3 py-1 font-mono text-xs text-text-secondary">
                  <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {exp.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                {exp.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-text-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
