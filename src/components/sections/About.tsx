"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Cpu, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const pointIcons = [GraduationCap, Code2, Cpu, Layers];

export function About() {
  const { profile, about } = portfolioData;

  const specRows = [
    { label: "Role", value: "Software & Full Stack Developer" },
    { label: "Education", value: profile.education.degree },
    { label: "Institution", value: profile.education.college },
    { label: "Graduation", value: profile.education.graduationYear },
    { label: "Primary Language", value: "Java & Python" },
    { label: "Primary Focus", value: "Backend, Full Stack & Applied AI" },
  ];

  return (
    <SectionWrapper
      id="about"
      index="01"
      label="About"
      title={about.heading}
      subtitle="Combining computer science fundamentals with practical product engineering."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Engineering Spec Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5"
        >
          <div className="rounded-xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Developer Profile
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Verified
              </span>
            </div>

            <dl className="divide-y divide-border-subtle text-sm">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs text-text-muted shrink-0">{row.label}</dt>
                  <dd className="font-medium text-text-primary sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <blockquote className="mt-4 rounded-xl border border-border-subtle bg-bg-surface/60 px-5 py-4 text-xs leading-relaxed text-text-muted">
            <p className="italic text-text-secondary">
              &ldquo;{profile.quote.text}&rdquo;
            </p>
            <footer className="mt-1.5 font-mono text-[11px] text-text-muted">
              — {profile.quote.attribution}
            </footer>
          </blockquote>
        </motion.div>

        {/* Right: 2x2 Focus Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {about.points.map((point, idx) => {
            const Icon = pointIcons[idx % pointIcons.length];
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="h-full"
              >
                <SpotlightCard className="group h-full rounded-xl border border-border-subtle bg-bg-surface p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/40">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-text-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {point.detail}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
