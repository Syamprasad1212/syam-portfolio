"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, FileText, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Terminal } from "@/components/interactive/Terminal";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { Magnetic } from "@/components/ui/Magnetic";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Hero() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle lab-grid-bg"
    >
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Identity & CTA Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status / Education Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3 py-1 font-mono text-xs text-text-secondary shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{portfolioData.profile.statusIndicator.label}</span>
            </div>

            {/* Name, Headline & Concise Intro */}
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                {portfolioData.profile.name}
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                {portfolioData.profile.headline}
              </h1>

              <p className="font-mono text-xs font-medium text-text-muted sm:text-sm">
                Computer Science Student | Developer | AI Enthusiast
              </p>

              <p className="max-w-xl pt-1 text-base leading-relaxed text-text-secondary sm:text-lg">
                {portfolioData.profile.supportingDescription}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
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
                  <span>Explore Projects</span>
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
                  <span>View Resume</span>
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
          </motion.div>

          {/* Original Interactive Developer Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
