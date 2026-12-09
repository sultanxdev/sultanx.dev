import { NextRequest, NextResponse } from 'next/server';

export interface GitHubContributionItem {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubCommitSummary {
  repo: string;
  fullName: string;
  message: string;
  branch: string;
  sha: string;
  shortSha: string;
  date: string;
  url: string;
}

export interface GitHubTopLanguage {
  name: string;
  percentage: number;
}

export interface GitHubActivityResponse {
  username: string;
  year: number;
  publicRepos: number | null;
  pullRequests: number | null;
  topLanguage: GitHubTopLanguage | null;
  lastYearContributions: GitHubContributionItem[];
  thisYearContributions: GitHubContributionItem[];
  recentCommits: GitHubCommitSummary[];
  topRepositories: GitHubRepoSummary[];
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const activityCache = new Map<
  string,
  { data: GitHubActivityResponse; expiresAt: number }
>();
export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  url: string;
}

interface UpstreamRepo {
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  html_url: string;
  fork: boolean;
  default_branch?: string;
}

interface UpstreamEvent {
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    ref?: string;
    head?: string;
    commits?: Array<{ sha: string; message: string }>;
  };
}

interface UpstreamRepoCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author?: { date?: string };
  };
}

function getGithubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'sultanx-dev-portfolio',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function normalizeContributions(
  items: unknown,
): GitHubContributionItem[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter(
      (item): item is { date: unknown; count: unknown; level: unknown } =>
        typeof item === 'object' &&
        item !== null &&
        'date' in item &&
        'count' in item &&
        'level' in item,
    )
    .map((item) => ({
      date: String(item.date),
      count: Number(item.count || 0),
      level: Math.min(4, Math.max(0, Number(item.level || 0))) as
        | 0
        | 1
        | 2
        | 3
        | 4,
    }));
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawUser = searchParams.get('username') || 'sultanxdev';
  const username = rawUser.replace(/[^a-zA-Z0-9-]/g, '') || 'sultanxdev';
  const currentYear = new Date().getUTCFullYear();
  const ghHeaders = getGithubHeaders();
  const now = Date.now();
  const cached = activityCache.get(username);

  if (cached && now < cached.expiresAt) {
    return NextResponse.json(cached.data, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  }

  try {
    const [lastYearRes, thisYearRes, userRes, reposRes, prsRes, eventsRes] =
      await Promise.allSettled([
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
          { headers: { Accept: 'application/json' }, next: { revalidate: 1800 } },
        ),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=${currentYear}`,
          { headers: { Accept: 'application/json' }, next: { revalidate: 1800 } },
        ),
        fetch(`https://api.github.com/users/${username}`, {
          headers: ghHeaders,
          next: { revalidate: 600 },
        }),
        fetch(
          `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100&type=owner`,
          { headers: ghHeaders, next: { revalidate: 600 } },
        ),
        fetch(
          `https://api.github.com/search/issues?q=author:${username}+type:pr&per_page=1`,
          { headers: ghHeaders, next: { revalidate: 600 } },
        ),
        fetch(
          `https://api.github.com/users/${username}/events/public?per_page=30`,
          { headers: ghHeaders, next: { revalidate: 300 } },
        ),
      ]);

    let lastYearContributions: GitHubContributionItem[] = [];
    if (lastYearRes.status === 'fulfilled' && lastYearRes.value.ok) {
      const data = await lastYearRes.value.json();
      lastYearContributions = normalizeContributions(data?.contributions);
    }

    let thisYearContributions: GitHubContributionItem[] = [];
    if (thisYearRes.status === 'fulfilled' && thisYearRes.value.ok) {
      const data = await thisYearRes.value.json();
      thisYearContributions = normalizeContributions(data?.contributions);
    }

    let publicRepos: number | null = null;
    if (userRes.status === 'fulfilled' && userRes.value.ok) {
      const userData = await userRes.value.json();
      if (typeof userData?.public_repos === 'number') {
        publicRepos = userData.public_repos;
      }
    }

    let ownRepos: UpstreamRepo[] = [];
    if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
      const repoData = await reposRes.value.json();
      if (Array.isArray(repoData)) {
        ownRepos = (repoData as UpstreamRepo[]).filter((r) => !r.fork);
      }
    }

    // Fallback public repo count if user endpoint failed or rate-limited
    if (publicRepos === null && ownRepos.length > 0) {
      publicRepos = ownRepos.length;
    }

    let pullRequests: number | null = null;
    if (prsRes.status === 'fulfilled' && prsRes.value.ok) {
      const prData = await prsRes.value.json();
      if (typeof prData?.total_count === 'number') {
        pullRequests = prData.total_count;
      }
    }

    let topLanguage: GitHubTopLanguage | null = null;
    if (ownRepos.length > 0) {
      const langCounts = new Map<string, number>();
      let totalWithLang = 0;
      for (const repo of ownRepos) {
        if (!repo.language) continue;
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
        totalWithLang += 1;
      }
      if (totalWithLang > 0) {
        let bestLang = '';
        let bestCount = 0;
        for (const [lang, count] of langCounts.entries()) {
          if (count > bestCount) {
            bestLang = lang;
            bestCount = count;
          }
        }
        if (bestLang) {
          topLanguage = {
            name: bestLang,
            percentage: Math.round((bestCount / totalWithLang) * 1000) / 10,
          };
        }
      }
    }

    // Zero-rate-limit fallback from public GitHub repositories page when REST repos API is rate-limited
    if (!topLanguage) {
      try {
        const reposHtmlRes = await fetch(
          `https://github.com/${username}?tab=repositories`,
          {
            headers: { 'User-Agent': 'sultanx-dev-portfolio' },
            next: { revalidate: 600 },
          },
        );
        if (reposHtmlRes.ok) {
          const html = await reposHtmlRes.text();
          const langRegex = /itemprop="programmingLanguage">([^<]+)</g;
          const langCounts = new Map<string, number>();
          let totalWithLang = 0;
          let m: RegExpExecArray | null;
          while ((m = langRegex.exec(html)) !== null) {
            const lang = m[1].trim();
            if (!lang) continue;
            langCounts.set(lang, (langCounts.get(lang) || 0) + 1);
            totalWithLang += 1;
          }
          if (totalWithLang > 0) {
            let bestLang = '';
            let bestCount = 0;
            for (const [lang, count] of langCounts.entries()) {
              if (count > bestCount) {
                bestLang = lang;
                bestCount = count;
              }
            }
            if (bestLang) {
              topLanguage = {
                name: bestLang,
                percentage: Math.round((bestCount / totalWithLang) * 1000) / 10,
              };
            }
          }
        }
      } catch {
        // Ignore HTML fallback errors
      }
    }

    // Top 4 relevant active public repositories ranked by meaningful activity & stars
    const nowMs = Date.now();
    const topRepositories: GitHubRepoSummary[] = [...ownRepos]
      .sort((a, b) => {
        const aDays = Math.max(
          1,
          (nowMs - new Date(a.pushed_at).getTime()) / 86400000,
        );
        const bDays = Math.max(
          1,
          (nowMs - new Date(b.pushed_at).getTime()) / 86400000,
        );
        const aScore = a.stargazers_count * 10 + 180 / aDays;
        const bScore = b.stargazers_count * 10 + 180 / bDays;
        return bScore - aScore;
      })
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        fullName: r.full_name,
        description: r.description,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        pushedAt: r.pushed_at,
        url: r.html_url,
      }));

    // Extract latest real public commits from PushEvents first
    const commitsMap = new Map<string, GitHubCommitSummary>();
    const repoBranchMap = new Map<string, string>();
    ownRepos.forEach((r) => {
      if (r.default_branch) repoBranchMap.set(r.full_name, r.default_branch);
    });

    if (eventsRes.status === 'fulfilled' && eventsRes.value.ok) {
      const eventData = await eventsRes.value.json();
      if (Array.isArray(eventData)) {
        for (const ev of eventData as UpstreamEvent[]) {
          if (ev.type !== 'PushEvent' || !ev.repo?.name) continue;
          const branch = (ev.payload?.ref || 'refs/heads/main').replace(
            'refs/heads/',
            '',
          );
          const fullName = ev.repo.name;
          const shortRepo = fullName.includes('/')
            ? fullName.split('/')[1]
            : fullName;

          const payloadCommits = ev.payload?.commits || [];
          for (let i = payloadCommits.length - 1; i >= 0; i--) {
            const c = payloadCommits[i];
            if (!c?.sha || commitsMap.has(c.sha)) continue;
            const firstLine = (c.message || 'Commit').split('\n')[0].trim();
            if (/^Merge (branch|pull request)\b/i.test(firstLine)) continue;
            commitsMap.set(c.sha, {
              repo: shortRepo,
              fullName,
              message: firstLine,
              branch,
              sha: c.sha,
              shortSha: c.sha.slice(0, 7),
              date: ev.created_at,
              url: `https://github.com/${fullName}/commit/${c.sha}`,
            });
            if (commitsMap.size >= 3) break;
          }
          if (commitsMap.size >= 3) break;
        }
      }
    }

    // Hydrate from recent repo commit endpoints if PushEvents yielded fewer than 3 real commits
    if (commitsMap.size < 3 && ownRepos.length > 0) {
      const recentRepos = ownRepos.slice(0, 2);
      const repoCommitsSettled = await Promise.allSettled(
        recentRepos.map(async (repo) => {
          const res = await fetch(
            `https://api.github.com/repos/${repo.full_name}/commits?per_page=5`,
            { headers: ghHeaders, next: { revalidate: 300 } },
          );
          if (!res.ok) return { repo, list: [] as UpstreamRepoCommit[] };
          const list = (await res.json()) as UpstreamRepoCommit[];
          return {
            repo,
            list: Array.isArray(list) ? list : [],
          };
        }),
      );

      const candidates: GitHubCommitSummary[] = [];
      for (const item of repoCommitsSettled) {
        if (item.status !== 'fulfilled') continue;
        const { repo, list } = item.value;
        const branch = repo.default_branch || 'main';
        for (const c of list) {
          if (!c?.sha || commitsMap.has(c.sha)) continue;
          const date = c.commit?.author?.date || repo.pushed_at;
          const firstLine = (c.commit?.message || 'Commit')
            .split('\n')[0]
            .trim();
          if (/^Merge (branch|pull request)\b/i.test(firstLine)) continue;
          candidates.push({
            repo: repo.name,
            fullName: repo.full_name,
            message: firstLine,
            branch,
            sha: c.sha,
            shortSha: c.sha.slice(0, 7),
            date,
            url: c.html_url || `https://github.com/${repo.full_name}/commit/${c.sha}`,
          });
        }
      }

      candidates
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        )
        .forEach((c) => {
          if (commitsMap.size < 3 && !commitsMap.has(c.sha)) {
            commitsMap.set(c.sha, c);
          }
        });
    }

    // Zero-rate-limit Atom feed fallback if REST API was rate-limited
    if (commitsMap.size === 0) {
      try {
        const atomRes = await fetch(`https://github.com/${username}.atom`, {
          headers: { 'User-Agent': 'sultanx-dev-portfolio' },
          next: { revalidate: 300 },
        });
        if (atomRes.ok) {
          const xml = await atomRes.text();
          const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
          let match: RegExpExecArray | null;
          while ((match = entryRegex.exec(xml)) !== null && commitsMap.size < 3) {
            const block = match[1];
            if (!block.includes('PushEvent') && !block.includes('pushed to')) {
              continue;
            }
            const publishedMatch = block.match(/<published>(.*?)<\/published>/);
            const titleMatch = block.match(/<title[^>]*>([\s\S]*?)<\/title>/);
            const linkMatch = block.match(/href="(https:\/\/github\.com\/[^"]+)"/);
            const commitShaMatch = block.match(/\/commit\/([0-9a-f]{7,40})/);
            const msgMatch = block.match(/<blockquote>([\s\S]*?)<\/blockquote>/);

            const titleText = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';
            const branchMatch = titleText.match(/pushed to\s+(\S+)\s+at\s+(\S+)/);
            const branch = branchMatch ? branchMatch[1] : 'main';
            const fullName = branchMatch ? branchMatch[2] : `${username}/${username}`;
            const shortRepo = fullName.includes('/') ? fullName.split('/')[1] : fullName;
            const sha = commitShaMatch ? commitShaMatch[1] : `${Date.now()}-${commitsMap.size}`;
            const rawMsg = msgMatch
              ? msgMatch[1].replace(/<[^>]+>/g, '').trim()
              : titleText || 'Pushed commits';
            const firstLine = rawMsg.split('\n')[0].trim();
            if (/^Merge (branch|pull request)\b/i.test(firstLine)) continue;

            commitsMap.set(sha, {
              repo: shortRepo,
              fullName,
              message: firstLine,
              branch,
              sha,
              shortSha: sha.slice(0, 7),
              date: publishedMatch ? publishedMatch[1] : new Date().toISOString(),
              url: linkMatch ? linkMatch[1] : `https://github.com/${fullName}`,
            });
          }
        }
      } catch {
        // Ignore Atom fallback errors
      }
    }

    const recentCommits = Array.from(commitsMap.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);

    const payload: GitHubActivityResponse = {
      username,
      year: currentYear,
      publicRepos: publicRepos ?? cached?.data.publicRepos ?? null,
      pullRequests: pullRequests ?? cached?.data.pullRequests ?? null,
      topLanguage: topLanguage ?? cached?.data.topLanguage ?? null,
      lastYearContributions:
        lastYearContributions.length > 0
          ? lastYearContributions
          : cached?.data.lastYearContributions ?? [],
      thisYearContributions:
        thisYearContributions.length > 0
          ? thisYearContributions
          : cached?.data.thisYearContributions ?? [],
      recentCommits:
        recentCommits.length > 0
          ? recentCommits
          : cached?.data.recentCommits ?? [],
      topRepositories:
        topRepositories.length > 0
          ? topRepositories
          : cached?.data.topRepositories ?? [],
    };

    activityCache.set(username, {
      data: payload,
      expiresAt: Date.now() + (payload.topLanguage ? CACHE_TTL_MS : 30_000),
    });

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('Failed to fetch GitHub activity:', error);
    return NextResponse.json(
      { error: 'Failed to load GitHub activity' },
      { status: 500 },
    );
  }
}
