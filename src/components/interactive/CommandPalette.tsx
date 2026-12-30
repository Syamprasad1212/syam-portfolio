"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  Compass,
  FolderGit2,
  Sun,
  Moon,
  ExternalLink,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface PaletteAction {
  id: string;
  label: string;
  group: "Sections" | "Case Studies" | "Profiles" | "Preferences";
  keywords: string;
  icon: "section" | "project" | "external" | "theme";
  perform: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { scrollToSection } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: PaletteAction[] = useMemo(() => {
    const sectionActions: PaletteAction[] = [
      { id: "nav-home", sectionId: "home", label: "Home" },
      { id: "nav-about", sectionId: "about", label: "About" },
      { id: "nav-skills", sectionId: "skills", label: "Skills & Engineering Stack" },
      { id: "nav-projects", sectionId: "projects", label: "Project Laboratory" },
      { id: "nav-experience", sectionId: "experience", label: "Experience" },
      { id: "nav-achievements", sectionId: "achievements", label: "Achievements" },
      { id: "nav-certifications", sectionId: "certifications", label: "Certifications" },
      { id: "nav-dsa", sectionId: "dsa", label: "DSA & Problem Solving" },
      { id: "nav-activity", sectionId: "activity", label: "Developer Activity" },
      { id: "nav-contact", sectionId: "contact", label: "Contact" },
    ].map((sec) => ({
      id: sec.id,
      label: `Go to ${sec.label}`,
      group: "Sections",
      keywords: `navigate section ${sec.label.toLowerCase()}`,
      icon: "section",
      perform: () => {
        scrollToSection(sec.sectionId);
        setOpen(false);
      },
    }));

    const projectActions: PaletteAction[] = portfolioData.projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: `Case Study: ${p.title}`,
      group: "Case Studies",
      keywords: `project ${p.title.toLowerCase()} ${p.stack.join(" ").toLowerCase()}`,
      icon: "project",
      perform: () => {
        router.push(`/projects/${p.slug}`);
        setOpen(false);
      },
    }));

    const profileActions: PaletteAction[] = [
      {
        id: "ext-github",
        label: "Open GitHub Profile (Syamprasad1212)",
        group: "Profiles",
        keywords: "github repositories code profile",
        icon: "external",
        perform: () => {
          window.open(portfolioData.profile.links.github.url ?? "#", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn Profile",
        group: "Profiles",
        keywords: "linkedin social profile resume",
        icon: "external",
        perform: () => {
          window.open(portfolioData.profile.links.linkedin.url ?? "#", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "ext-resume",
        label: "View Resume (Google Drive)",
        group: "Profiles",
        keywords: "resume cv pdf google drive",
        icon: "external",
        perform: () => {
          window.open(portfolioData.profile.links.resume.url ?? "#", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "ext-email",
        label: `Email ${portfolioData.profile.links.email.label}`,
        group: "Profiles",
        keywords: "email mailto contact syam",
        icon: "external",
        perform: () => {
          window.location.href = portfolioData.profile.links.email.url ?? "#";
          setOpen(false);
        },
      },
    ];

    const prefActions: PaletteAction[] = [
      {
        id: "pref-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        group: "Preferences",
        keywords: "theme dark light mode appearance",
        icon: "theme",
        perform: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];

    return [...sectionActions, ...projectActions, ...profileActions, ...prefActions];
  }, [router, scrollToSection, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handlePaletteKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.perform();
    }
  };

  const renderIcon = (type: PaletteAction["icon"]) => {
    switch (type) {
      case "section":
        return <Compass className="h-4 w-4 text-accent" aria-hidden="true" />;
      case "project":
        return <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />;
      case "external":
        return <ExternalLink className="h-4 w-4 text-text-secondary" aria-hidden="true" />;
      case "theme":
        return theme === "dark" ? (
          <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
        );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Palette Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-bg-surface shadow-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handlePaletteKeyDown}
                placeholder="Search sections, projects, or actions..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded p-1 text-text-muted hover:bg-bg-elevated hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-text-muted">
                  No matching commands found.
                </p>
              ) : (
                <ul role="listbox" aria-label="Command results" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.perform}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                            isSelected
                              ? "bg-accent-tint text-text-primary"
                              : "text-text-secondary hover:bg-bg-elevated"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {renderIcon(item.icon)}
                            <span className="truncate font-medium">{item.label}</span>
                          </div>
                          <span className="ml-3 shrink-0 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                            {item.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-border-subtle bg-bg-elevated/60 px-4 py-2 font-mono text-[11px] text-text-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" aria-hidden="true" /> select
                </span>
              </div>
              <span>esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
