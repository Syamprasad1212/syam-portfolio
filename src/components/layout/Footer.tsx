"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Footer() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <footer className="border-t border-border-subtle bg-bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-bg-surface font-mono text-xs font-semibold text-accent">
            {portfolioData.profile.monogram}
          </span>
          <div>
            <p className="text-sm font-medium text-text-primary">
              {portfolioData.profile.name}
            </p>
            <p className="font-mono text-[11px] text-text-muted">
              Interactive Developer Lab
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-text-muted">
          {[
            { id: "about", label: "About" },
            { id: "skills", label: "Skills" },
            { id: "projects", label: "Projects" },
            { id: "experience", label: "Experience" },
            { id: "contact", label: "Contact" },
          ].map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className="hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <span className="h-3 w-px bg-border-subtle hidden sm:inline-block" aria-hidden="true" />
          <a
            href={portfolioData.profile.links.email.url ?? "#"}
            className="hover:text-accent transition-colors"
          >
            {portfolioData.profile.links.email.label}
          </a>
          <a
            href={portfolioData.profile.links.resume.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
