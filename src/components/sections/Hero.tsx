"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Trophy,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { Magnetic } from "@/components/ui/Magnetic";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Hero() {
  const [focusIndex, setFocusIndex] = useState(0);
  const { scrollToSection } = useSmoothScroll();

  const focuses = portfolioData.profile.rotatingFocus;

  useEffect(() => {
    const interval = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % focuses.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [focuses.length]);

  const highlights = [
    {
      icon: Code2,
      label: "Primary DSA",
      value: "300+ Problems",
      detail: "Java · LeetCode & GeeksforGeeks",
      target: "dsa",
    },
    {
      icon: Trophy,
      label: "National Finalist",
      value: "Flipkart GRID 7.0",
      detail: "National Semi-Finalist",
      target: "achievements",
    },
    {
      icon: Award,
      label: "Hackathon",
      value: "Spark Tank 4.0",
      detail: "1st Place Winner · VITB",
      target: "achievements",
    },
    {
      icon: Layers,
      label: "Experience",
      value: "Manogya Software",
      detail: "Python Full Stack Intern",
      target: "experience",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle lab-grid-bg"
    >
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Identity, Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-5"
          >
            {/* Status / Education Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3 py-1 font-mono text-xs text-text-secondary shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{portfolioData.profile.statusIndicator.label}</span>
            </div>

            {/* Name & Subtitle */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-accent">
                <span>{portfolioData.profile.name}</span>
                <span className="text-border-strong" aria-hidden="true">
                  /
                </span>
                <span className="relative inline-flex h-5 items-center overflow-hidden text-text-secondary normal-case tracking-normal">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={focuses[focusIndex]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      {focuses[focusIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]">
                {portfolioData.profile.name.toUpperCase()}
              </h1>

              <p className="font-mono text-xs font-medium text-accent sm:text-sm">
                Computer Science Student | Developer | AI Enthusiast
              </p>
            </div>

            {/* Short Introduction */}
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {portfolioData.profile.supportingDescription}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <Link
                  href="/#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("projects");
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-all hover:bg-accent-muted hover:shadow-md hover:shadow-accent/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Magnetic>

              <Magnetic>
                <a
                  href={portfolioData.profile.links.resume.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>

            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Magnetic strength={0.28}>
                <a
                  href={portfolioData.profile.links.github.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </Magnetic>

              <span className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />

              <Magnetic strength={0.28}>
                <a
                  href={portfolioData.profile.links.linkedin.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </Magnetic>

              <span className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />

              <Magnetic strength={0.28}>
                <a
                  href={portfolioData.profile.links.email.url ?? "#"}
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </Magnetic>
            </div>

            {/* Subtle Quote */}
            <blockquote className="max-w-lg border-l-2 border-border-strong pl-3.5 pt-0.5 text-xs leading-relaxed text-text-muted">
              <p className="italic text-text-secondary">
                &ldquo;{portfolioData.profile.quote.text}&rdquo;
              </p>
              <footer className="mt-1 font-mono text-[11px] text-text-muted">
                — {portfolioData.profile.quote.attribution}
              </footer>
            </blockquote>
          </motion.div>

          {/* Right: Clean Engineering Snapshot & Featured Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="rounded-2xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  Engineering Snapshot
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  {portfolioData.projects.length} Featured Projects
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => scrollToSection(item.target)}
                      className="group rounded-xl border border-border-subtle bg-bg-elevated/60 p-3.5 text-left transition-colors hover:border-accent/50 hover:bg-bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-text-primary group-hover:text-accent">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        {item.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-border-subtle bg-bg-elevated/50 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Latest Added
                  </p>
                  <p className="truncate text-xs font-semibold text-text-primary">
                    Connect-Mesh · Offline BLE Mesh App
                  </p>
                </div>
                <Link
                  href="/projects/connect-mesh"
                  className="ml-3 shrink-0 rounded-md border border-border-strong bg-bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-accent transition-colors hover:border-accent"
                >
                  Case Study
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
