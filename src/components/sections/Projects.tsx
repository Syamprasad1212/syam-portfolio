"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { GitHubIcon } from "@/components/icons/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);
  const projects = portfolioData.projects;

  useEffect(() => {
    const wrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || window.innerWidth < 768) {
      queueMicrotask(() => setIsPinnedMode(false));
      return;
    }

    queueMicrotask(() => setIsPinnedMode(true));

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.75,
          start: "top 88px",
          end: () => `+=${Math.max(400, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              projects.length - 1,
              Math.round(self.progress * (projects.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [projects.length]);

  const jumpToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    setActiveIndex(clamped);

    const wrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const trigger = ScrollTrigger.getAll().find((st) => st.trigger === wrapper);
    if (trigger) {
      const progress = clamped / Math.max(1, projects.length - 1);
      const targetY = trigger.start + (trigger.end - trigger.start) * progress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    // Fallback horizontal scroll when ScrollTrigger pinning is disabled (e.g. reduced-motion)
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      wrapper.scrollTo({
        left: card.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  };

  return (
    <SectionWrapper
      id="projects"
      index="03"
      label="Project Laboratory"
      title="Selected Engineering & ML Projects"
      subtitle="Scroll smoothly through the pinned horizontal showcase on desktop, or open any project's case study for architecture and verified metrics."
    >
      <div
        ref={pinWrapperRef}
        className={isPinnedMode ? "md:overflow-hidden" : "md:overflow-x-auto md:snap-x md:snap-mandatory"}
      >
        {/* Desktop Pinned Showcase Controls */}
        <div className="mb-6 hidden items-center justify-between gap-4 md:flex">
          <div className="flex flex-wrap items-center gap-2">
            {projects.map((p, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "border-accent bg-accent-tint text-accent font-semibold"
                      : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
                  }`}
                >
                  0{idx + 1} · {p.title}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => jumpToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => jumpToProject(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Track on Desktop, Vertical Stack on Mobile */}
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-6 md:flex md:w-max md:gap-6 md:will-change-transform"
        >
          {projects.map((project, idx) => {
            const isInProgress = project.status === "In Progress";

            return (
              <article
                key={project.slug}
                className="md:w-[74vw] md:max-w-[760px] md:shrink-0"
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-text-muted">
                        0{idx + 1} · {project.category}
                      </span>

                      {isInProgress ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-500">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          IN PROGRESS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Completed
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 text-2xl font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="focus:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-primary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5">
                      <ArchitectureDiagram nodes={project.caseStudy.architecture} />
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs text-text-muted"
                        >
                          #{tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] transition-colors hover:bg-accent-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {project.github.url && (
                          <a
                            href={project.github.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveDemo.url && (
                          <a
                            href={project.liveDemo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
