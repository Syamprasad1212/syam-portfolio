"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({
  id,
  index,
  label,
  title,
  subtitle,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`border-b border-border-subtle py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-10 sm:mb-12"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <span>{index}</span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span>{label}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {subtitle}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}
