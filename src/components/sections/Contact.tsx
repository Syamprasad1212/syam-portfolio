"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export function Contact() {
  const { links } = portfolioData.profile;

  return (
    <SectionWrapper
      id="contact"
      index="08"
      label="Contact"
      title="Have an interesting idea? Let's build something."
      subtitle="Open to software engineering internships, backend/AI collaborations, and building practical products."
      className="border-b-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {/* LinkedIn */}
        <SpotlightCard className="group rounded-xl border border-border-subtle bg-bg-surface">
          <a
            href={links.linkedin.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col justify-between p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110">
                <LinkedInIcon className="h-5 w-5" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <div className="mt-5">
              <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                LinkedIn
              </h3>
              <p className="mt-1 font-mono text-xs text-text-secondary">
                Connect for opportunities &amp; updates
              </p>
            </div>
          </a>
        </SpotlightCard>

        {/* GitHub */}
        <SpotlightCard className="group rounded-xl border border-border-subtle bg-bg-surface">
          <a
            href={links.github.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col justify-between p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110">
                <GitHubIcon className="h-5 w-5" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <div className="mt-5">
              <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                GitHub
              </h3>
              <p className="mt-1 font-mono text-xs text-text-secondary">
                {links.github.label}
              </p>
            </div>
          </a>
        </SpotlightCard>

        {/* Email */}
        <SpotlightCard className="group rounded-xl border border-border-subtle bg-bg-surface">
          <a
            href={links.email.url ?? "#"}
            className="flex h-full flex-col justify-between p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent transition-transform duration-300 group-hover:scale-110">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <div className="mt-5">
              <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                Email
              </h3>
              <p className="mt-1 font-mono text-xs text-text-secondary break-all">
                {links.email.label}
              </p>
            </div>
          </a>
        </SpotlightCard>
      </motion.div>
    </SectionWrapper>
  );
}
