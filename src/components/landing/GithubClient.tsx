'use client';

import { githubConfig } from '@/config/Github';
import {
  type CompactGitHubActivityData,
  type ContributionDay,
  unpackContributionDays,
} from '@/lib/github';
import {
  ArrowUpRight,
  Code2,
  Flame,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  Lock,
  Terminal,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';

import Container from '../common/Container';
import PastelHoverSurface from '../common/PastelHoverSurface';
import GithubIcon from '../svgs/Github';

type PeriodRange = 'last12' | 'thisYear';

// Authentic GitHub contribution palette driven purely by CSS dark: classes
// so SSR, hydration, and View Transitions always match the active theme.
const HEATMAP_RECT_CLASSES = [
  'fill-[#eff2f5] stroke-black/[0.06] dark:fill-[#151b23] dark:stroke-white/[0.05]',
  'fill-[#aceebb] stroke-black/[0.06] dark:fill-[#033a16] dark:stroke-white/[0.05]',
  'fill-[#4ac26b] stroke-black/[0.06] dark:fill-[#196c2e] dark:stroke-white/[0.05]',
  'fill-[#2da44e] stroke-black/[0.06] dark:fill-[#2ea043] dark:stroke-white/[0.05]',
  'fill-[#116329] stroke-black/[0.06] dark:fill-[#56d364] dark:stroke-white/[0.05]',
] as const;

const HEATMAP_LEGEND_CLASSES = [
  'bg-[#eff2f5] ring-black/[0.06] dark:bg-[#151b23] dark:ring-white/[0.05]',
  'bg-[#aceebb] ring-black/[0.06] dark:bg-[#033a16] dark:ring-white/[0.05]',
  'bg-[#4ac26b] ring-black/[0.06] dark:bg-[#196c2e] dark:ring-white/[0.05]',
  'bg-[#2da44e] ring-black/[0.06] dark:bg-[#2ea043] dark:ring-white/[0.05]',
  'bg-[#116329] ring-black/[0.06] dark:bg-[#56d364] dark:ring-white/[0.05]',
] as const;

function formatHeatmapTooltipDate(dateStr: string): string {
  const dateObj = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(dateObj.getTime())) return dateStr;
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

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
    timeZone: 'Asia/Kolkata',
  });
}

function formatCommitTimestamp(isoDate: string, nowMs: number): string {
  const dateObj = new Date(isoDate);
  if (Number.isNaN(dateObj.getTime())) return '';
  const relative = formatRelativeDate(isoDate, nowMs);
  const exactDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
  return relative === exactDate ? exactDate : `${relative} · ${exactDate}`;
}

function formatCommitTooltip(isoDate: string): string {
  const dateObj = new Date(isoDate);
  if (Number.isNaN(dateObj.getTime())) return '';
  return dateObj.toLocaleDateString('en-US', {
    dateStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });
}

