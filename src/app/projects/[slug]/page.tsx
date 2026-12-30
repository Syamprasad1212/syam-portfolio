import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ImageIcon,
  Layers,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { PageTransition } from "@/components/ui/PageTransition";
import { GitHubIcon } from "@/components/icons/SocialIcons";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found | Syam Prasad" };
  }
  return {
    title: `${project.title} — Case Study | Syam Prasad`,
    description: project.shortDescription,
  };
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-4 py-16 font-mono text-xs text-text-muted">
              Loading case study...
            </div>
          }
        >
          <ProjectCaseStudyContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = portfolioData.projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = portfolioData.projects[projectIndex];
  const nextProject =
    portfolioData.projects[(projectIndex + 1) % portfolioData.projects.length];
  const isInProgress = project.status === "In Progress";

  return (
        <PageTransition>
          {/* Top Case Study Hero */}
        <section className="border-b border-border-subtle lab-grid-bg py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Project Laboratory</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                Case Study · {project.category}
              </span>
              {isInProgress ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-500">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  In Progress
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Completed
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.shortDescription}
            </p>

            {/* Tech Stack & Action Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.github.url ? (
                  <a
                    href={project.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-[#06120c] transition-colors hover:bg-accent-muted"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border-strong bg-bg-surface px-3.5 py-2 font-mono text-xs text-text-muted">
                    <GitHubIcon className="h-4 w-4" />
                    <span>{project.github.label}</span>
                  </span>
                )}

                {project.liveDemo.url ? (
                  <a
                    href={project.liveDemo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-border-strong"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border-strong bg-bg-surface px-3.5 py-2 font-mono text-xs text-text-muted">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{project.liveDemo.label}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Body */}
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
          {/* 1 & 2. Problem Statement & Objective */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                01 / Problem Statement
              </span>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.caseStudy.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                02 / Project Objective
              </span>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.caseStudy.objective}
              </p>
            </div>
          </div>

          {/* 3. Architecture Diagram */}
          <div className="space-y-4">
            <ArchitectureDiagram nodes={project.caseStudy.architecture} />

            {/* Workflow Steps */}
            <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>03 / Execution Workflow</span>
              </div>
              <ol className="mt-4 space-y-2.5">
                {project.caseStudy.workflow.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-text-secondary">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border-subtle bg-bg-elevated font-mono text-[11px] text-accent">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* 4 & 5. Technical Decisions & Challenges */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>04 / Implementation Decisions</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-secondary">
                {project.caseStudy.technicalDecisions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>05 / Engineering Challenges</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-secondary">
                {project.caseStudy.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6. Results & Implementation Status */}
          <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                06 / Results &amp; Verified Outcomes
              </span>
              {isInProgress && (
                <span className="font-mono text-xs text-amber-500">
                  Status: Modeling &amp; Benchmarking In Progress
                </span>
              )}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-text-primary">
              {project.caseStudy.results.map((res) => (
                <li key={res} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7. Screenshots / Visual Preview Placeholder */}
          <div className="rounded-xl border border-dashed border-border-strong bg-bg-surface/60 p-8 text-center">
            <ImageIcon className="mx-auto h-8 w-8 text-text-muted" aria-hidden="true" />
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-text-primary">
              07 / Project Screenshots
            </p>
            <p className="mt-1.5 text-sm text-text-secondary">
              {project.caseStudy.screenshotStatus}
            </p>
          </div>

          {/* Next Project Navigation */}
          <div className="flex items-center justify-between border-t border-border-subtle pt-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-4 py-2 font-mono text-xs text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        </PageTransition>
  );
}
