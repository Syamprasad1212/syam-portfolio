"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  GitFork,
  Star,
  AlertCircle,
  Loader2,
  FolderGit2,
  Code2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GitHubIcon } from "@/components/icons/SocialIcons";

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

type FetchState = "loading" | "success" | "error";

export function Activity() {
  const [status, setStatus] = useState<FetchState>("loading");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const { dsa } = portfolioData;

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubActivity() {
      try {
        setStatus("loading");
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/Syamprasad1212", {
            signal: controller.signal,
          }),
          fetch(
            "https://api.github.com/users/Syamprasad1212/repos?sort=updated&per_page=4",
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(
            `GitHub API returned status ${userRes.status}/${reposRes.status}`
          );
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        setUser(userData);
        setRepos(Array.isArray(reposData) ? reposData : []);
        setStatus("success");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setErrorMsg(
          "Live GitHub API data is currently unavailable (offline or rate-limited)."
        );
        setStatus("error");
      }
    }

    loadGitHubActivity();
    return () => controller.abort();
  }, []);

  return (
    <SectionWrapper
      id="activity"
      index="07"
      label="Open Source & Problem Solving"
      title="GitHub & DSA Activity"
      subtitle="Live public GitHub repositories for Syamprasad1212 alongside verified Data Structures and Algorithms practice."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: GitHub Public Activity */}
        <div className="lg:col-span-7 rounded-xl border border-border-subtle bg-bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2.5">
              <GitHubIcon className="h-5 w-5 text-accent" />
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  GitHub Public Repositories
                </h3>
                <p className="font-mono text-xs text-text-muted">
                  @Syamprasad1212
                </p>
              </div>
            </div>

            <a
              href={portfolioData.profile.links.github.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>View Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Loading State */}
          {status === "loading" && (
            <div
              role="status"
              aria-label="Loading GitHub repositories"
              className="py-10 text-center"
            >
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-accent" />
              <p className="mt-2 font-mono text-xs text-text-muted">
                Fetching public GitHub data...
              </p>
            </div>
          )}

          {/* Error / Fallback State (Never fabricates stats) */}
          {status === "error" && (
            <div className="mt-5 rounded-lg border border-border-subtle bg-bg-elevated/60 p-5">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div className="space-y-2 text-sm">
                  <p className="font-medium text-text-primary">{errorMsg}</p>
                  <p className="text-text-secondary">
                    Visit{" "}
                    <a
                      href={portfolioData.profile.links.github.url ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline"
                    >
                      github.com/Syamprasad1212
                    </a>{" "}
                    directly to inspect repositories and commit history.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {status === "success" && (
            <div className="mt-5 space-y-5">
              {user && (
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-border-subtle bg-bg-elevated/60 p-3">
                    <span className="font-mono text-[11px] text-text-muted">
                      Public Repos
                    </span>
                    <p className="mt-1 font-mono text-lg font-bold text-text-primary">
                      {user.public_repos}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border-subtle bg-bg-elevated/60 p-3">
                    <span className="font-mono text-[11px] text-text-muted">
                      Followers
                    </span>
                    <p className="mt-1 font-mono text-lg font-bold text-text-primary">
                      {user.followers}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border-subtle bg-bg-elevated/60 p-3">
                    <span className="font-mono text-[11px] text-text-muted">
                      Following
                    </span>
                    <p className="mt-1 font-mono text-lg font-bold text-text-primary">
                      {user.following}
                    </p>
                  </div>
                </div>
              )}

              {repos.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border-subtle p-6 text-center">
                  <FolderGit2 className="mx-auto h-6 w-6 text-text-muted" />
                  <p className="mt-2 font-mono text-xs text-text-muted">
                    No public repositories returned for this account yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-elevated/50 p-4 transition-colors hover:border-accent/60"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-xs font-semibold text-text-primary group-hover:text-accent">
                            {repo.name}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-text-muted group-hover:text-accent" />
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-xs text-text-secondary">
                          {repo.description || "No description provided."}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-text-muted">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Consolidated DSA & Problem Solving */}
        <div className="lg:col-span-5">
          <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-bg-surface p-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>DSA &amp; Problem Solving</span>
                </div>
                <span className="rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] font-semibold text-text-primary">
                  Primary: {dsa.primaryLanguage}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-4xl font-bold text-accent">
                  {dsa.problemsSolved}
                </span>
                <span className="text-sm font-medium text-text-primary">
                  Problems Solved
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {dsa.summary}
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-border-subtle pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Active Practice Platforms
              </p>
              <div className="flex flex-wrap gap-2">
                {dsa.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-lg border border-border-subtle bg-bg-elevated px-3.5 py-2 font-mono text-xs font-semibold text-text-primary"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
