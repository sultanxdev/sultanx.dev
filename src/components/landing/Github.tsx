'use client';

import type {
  GitHubCommitSummary,
  GitHubContributionItem,
  GitHubTopLanguage,
} from '@/app/api/github-activity/route';
import { githubConfig } from '@/config/Github';
import {
  ArrowUpRight,
  Code2,
  Flame,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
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
  pullRequests: number | null;
  topLanguage: GitHubTopLanguage | null;
  lastYearContributions: GitHubContributionItem[];
  thisYearContributions: GitHubContributionItem[];
  recentCommits: GitHubCommitSummary[];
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

function formatRelativeDate(isoDate: string, nowMs: number): string {
  const ts = new Date(isoDate).getTime();
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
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

function formatCommitTimestamp(isoDate: string, nowMs: number): string {
  const dateObj = new Date(isoDate);
  if (Number.isNaN(dateObj.getTime())) return '';
  const relative = formatRelativeDate(isoDate, nowMs);
  const exactTime = dateObj.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${relative} · ${exactTime}`;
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
      const gap = 2.5;
      const cellStep = blockSize + gap;
      const padLeft = 22;
      const padTop = 18;
      return {
        weeks: weekCols,
        monthLabels: months,
        svgWidth: padLeft + weekCols.length * cellStep + 12,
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
      <div className="w-full pb-1">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="block h-auto w-full min-w-0 select-none"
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
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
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
        if (active) {
          setActivity(data);
          setNowMs(Date.now());
        }
      } catch (err) {
        console.error('Failed to fetch GitHub activity:', err);
        if (active) setHasError(true);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    load();
    const clockTimer = setInterval(() => {
      setNowMs(Date.now());
    }, 30_000);
    return () => {
      active = false;
      clearInterval(clockTimer);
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

  const { currentStreak, maxStreak } = useMemo(() => {
    if (activeContributions.length === 0) {
      return { currentStreak: 0, maxStreak: 0 };
    }
    let maxRun = 0;
    let run = 0;
    for (const day of activeContributions) {
      if (day.count > 0) {
        run += 1;
        if (run > maxRun) maxRun = run;
      } else {
        run = 0;
      }
    }

    // Current streak: consecutive active days up to today (allow today=0 if yesterday was active)
    let cur = 0;
    let i = activeContributions.length - 1;
    if (i >= 0 && activeContributions[i].count === 0) {
      i -= 1;
    }
    while (i >= 0 && activeContributions[i].count > 0) {
      cur += 1;
      i -= 1;
    }

    return { currentStreak: cur, maxStreak: maxRun };
  }, [activeContributions]);

  const weekCount = useMemo(() => {
    if (activeContributions.length === 0) return 0;
    return Math.ceil(activeContributions.length / 7);
  }, [activeContributions.length]);

  const recentCommits = (activity?.recentCommits ?? []).slice(0, 3);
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

        {/* 2. Four Compact Summary Cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="border-border flex items-center gap-3 rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <Terminal className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-base leading-tight font-bold tabular-nums">
                {isLoading
                  ? '—'
                  : totalContributions > 0
                    ? totalContributions.toLocaleString()
                    : '—'}
              </p>
              <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight">
                Contributions
              </p>
              <p className="text-muted-foreground/70 text-[10px] leading-tight">
                {period === 'last12'
                  ? '(12 mo)'
                  : `(${activity?.year ?? new Date().getFullYear()})`}
              </p>
            </div>
          </div>

          <div className="border-border flex items-center gap-3 rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <Flame className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-base leading-tight font-bold tabular-nums">
                {isLoading ? '—' : `${currentStreak} days`}
              </p>
              <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight">
                Current streak
              </p>
              <p className="text-muted-foreground/70 text-[10px] leading-tight tabular-nums">
                {isLoading ? '—' : `Best: ${maxStreak}d`}
              </p>
            </div>
          </div>

          <div className="border-border flex items-center gap-3 rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <GitPullRequest className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground text-base leading-tight font-bold tabular-nums">
                {isLoading
                  ? '—'
                  : activity?.pullRequests !== null &&
                      activity?.pullRequests !== undefined
                    ? activity.pullRequests.toLocaleString()
                    : '—'}
              </p>
              <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight">
                Pull requests
              </p>
              <p className="text-muted-foreground/70 text-[10px] leading-tight">
                Public PRs
              </p>
            </div>
          </div>

          <div className="border-border flex items-center gap-3 rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
              <Code2 className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-foreground truncate text-base leading-tight font-bold">
                {isLoading ? '—' : (activity?.topLanguage?.name ?? '—')}
              </p>
              <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight">
                Top language
              </p>
              <p className="text-muted-foreground/70 text-[10px] leading-tight tabular-nums">
                {isLoading || !activity?.topLanguage
                  ? '—'
                  : `${activity.topLanguage.percentage}%`}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Large Contribution Heatmap Card */}
        <div className="border-border rounded-xl border bg-zinc-50 px-3 py-4 sm:px-4 sm:py-5 dark:border-white/[0.08] dark:bg-[#111113]">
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

        {/* 4. Recent Public Commits (Full Width) */}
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

                  <span className="text-foreground/90 hidden w-36 shrink-0 truncate font-mono text-xs font-medium sm:inline-block">
                    {commit.repo}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-foreground group-hover:text-emerald-400 truncate text-xs font-medium transition-colors">
                      {commit.message}
                    </p>
                    <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px]">
                      <span className="max-w-[115px] truncate sm:hidden">
                        {commit.repo}
                      </span>
                      <span
                        aria-hidden="true"
                        className="sm:hidden"
                      >
                        &middot;
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-emerald-500">
                        <GitBranch className="size-3" />
                        {commit.branch}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="shrink-0">{commit.shortSha}</span>
                    </div>
                  </div>

                  <span
                    title={new Date(commit.date).toLocaleString()}
                    className="text-muted-foreground shrink-0 text-[11px] tabular-nums"
                  >
                    {formatCommitTimestamp(commit.date, nowMs)}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
