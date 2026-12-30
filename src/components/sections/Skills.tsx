"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, FolderGit2, Compass, Keyboard } from "lucide-react";
import { portfolioData, SkillItem } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const KEYCAP_LEGENDS: Record<string, string> = {
  python: "PY",
  java: "JV",
  cpp: "C++",
  javascript: "JS",
  "html-css-js": "WEB",
  "sql-postgres": "SQL",
  supabase: "SB",
  "fullstack-backend": "BE",
  "numpy-pandas": "NP",
  "scikit-learn": "SK",
  "rag-mcp": "RAG",
  "git-github": "GIT",
  streamlit: "ST",
};

const KEYCAP_SUBLABELS: Record<string, string> = {
  python: "Python",
  java: "Java",
  cpp: "C++",
  javascript: "JavaScript",
  "html-css-js": "HTML/CSS",
  "sql-postgres": "SQL/PG",
  supabase: "Supabase",
  "fullstack-backend": "Backend",
  "numpy-pandas": "NumPy",
  "scikit-learn": "Sklearn",
  "rag-mcp": "RAG/MCP",
  "git-github": "Git",
  streamlit: "Streamlit",
};

export function Skills() {
  const categories = portfolioData.skillCategories;
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    categories[0].skills[0]
  );

  const activeCategory =
    activeCategoryId === "all"
      ? categories.find((c) => c.skills.some((s) => s.id === selectedSkill.id)) ??
        categories[0]
      : categories.find((c) => c.id === activeCategoryId) ?? categories[0];

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    if (categoryId !== "all") {
      const nextCat = categories.find((c) => c.id === categoryId);
      if (nextCat && nextCat.skills.length > 0) {
        setSelectedSkill(nextCat.skills[0]);
      }
    }
  };

  const handleKeycapSelect = (skill: SkillItem) => {
    setSelectedSkill(skill);
  };

  return (
    <SectionWrapper
      id="skills"
      index="02"
      label="Engineering Stack"
      title="Interactive Skills & Keycap Lab"
      subtitle="Scan the core stack at a glance, or use the category filters and 3D keycaps below to inspect practical project usage."
    >
      {/* Recruiter Quick-Scan Summary */}
      <div className="mb-8 rounded-2xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
        <p className="mb-4 font-mono text-xs uppercase tracking-wider text-text-muted">
          Core Stack Summary
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Programming", items: "Java, Python, C++, JavaScript" },
            { label: "Web Development", items: "HTML, CSS, JavaScript" },
            { label: "Data & ML", items: "NumPy, Pandas, Scikit-learn" },
            { label: "Database & Tools", items: "SQL, PostgreSQL, Supabase, Git, GitHub" },
            { label: "AI Systems", items: "RAG systems & MCP fundamentals" },
          ].map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-border-subtle bg-bg-elevated/60 p-3.5"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                {group.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-text-primary">
                {group.items}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Category Selector Tabs (Highlights matching keycaps without hiding others) */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-5 flex flex-wrap gap-2"
      >
        <button
          role="tab"
          aria-selected={activeCategoryId === "all"}
          type="button"
          onClick={() => handleCategoryChange("all")}
          className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            activeCategoryId === "all"
              ? "border-accent bg-accent-tint text-accent font-semibold"
              : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
          }`}
        >
          All Skills
        </button>

        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? "border-accent bg-accent-tint text-accent font-semibold"
                  : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
              }`}
            >
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* 3D Tactile Keycap Keyboard — Always Displays All 13 Keycaps */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="mb-8 rounded-2xl border border-border-subtle bg-bg-surface/90 p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
            <Keyboard className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>INTERACTIVE KEYBOARD // CLICK OR HOVER A KEYCAP</span>
          </div>
          <span className="font-mono text-[11px] text-accent">
            Selected: {selectedSkill.name}
          </span>
        </div>

        <div
          className="rounded-xl border border-border-subtle bg-bg-elevated/70 p-3.5 sm:p-5"
          style={{
            perspective: "950px",
          }}
        >
          <div
            className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-7"
            style={{
              transform: "rotateX(7deg)",
              transformStyle: "preserve-3d",
            }}
          >
            {categories.flatMap((cat) =>
              cat.skills.map((skill) => {
                const isIndividuallySelected = selectedSkill.id === skill.id;
                const isCategoryHighlighted =
                  activeCategoryId === "all" || cat.id === activeCategoryId;
                const legend =
                  KEYCAP_LEGENDS[skill.id] ?? skill.name.slice(0, 3).toUpperCase();
                const sublabel =
                  KEYCAP_SUBLABELS[skill.id] ?? skill.name.split(" ")[0];

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => handleKeycapSelect(skill)}
                    onMouseEnter={() => handleKeycapSelect(skill)}
                    aria-pressed={isIndividuallySelected}
                    data-highlighted={isCategoryHighlighted ? "true" : "false"}
                    className={`group relative flex flex-col items-start justify-between rounded-lg border px-3 py-2.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isIndividuallySelected
                        ? "translate-y-[2px] border-accent bg-accent-tint border-b-2 ring-1 ring-accent/50 shadow-sm"
                        : isCategoryHighlighted
                        ? "border-accent/55 border-b-4 bg-bg-surface shadow-xs hover:-translate-y-0.5 hover:border-accent active:translate-y-[2px] active:border-b-2"
                        : "border-border-subtle border-b-4 bg-bg-surface/60 opacity-45 hover:opacity-90 hover:-translate-y-0.5 hover:border-border-strong active:translate-y-[2px] active:border-b-2"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold tracking-tight ${
                        isIndividuallySelected || isCategoryHighlighted
                          ? "text-accent"
                          : "text-text-secondary group-hover:text-accent"
                      }`}
                    >
                      {legend}
                    </span>
                    <span className="mt-1.5 line-clamp-1 font-mono text-[10px] text-text-muted">
                      {sublabel}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </motion.div>

      {/* Interactive Split: Technology Selector + Detail Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Skills in Active Category */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-sm text-text-secondary mb-3">
            {activeCategory.description}
          </p>

          <div className="space-y-2.5">
            {activeCategory.skills.map((skill) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? "border-accent bg-bg-surface shadow-sm"
                      : "border-border-subtle bg-bg-surface/60 hover:border-border-strong hover:bg-bg-surface"
                  }`}
                >
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        isSelected ? "text-accent" : "text-text-primary"
                      }`}
                    >
                      {skill.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                      {skill.engineeringArea}
                    </p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isSelected ? "bg-accent" : "bg-border-strong"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detail Inspector Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="h-full rounded-xl border border-border-subtle bg-bg-surface p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Inspector // {activeCategory.title}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-text-primary">
                      {selectedSkill.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-elevated px-3 py-1 font-mono text-xs text-accent">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Skill
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {selectedSkill.explanation}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 sm:grid-cols-2">
                <div className="rounded-lg border border-border-subtle bg-bg-elevated/60 p-3.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    <FolderGit2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Project &amp; Practical Usage</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-text-primary">
                    {selectedSkill.projectOrUsage}
                  </p>
                </div>

                <div className="rounded-lg border border-border-subtle bg-bg-elevated/60 p-3.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Engineering Area</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-text-primary">
                    {selectedSkill.engineeringArea}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
