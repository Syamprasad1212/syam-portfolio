"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Terminal as TerminalIcon, ArrowUpRight, RotateCcw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface TerminalLine {
  id: string;
  type: "input" | "output";
  content: React.ReactNode;
}

const AVAILABLE_COMMANDS = [
  "whoami",
  "about",
  "skills",
  "projects",
  "experience",
  "achievements",
  "contact",
  "help",
  "clear",
] as const;

const QUICK_CHIPS = ["whoami", "about", "skills", "projects", "contact", "help", "clear"];

export function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: "init-1",
      type: "output",
      content: (
        <div className="space-y-1 text-text-secondary">
          <p className="text-accent font-medium">
            Interactive Developer Lab v1.0 — Type a command or tap a chip below.
          </p>
          <p>
            Try <span className="text-text-primary">whoami</span>,{" "}
            <span className="text-text-primary">projects</span>, or{" "}
            <span className="text-text-primary">help</span>. Use{" "}
            <kbd className="rounded border border-border-strong bg-bg-elevated px-1 text-[10px]">
              Tab
            </kbd>{" "}
            to autocomplete.
          </p>
        </div>
      ),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lineIdRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const suggestion =
    input.trim().length > 0
      ? AVAILABLE_COMMANDS.find(
          (cmd) => cmd.startsWith(input.trim().toLowerCase()) && cmd !== input.trim().toLowerCase()
        )
      : undefined;

  const renderCommandOutput = (rawCmd: string): React.ReactNode => {
    const cmd = rawCmd.trim().toLowerCase();

    switch (cmd) {
      case "whoami":
        return (
          <div className="space-y-1">
            <p className="text-text-primary font-medium">{portfolioData.profile.name}</p>
            <p className="text-text-secondary">{portfolioData.profile.roleLine}</p>
            <p className="text-text-muted">
              {portfolioData.profile.education.degree} · {portfolioData.profile.education.college} (
              {portfolioData.profile.education.graduationYear})
            </p>
          </div>
        );

      case "about":
        return (
          <div className="space-y-1.5 text-text-secondary">
            <p>{portfolioData.profile.supportingDescription}</p>
            <p className="text-text-muted">
              Focus: Software Engineering, Backend Systems, 300+ DSA problems, and practical AI/ML.
            </p>
          </div>
        );

      case "skills":
        return (
          <div className="space-y-1.5">
            {portfolioData.skillCategories.map((cat) => (
              <div key={cat.id} className="flex flex-wrap gap-x-2">
                <span className="text-accent">{cat.title}:</span>
                <span className="text-text-secondary">
                  {cat.skills.map((s) => s.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        );

      case "projects":
        return (
          <div className="space-y-1.5">
            <p className="text-text-muted">Click any project to open its case study:</p>
            <ul className="space-y-1.5">
              {portfolioData.projects.map((project) => {
                const displayTitle =
                  project.slug === "fraud-detection-ml"
                    ? "Fraud Detection (ML)"
                    : project.title;
                return (
                  <li
                    key={project.slug}
                    className="flex items-center justify-between gap-3"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group inline-flex min-w-0 items-center gap-1 text-accent hover:underline"
                    >
                      <span className="truncate">{displayTitle}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <span className="shrink-0 whitespace-nowrap text-[11px] text-text-muted">
                      {project.status === "In Progress"
                        ? "[In Progress]"
                        : project.category.split("·")[0].trim()}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );

      case "experience":
        return (
          <div className="space-y-1">
            {portfolioData.experience.map((exp) => (
              <div key={exp.id} className="space-y-0.5">
                <p className="text-text-primary">
                  {exp.role} @ <span className="text-accent">{exp.company}</span>
                </p>
                <p className="text-text-muted text-[11px]">{exp.duration}</p>
                <p className="text-text-secondary">
                  Delivered a Spam Email Detection ML project alongside Python full-stack work.
                </p>
              </div>
            ))}
          </div>
        );

      case "achievements":
        return (
          <ul className="space-y-1 text-text-secondary">
            {portfolioData.achievements.map((item) => (
              <li key={item.id}>
                <span className="text-accent">•</span> {item.title}{" "}
                <span className="text-text-muted">({item.context})</span>
              </li>
            ))}
          </ul>
        );

      case "contact":
        return (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-text-muted w-16">GitHub:</span>
              <a
                href={portfolioData.profile.links.github.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline inline-flex items-center gap-1"
              >
                {portfolioData.profile.links.github.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-text-muted w-16">LinkedIn:</span>
              <a
                href={portfolioData.profile.links.linkedin.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline inline-flex items-center gap-1"
              >
                Syam Prasad
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-text-muted w-16">Email:</span>
              <a
                href={portfolioData.profile.links.email.url ?? "#"}
                className="text-accent hover:underline inline-flex items-center gap-1"
              >
                {portfolioData.profile.links.email.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        );

      case "help":
        return (
          <div className="space-y-1 text-text-secondary">
            <p className="text-text-primary">Available commands:</p>
            <p className="text-accent">{AVAILABLE_COMMANDS.join(" · ")}</p>
          </div>
        );

      default: {
        const closest = AVAILABLE_COMMANDS.find(
          (c) => c.includes(cmd) || cmd.startsWith(c.slice(0, 2))
        );
        return (
          <div className="space-y-1">
            <p className="text-red-400">
              Command not found: <span className="font-semibold">{rawCmd}</span>.
            </p>
            {closest ? (
              <p className="text-text-secondary">
                Did you mean{" "}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand(closest);
                  }}
                  className="text-accent underline hover:text-accent-muted"
                >
                  {closest}
                </button>
                ? Type <span className="text-text-primary">help</span> for all commands.
              </p>
            ) : (
              <p className="text-text-secondary">
                Type <span className="text-text-primary">help</span> for available commands.
              </p>
            )}
          </div>
        );
      }
    }
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    lineIdRef.current += 1;
    const idBase = `line-${lineIdRef.current}`;
    setLines((prev) => [
      ...prev,
      { id: `${idBase}-in`, type: "input", content: trimmed },
      { id: `${idBase}-out`, type: "output", content: renderCommandOutput(trimmed) },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === "Tab") {
      if (suggestion) {
        e.preventDefault();
        setInput(suggestion);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-bg-surface shadow-sm"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-bg-elevated px-4 py-2.5">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs text-text-secondary">
            syam@dev-lab:~
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLines([]);
            inputRef.current?.focus();
          }}
          aria-label="Clear terminal output"
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-text-muted transition-colors hover:bg-bg-surface hover:text-text-primary"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>clear</span>
        </button>
      </div>

      {/* Output Area */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Interactive developer terminal output"
        className="h-60 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed space-y-3 sm:h-64"
      >
        {lines.length === 0 ? (
          <p className="text-text-muted">Terminal cleared. Type a command or tap a chip below.</p>
        ) : (
          lines.map((line) => (
            <div key={line.id}>
              {line.type === "input" ? (
                <div className="flex items-center gap-2 text-text-primary">
                  <span className="text-accent select-none">$</span>
                  <span>{line.content}</span>
                </div>
              ) : (
                <div className="pl-4">{line.content}</div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Quick-command chips for mobile & fast exploration */}
      <div
        className="flex flex-wrap gap-1.5 border-t border-border-subtle bg-bg-elevated/50 px-3 py-2"
        onClick={(e) => e.stopPropagation()}
      >
        {QUICK_CHIPS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-text-secondary transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input Line */}
      <div className="flex items-center gap-2 border-t border-border-subtle bg-bg-surface px-4 py-2.5 font-mono text-xs">
        <span className="text-accent select-none" aria-hidden="true">
          $
        </span>
        <div className="relative flex-1">
          {suggestion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center text-text-muted/50"
            >
              {suggestion}
            </span>
          )}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. whoami)..."
            aria-label="Terminal command input"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="relative w-full bg-transparent text-text-primary placeholder:text-text-muted/60 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
