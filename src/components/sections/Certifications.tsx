"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Certifications() {
  return (
    <SectionWrapper
      id="certifications"
      index="06"
      label="Certifications"
      title="Verified Training & Credentials"
      subtitle="Verified competition, NPTEL, AI engineering, and full-stack internship certificates."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {portfolioData.certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="h-full"
          >
            <SpotlightCard className="group h-full rounded-xl border border-border-subtle bg-bg-surface">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col justify-between p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/40">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-accent-tint px-2.5 py-0.5 font-mono text-[10px] text-accent">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Verified
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    {cert.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-text-primary transition-colors group-hover:text-accent">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3.5">
                  {cert.score ? (
                    <span className="font-mono text-xs text-text-secondary">
                      Score: <span className="font-semibold text-accent">{cert.score}</span>
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-text-muted">
                      Certificate PDF
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent transition-transform group-hover:translate-x-0.5">
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