function ContributionHeatmap({
  contributions,
}: {
  contributions: ContributionDay[];
}) {
  const [hovered, setHovered] = useState<{
    item: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  const {
    weeks,
    monthLabels,
    svgWidth,
    svgHeight,
    step,
    block,
    leftPad,
    topPad,
  } = useMemo(() => {
    if (contributions.length === 0) {
      return {
        weeks: [] as Array<Array<ContributionDay | null>>,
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
    const padded: Array<ContributionDay | null> = [
      ...new Array<null>(firstDay).fill(null),
      ...contributions,
    ];

    const weekCols: Array<Array<ContributionDay | null>> = [];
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

    // Avoid overlapping first month label when the opening week is partial (just like GitHub)
    if (months.length > 1 && months[1].weekIdx - months[0].weekIdx < 2) {
      months.shift();
    }

    const blockSize = 10;
    const gap = 3;
    const cellStep = blockSize + gap;
    const padLeft = 26;
    const padTop = 18;
    return {
      weeks: weekCols,
      monthLabels: months,
      svgWidth: padLeft + weekCols.length * cellStep + 2,
      svgHeight: padTop + 7 * cellStep + 2,
      step: cellStep,
      block: blockSize,
      leftPad: padLeft,
      topPad: padTop,
    };
  }, [contributions]);

  if (contributions.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="w-full pb-1">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="block h-auto w-full min-w-0 select-none [&_rect]:cursor-pointer [&_rect]:transition-opacity [&_rect]:duration-150 [&_rect:hover]:opacity-80"
          role="img"
          aria-label="GitHub contribution heatmap"
        >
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
                  strokeWidth={0.75}
                  className={HEATMAP_RECT_CLASSES[item.level]}
                  onMouseEnter={(e) =>
                    setHovered({ item, x: e.clientX, y: e.clientY })
                  }
                  onMouseMove={(e) =>
                    setHovered({ item, x: e.clientX, y: e.clientY })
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
          style={{ left: hovered.x + 12, top: hovered.y - 36 }}
          className="pointer-events-none fixed z-50 rounded-md border border-white/10 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-zinc-100 shadow-lg dark:bg-zinc-800"
        >
          <span className="font-semibold">
            {hovered.item.contributionCount === 0
              ? 'No'
              : hovered.item.contributionCount}
          </span>{' '}
          {hovered.item.contributionCount === 1
            ? 'contribution'
            : 'contributions'}{' '}
          on {formatHeatmapTooltipDate(hovered.item.date)}
        </div>
      )}
    </div>
  );
}

export default function GithubClient({
  data,
}: {
  data: CompactGitHubActivityData;
}) {
  const [activity, setActivity] = useState<CompactGitHubActivityData>(data);
  const [period, setPeriod] = useState<PeriodRange>('last12');
  const [nowMs, setNowMs] = useState<number>(data.fetchedAt);

  useEffect(() => {
    setActivity(data);
  }, [data]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch('/api/github-activity', {
      signal: controller.signal,
      cache: 'no-store',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: CompactGitHubActivityData | null) => {
        if (!active || !fresh || !Array.isArray(fresh.recentCommits)) return;
        setActivity((prev) => ({
          ...fresh,
          pullRequests: fresh.pullRequests ?? prev.pullRequests,
          topLanguage:
            fresh.source === 'graphql'
              ? (fresh.topLanguage ?? prev.topLanguage)
              : (prev.topLanguage ?? fresh.topLanguage),
          lastYearPacked: fresh.lastYearPacked || prev.lastYearPacked,
          thisYearPacked: fresh.thisYearPacked || prev.thisYearPacked,
          totalContributions:
            fresh.totalContributions > 0
              ? fresh.totalContributions
              : prev.totalContributions,
          thisYearTotalContributions:
            fresh.thisYearTotalContributions > 0
              ? fresh.thisYearTotalContributions
              : prev.thisYearTotalContributions,
          recentCommits:
            fresh.recentCommits.length > 0
              ? fresh.recentCommits
              : prev.recentCommits,
        }));
      })
      .catch(() => {
        // Keep SSR snapshot if background refresh fails
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const lastYearDays = useMemo(
    () => unpackContributionDays(activity.lastYearPacked),
    [activity.lastYearPacked],
  );
  const thisYearDays = useMemo(
    () => unpackContributionDays(activity.thisYearPacked),
    [activity.thisYearPacked],
  );

  useEffect(() => {
    setNowMs(Date.now());
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 30_000);
    return () => clearInterval(timer);
  }, []);

  const activeContributions = useMemo(() => {
    if (period === 'thisYear' && thisYearDays.length > 0) {
      return thisYearDays;
    }
    return lastYearDays;
  }, [lastYearDays, thisYearDays, period]);

  const totalContributions = useMemo(() => {
    if (period === 'thisYear' && activity.thisYearTotalContributions > 0) {
      return activity.thisYearTotalContributions;
    }
    if (period === 'last12' && activity.totalContributions > 0) {
      return activity.totalContributions;
    }
    return activeContributions.reduce((sum, c) => sum + c.contributionCount, 0);
  }, [activeContributions, activity, period]);

  const { currentStreak, maxStreak } = useMemo(() => {
    if (activeContributions.length === 0) {
      return { currentStreak: 0, maxStreak: 0 };
    }
    let maxRun = 0;
    let run = 0;
    for (const day of activeContributions) {
      if (day.contributionCount > 0) {
        run += 1;
        if (run > maxRun) maxRun = run;
      } else {
        run = 0;
      }
    }

    let cur = 0;
    let i = activeContributions.length - 1;
    if (i >= 0 && activeContributions[i].contributionCount === 0) {
      i -= 1;
    }
    while (i >= 0 && activeContributions[i].contributionCount > 0) {
      cur += 1;
      i -= 1;
    }

    return { currentStreak: cur, maxStreak: maxRun };
  }, [activeContributions]);

  const weekCount = useMemo(() => {
    if (activeContributions.length === 0) return 0;
    return Math.ceil(activeContributions.length / 7);
  }, [activeContributions.length]);

  const recentCommits = activity.recentCommits.slice(0, 3);

  return (
    <Container id="github" className="mt-20">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-muted-foreground font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
              Open Source / Development
            </p>
            <h2 className="text-foreground mt-1 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
              GitHub Activity
              <span className="text-[#e8a86b] dark:text-[#fed7aa]">.</span>
            </h2>
          </div>

          <a
            href={`https://github.com/${activity.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border bg-card text-foreground hover:bg-accent inline-flex w-fit items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          >
            <span className="size-3.5 shrink-0">
              <GithubIcon />
            </span>
            <span>@{activity.username}</span>
            <ArrowUpRight className="text-muted-foreground size-3.5" />
          </a>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <PastelHoverSurface
            as="div"
            className="border-border rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]"
          >
            <div className="relative z-10 flex items-center gap-3">
              <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded-lg border text-zinc-900 transition-colors duration-300 group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-zinc-950/10 group-hover/pastel:text-zinc-950 dark:border-white/12 dark:bg-[#0b0b0d] dark:text-zinc-100">
                <Terminal className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground text-base leading-tight font-bold tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-950">
                  {totalContributions > 0
                    ? totalContributions.toLocaleString()
                    : '—'}
                </p>
                <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-900">
                  Contributions
                </p>
                <p className="text-muted-foreground/70 text-[10px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-800">
                  {period === 'last12' ? '(12 mo)' : `(${activity.year})`}
                </p>
              </div>
            </div>
          </PastelHoverSurface>

          <PastelHoverSurface
            as="div"
            className="border-border rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]"
          >
            <div className="relative z-10 flex items-center gap-3">
              <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded-lg border text-zinc-900 transition-colors duration-300 group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-zinc-950/10 group-hover/pastel:text-zinc-950 dark:border-white/12 dark:bg-[#0b0b0d] dark:text-zinc-100">
                <Flame className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground text-base leading-tight font-bold tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-950">
                  {currentStreak} days
                </p>
                <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-900">
                  Current streak
                </p>
                <p className="text-muted-foreground/70 text-[10px] leading-tight tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-800">
                  Best: {maxStreak}d
                </p>
              </div>
            </div>
          </PastelHoverSurface>

          <PastelHoverSurface
            as="div"
            className="border-border rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]"
          >
            <div className="relative z-10 flex items-center gap-3">
              <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded-lg border text-zinc-900 transition-colors duration-300 group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-zinc-950/10 group-hover/pastel:text-zinc-950 dark:border-white/12 dark:bg-[#0b0b0d] dark:text-zinc-100">
                <GitPullRequest className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground text-base leading-tight font-bold tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-950">
                  {activity.pullRequests !== null
                    ? activity.pullRequests.toLocaleString()
                    : '—'}
                </p>
                <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-900">
                  Pull requests
                </p>
                <p className="text-muted-foreground/70 text-[10px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-800">
                  All-time PRs
                </p>
              </div>
            </div>
          </PastelHoverSurface>

          <PastelHoverSurface
            as="div"
            className="border-border rounded-xl border bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#111113]"
          >
            <div className="relative z-10 flex items-center gap-3">
              <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded-lg border text-zinc-900 transition-colors duration-300 group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-zinc-950/10 group-hover/pastel:text-zinc-950 dark:border-white/12 dark:bg-[#0b0b0d] dark:text-zinc-100">
                <Code2 className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground truncate text-base leading-tight font-bold transition-colors duration-300 group-hover/pastel:text-zinc-950">
                  {activity.topLanguage?.name ?? 'TypeScript'}
                </p>
                <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-900">
                  Top language
                </p>
                <p className="text-muted-foreground/70 text-[10px] leading-tight tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-800">
                  {activity.topLanguage
                    ? `${activity.topLanguage.percentage}%`
                    : 'Primary stack'}
                </p>
              </div>
            </div>
          </PastelHoverSurface>
        </div>

        {/* Contribution Heatmap */}
        {activeContributions.length > 0 && (
          <div className="border-border rounded-xl border bg-zinc-50 px-3 py-4 sm:px-4 sm:py-5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-foreground text-sm font-semibold">
                Contribution activity
              </h3>

              {thisYearDays.length > 0 && (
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
              )}
            </div>

            <ContributionHeatmap contributions={activeContributions} />

            <div className="text-muted-foreground mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {HEATMAP_LEGEND_CLASSES.map((cls, idx) => (
                  <span
                    key={idx}
                    className={`inline-block size-2.5 rounded-[2px] ring-1 ring-inset ${cls}`}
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
        )}

        {/* Recent Commits (Top 3 Latest Across Public & Redacted Private Repos) */}
        {recentCommits.length > 0 && (
          <div className="border-border flex flex-col rounded-xl border bg-zinc-50 p-4 sm:p-5 dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-foreground text-sm font-semibold">
                  Recent Commits
                </h3>
                <p className="text-muted-foreground text-xs">
                  Latest activity across public &amp; private repositories
                </p>
              </div>
              <a
                href={`https://github.com/${activity.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
              >
                <span>View all commits</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="divide-border/70 divide-y dark:divide-white/[0.06]">
              {recentCommits.map((commit) => {
                const rowContent = (
                  <div className="relative z-10 flex w-full min-w-0 items-center gap-3">
                    <span
                      className={`border-border bg-background flex size-6 shrink-0 items-center justify-center rounded border transition-colors duration-300 group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-zinc-950/10 group-hover/pastel:text-zinc-950 dark:border-white/12 dark:bg-[#0b0b0d] ${
                        commit.isPrivate
                          ? 'text-muted-foreground dark:text-zinc-400'
                          : 'text-zinc-900 dark:text-zinc-100'
                      }`}
                    >
                      {commit.isPrivate ? (
                        <Lock className="size-3.5" />
                      ) : (
                        <GitCommitHorizontal className="size-3.5" />
                      )}
                    </span>

                    <span
                      className={`hidden w-36 shrink-0 truncate font-mono text-xs font-medium transition-colors duration-300 group-hover/pastel:text-zinc-950 sm:inline-block ${
                        commit.isPrivate
                          ? 'text-muted-foreground italic'
                          : 'text-foreground/90'
                      }`}
                    >
                      {commit.repo}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-xs font-medium transition-colors duration-300 group-hover/pastel:text-zinc-950 ${
                          commit.isPrivate
                            ? 'text-muted-foreground'
                            : 'text-foreground'
                        }`}
                      >
                        {commit.message}
                      </p>
                      <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px] transition-colors duration-300 group-hover/pastel:text-zinc-800">
                        <span className="max-w-[115px] truncate sm:hidden">
                          {commit.repo}
                        </span>
                        <span aria-hidden="true" className="sm:hidden">
                          &middot;
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 transition-colors duration-300 group-hover/pastel:text-zinc-900 ${
                            commit.isPrivate
                              ? 'text-muted-foreground/80'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {commit.isPrivate ? (
                            <Lock className="size-3" />
                          ) : (
                            <GitBranch className="size-3" />
                          )}
                          {commit.branch}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="shrink-0">{commit.shortSha}</span>
                      </div>
                    </div>

                    <span
                      title={formatCommitTooltip(commit.date)}
                      className="text-muted-foreground shrink-0 text-[11px] tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-800"
                    >
                      {formatCommitTimestamp(commit.date, nowMs)}
                    </span>
                  </div>
                );

                if (commit.isPrivate || !commit.url) {
                  return (
                    <PastelHoverSurface
                      key={commit.sha}
                      as="div"
                      className="rounded-lg px-2.5 py-2.5"
                    >
                      {rowContent}
                    </PastelHoverSurface>
                  );
                }

                return (
                  <PastelHoverSurface
                    key={commit.sha}
                    as="a"
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg px-2.5 py-2.5"
                  >
                    {rowContent}
                  </PastelHoverSurface>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
