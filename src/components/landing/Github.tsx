'use client';

import type {
  GitHubCommitSummary,
  GitHubContributionItem,
  GitHubRepoSummary,
} from '@/app/api/github-activity/route';
import { githubConfig } from '@/config/Github';
import {
  ArrowUpRight,
  Box,
  GitBranch,
  GitCommitHorizontal,
  Star,
  Terminal,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import React, { useEffect, useMemo, useState } from 'react';

import Container from '../common/Container';
import GithubIcon from '../svgs/Github';

type PeriodRange = 'last12' | 'thisYear';

interface GitHubActivityPayload {
  username: string;
  year: number;
  publicRepos: number | null;
  lastYearContributions: GitHubContributionItem[];
  thisYearContributions: GitHubContributionItem[];
  recentCommits: GitHubCommitSummary[];
  topRepositories: GitHubRepoSummary[];
}

const HEATMAP_DARK = [
  '#18181b',
  '#0e4429',
  '#006d32',
  '#26a641',
  '#39d353',
];

const HEATMAP_LIGHT = [
  '#ebedf0',
  '#9be9a8',
  '#40c463',
  '#30a14e',
  '#216e39',
];

function formatRelativeDate(isoDate: string): string {
  const ts = new Date(isoDate).getTime();
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function ContributionHeatmap({
  contributions,
  isDark,
}: {
  contributions: GitHubContributionItem[];
  isDark: boolean;
}) {
  const [hovered, setHovered] = useState<{
    item: GitHubContributionItem;
    x: number;
    y: number;
  } | null>(null);

  const { weeks, monthLabels, svgWidth, svgHeight, step, block, leftPad, topPad } =
    useMemo(() => {
      if (contributions.length === 0) {
        return {
          weeks: [] as Array<Array<GitHubContributionItem | null>>,
          monthLabels: [] as Array<{ label: string; weekIdx: number }>,
          svgWidth: 720,
          svgHeight: 112,
          step: 13,
          block: 10,
          leftPad: 28,
          topPad: 18,
        };
      }

      const firstDay = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay();
      const padded: Array<GitHubContributionItem | null> = [
        ...new Array<null>(firstDay).fill(null),
        ...contributions,
      ];

      const weekCols: Array<Array<GitHubContributionItem | null>> = [];
      for (let i = 0; i < padded.length; i += 7) {
        weekCols.push(padded.slice(i, i + 7));
      }

      const months: Array<{ label: string; weekIdx: number }> = [];
      let lastMonth = -1;
      weekCols.forEach((col, weekIdx) => {
        const firstReal = col.find((c) => c !== null);
        if (!firstReal) return;
        const m = new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth();
        if (m !== lastMonth) {
          lastMonth = m;
          months.push({ label: githubConfig.months[m], weekIdx });
        }
      });

      const blockSize = 10;
      const gap = 3;
      const cellStep = blockSize + gap;
      const padLeft = 28;
      const padTop = 18;
      return {
        weeks: weekCols,
        monthLabels: months,
        svgWidth: padLeft + weekCols.length * cellStep,
        svgHeight: padTop + 7 * cellStep + 2,
        step: cellStep,
        block: blockSize,
        leftPad: padLeft,
        topPad: padTop,
      };
    }, [contributions]);

  const palette = isDark ? HEATMAP_DARK : HEATMAP_LIGHT;

  if (contributions.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center text-xs">
        Contribution graph unavailable right now.
      </p>
    );
  }

  return (
    <div className="relative">
      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="block h-auto min-w-[640px] w-full select-none"
          role="img"
          aria-label="GitHub contribution heatmap"
        >
          {/* Month labels */}
          {monthLabels.map((m) => (
            <text
              key={`${m.label}-${m.weekIdx}`}
              x={leftPad + m.weekIdx * step}
              y={10}
              fontSize={9}
              className="fill-muted-foreground"
            >
              {m.label}
            </text>
          ))}

          {/* Weekday labels */}
          {[
            { label: 'Mon', row: 1 },
            { label: 'Wed', row: 3 },
            { label: 'Fri', row: 5 },
          ].map(({ label, row }) => (
            <text
              key={label}
              x={0}
              y={topPad + row * step + 8}
              fontSize={9}
              className="fill-muted-foreground"
            >
              {label}
            </text>
          ))}

          {/* Intensity cells */}
          {weeks.map((week, wIdx) =>
            week.map((item, dIdx) => {
              if (!item) return null;
              return (
                <rect
                  key={item.date}
                  x={leftPad + wIdx * step}
                  y={topPad + dIdx * step}
                  width={block}
                  height={block}
                  rx={2}
                  ry={2}
                  fill={palette[item.level]}
                  className="cursor-pointer transition-opacity duration-150 hover:opacity-80"
                  onMouseEnter={(e) =>
                    setHovered({
                      item,
                      x: e.clientX,
                      y: e.clientY,
                    })
                  }
                  onMouseMove={(e) =>
                    setHovered({
                      item,
                      x: e.clientX,
                      y: e.clientY,
                    })
                  }
                  onMouseLeave={() => setHovered(null)}
                />
              );
            }),
          )}
        </svg>
      </div>

      {hovered && (
        <div
          role="tooltip"
          style={{ left: hovered.x + 12, top: hovered.y - 34 }}
          className="pointer-events-none fixed z-50 rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-zinc-100 shadow-lg"
        >
          <span className="font-semibold">{hovered.item.count}</span>{' '}
          {hovered.item.count === 1 ? 'contribution' : 'contributions'} on{' '}
          {hovered.item.date}
        </div>
      )}
    </div>
  );
}

export default function Github() {
  const [activity, setActivity] = useState<GitHubActivityPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [period, setPeriod] = useState<PeriodRange>('last12');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== 'light';

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setIsLoading(true);
        setHasError(false);
        const res = await fetch(
          `/api/github-activity?username=${githubConfig.username}`,
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as GitHubActivityPayload;
        if (active) setActivity(data);
      } catch (err) {
        console.error('Failed to fetch GitHub activity:', err);
        if (active) setHasError(true);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const activeContributions = useMemo(() => {
    if (!activity) return [];
    return period === 'last12'
      ? activity.lastYearContributions
      : activity.thisYearContributions;
  }, [activity, period]);

  const totalContributions = useMemo(
    () => activeContributions.reduce((sum, c) => sum + c.count, 0),
    [activeContributions],
  );

  const weekCount = useMemo(() => {
    if (activeContributions.length === 0) return 0;
    return Math.ceil(activeContributions.length / 7);
  }, [activeContributions.length]);

  const recentCommits = activity?.recentCommits ?? [];
  const topRepos = activity?.topRepositories ?? [];
  const palette = isDark ? HEATMAP_DARK : HEATMAP_LIGHT;

  return (
    <Container id="github" className="mt-20">
      <div className="space-y-4">
        {/* 1. Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-muted-foreground font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
              Open Source / Development
            </p>
            <h2 className="text-foreground mt-1 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
              GitHub Activity
              <span className="text-emerald-500">.</span>
            </h2>
            <p className="text-muted-foreground mt-0.5 text-xs sm:text-sm">
              @{githubConfig.username} &middot; Building consistently, in public.
            </p>
          </div>

          <a
            href={`https://github.com/${githubConfig.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border bg-card text-foreground hover:bg-accent inline-flex w-fit items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          >
            <span className="size-3.5 shrink-0">
              <GithubIcon />
            </span>
            <span>View on GitHub</span>
            <ArrowUpRight className="text-muted-foreground size-3.5" />
          </a>
        </div>

        {/* 2. Three Compact Summary Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="border-border flex items-center gap-3.5 rounded-xl border bg-zinc-50 px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <Terminal className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-lg leading-tight font-bold tabular-nums">
                {isLoading
                  ? '—'
                  : totalContributions > 0
                    ? totalContributions.toLocaleString()
                    : '—'}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                {period === 'last12'
                  ? 'Contributions (last 12 months)'
                  : `Contributions (${activity?.year ?? new Date().getFullYear()})`}
              </p>
            </div>
          </div>

          <div className="border-border flex items-center gap-3.5 rounded-xl border bg-zinc-50 px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <Box className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-lg leading-tight font-bold tabular-nums">
                {isLoading
                  ? '—'
                  : activity?.publicRepos !== null &&
                      activity?.publicRepos !== undefined
                    ? activity.publicRepos
                    : '—'}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                Public repositories
              </p>
            </div>
          </div>

          <div className="border-border flex items-center gap-3.5 rounded-xl border bg-zinc-50 px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <GitCommitHorizontal className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-lg leading-tight font-bold tabular-nums">
                {isLoading ? '—' : recentCommits.length}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                Recent commits
              </p>
            </div>
          </div>
        </div>

        {/* 3. Large Contribution Heatmap Card */}
        <div className="border-border rounded-xl border bg-zinc-50 p-4 sm:p-5 dark:border-white/[0.08] dark:bg-[#111113]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-foreground text-sm font-semibold">
              Contribution activity
            </h3>

            <div
              role="group"
              aria-label="Contribution range"
              className="border-border bg-background/70 inline-flex items-center rounded-lg border p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]"
            >
              <button
                type="button"
                onClick={() => setPeriod('last12')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  period === 'last12'
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Last 12 months
              </button>
              <button
                type="button"
                onClick={() => setPeriod('thisYear')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  period === 'thisYear'
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                This year
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <div className="border-primary size-6 animate-spin rounded-full border-2 border-t-transparent" />
            </div>
          ) : hasError && activeContributions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground text-xs">
                {githubConfig.errorState.title}.{' '}
                <a
                  href={`https://github.com/${githubConfig.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline"
                >
                  View profile
                </a>
              </p>
            </div>
          ) : (
            <ContributionHeatmap
              contributions={activeContributions}
              isDark={isDark}
            />
          )}

          <div className="text-muted-foreground mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {palette.map((color, idx) => (
                <span
                  key={idx}
                  className="inline-block size-2.5 rounded-[2px]"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span>More</span>
            </div>
            <span className="tabular-nums">
              {weekCount > 0 ? `${weekCount} weeks · ` : ''}
              {totalContributions.toLocaleString()} contributions
            </span>
          </div>
        </div>

        {/* 4. Bottom 65% / 35% Layout: Recent Public Commits + Top Repositories */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
          {/* Left 65%: Recent Public Commits */}
          <div className="border-border flex flex-col rounded-xl border bg-zinc-50 p-4 sm:p-5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-foreground text-sm font-semibold">
                  Recent Public Commits
                </h3>
                <p className="text-muted-foreground text-xs">
                  Latest public development activity
                </p>
              </div>
              <a
                href={`https://github.com/${githubConfig.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-emerald-400 inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
              >
                <span>View all commits</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            {isLoading ? (
              <div className="flex flex-1 items-center justify-center py-8">
                <div className="border-primary size-5 animate-spin rounded-full border-2 border-t-transparent" />
              </div>
            ) : recentCommits.length === 0 ? (
              <p className="text-muted-foreground py-6 text-xs">
                No recent public commits returned by GitHub API right now.
              </p>
            ) : (
              <div className="divide-border/70 divide-y dark:divide-white/[0.06]">
                {recentCommits.map((commit) => (
                  <a
                    key={commit.sha}
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 py-2.5 first:pt-1 last:pb-0"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                      <GitCommitHorizontal className="size-3.5" />
                    </span>

                    <span className="text-foreground/90 hidden w-24 shrink-0 truncate font-mono text-xs font-medium sm:inline-block">
                      {commit.repo}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-foreground group-hover:text-emerald-400 truncate text-xs font-medium transition-colors">
                        {commit.message}
                      </p>
                      <div className="text-muted-foreground mt-0.5 flex items-center gap-1.5 font-mono text-[11px]">
                        <span className="sm:hidden">{commit.repo} &middot;</span>
                        <span className="inline-flex items-center gap-1 text-emerald-500">
                          <GitBranch className="size-3" />
                          {commit.branch}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{commit.shortSha}</span>
                      </div>
                    </div>

                    <span className="text-muted-foreground shrink-0 text-[11px] tabular-nums">
                      {formatRelativeDate(commit.date)}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right 35%: Top Repositories */}
          <div className="border-border flex flex-col rounded-xl border bg-zinc-50 p-4 sm:p-5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="mb-3">
              <h3 className="text-foreground text-sm font-semibold">
                Top Repositories
              </h3>
              <p className="text-muted-foreground text-xs">
                Most active public repositories
              </p>
            </div>

            {isLoading ? (
              <div className="flex flex-1 items-center justify-center py-8">
                <div className="border-primary size-5 animate-spin rounded-full border-2 border-t-transparent" />
              </div>
            ) : topRepos.length === 0 ? (
              <p className="text-muted-foreground py-6 text-xs">
                Public repositories unavailable right now.
              </p>
            ) : (
              <div className="divide-border/70 divide-y dark:divide-white/[0.06]">
                {topRepos.map((repo) => (
                  <a
                    key={repo.fullName}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2.5 py-2.5 first:pt-1 last:pb-0"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className="text-muted-foreground mt-0.5 size-4 shrink-0">
                        <GithubIcon />
                      </span>
                      <div className="min-w-0">
                        <p className="text-foreground group-hover:text-emerald-400 truncate text-xs font-semibold transition-colors">
                          {repo.name}
                        </p>
                        <p className="text-muted-foreground mt-0.5 line-clamp-1 text-[11px]">
                          {repo.description || 'Public repository'}
                        </p>
                      </div>
                    </div>

                    <span className="text-muted-foreground inline-flex shrink-0 items-center gap-1 pt-0.5 text-[11px] font-medium tabular-nums">
                      <Star className="size-3 fill-current" />
                      {repo.stars}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
