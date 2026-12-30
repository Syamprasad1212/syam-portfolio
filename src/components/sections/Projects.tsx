"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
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
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const SHORT_PROJECT_LABELS: Record<string, string> = {
  cinepredict: "01 · CinePredict",
  "movie-ratings-analyzer": "02 · Ratings Analyzer",
  wastewise: "03 · WasteWise",
  "connect-mesh": "04 · Connect-Mesh",
  "fraud-detection-ml": "05 · Fraud Detection (ML)",
};

export function Projects() {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pillsContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);

  const { scrollToY } = useSmoothScroll();
  const projects = portfolioData.projects;

  const setProgress = (p: number) => {
    if (progressBarRef.current) {
      const clamped = Math.max(0, Math.min(1, p));
      progressBarRef.current.style.transform = `scaleX(${clamped})`;
    }
  };

  // Keep active pill scrolled into view on mobile pill strip
  useEffect(() => {
    const container = pillsContainerRef.current;
    if (!container) return;
    const activeBtn = container.children[activeIndex] as HTMLElement | undefined;
    if (activeBtn) {
      activeBtn.scrollIntoView({
        inline: "nearest",
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    const wrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isDesktop = window.innerWidth >= 768;

    if (reducedMotion.matches || !isDesktop) {
      queueMicrotask(() => setIsPinnedMode(false));

      // Mobile / reduced-motion vertical IntersectionObserver sync
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            const idx = cards.indexOf(visible[0].target as HTMLElement);
            if (idx !== -1 && idx !== activeIndexRef.current) {
              activeIndexRef.current = idx;
              setActiveIndex(idx);
              setProgress(idx / Math.max(1, projects.length - 1));
            }
          }
        },
        { rootMargin: "-25% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] }
      );

      cards.forEach((c) => observer.observe(c));
      return () => observer.disconnect();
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
          start: "top 144px",
          end: () => `+=${Math.max(400, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              projects.length - 1,
              Math.round(self.progress * (projects.length - 1))
            );
            if (idx !== activeIndexRef.current) {
              activeIndexRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [projects.length]);

  const jumpToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    setProgress(clamped / Math.max(1, projects.length - 1));

    const wrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const trigger = ScrollTrigger.getAll().find((st) => st.trigger === wrapper);
    if (trigger) {
      const progress = clamped / Math.max(1, projects.length - 1);
      const targetY = trigger.start + (trigger.end - trigger.start) * progress;
      scrollToY(targetY);
      return;
    }

    const card = track.children[clamped] as HTMLElement | undefined;
    if (!card) return;

    if (window.innerWidth < 768) {
      const top = card.getBoundingClientRect().top + window.scrollY - 144;
      scrollToY(top);
    } else {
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
      subtitle="Scroll smoothly through the pinned horizontal showcase on desktop, or use the sticky project tabs to jump directly to any case study."
    >
      {/* Sticky Project Navigation Bar (stays visible below main 68px Navbar) */}
      <div className="sticky top-[68px] z-30 -mx-4 mb-6 border-y border-border-subtle bg-bg-primary/90 px-4 pt-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div
          ref={pillsContainerRef}
          role="tablist"
          aria-label="Project showcase navigation"
          className="flex items-center gap-2 overflow-x-auto pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, idx) => {
            const isActive = activeIndex === idx;
            const label = SHORT_PROJECT_LABELS[p.slug] ?? `0${idx + 1} · ${p.title}`;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => jumpToProject(idx)}
                className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "border-accent bg-accent-tint text-accent font-semibold"
                    : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Thin 2px Project Showcase Progress Indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full overflow-hidden rounded-full bg-border-subtle/60"
        >
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-accent transition-transform duration-150 ease-out"
          />
        </div>
      </div>

      {/* Horizontal Pinned Track on Desktop, Vertical Stack on Mobile */}
      <div
        ref={pinWrapperRef}
        className={
          isPinnedMode
            ? "md:overflow-hidden"
            : "md:overflow-x-auto md:snap-x md:snap-mandatory"
        }
      >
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
