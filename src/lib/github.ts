import { githubConfig } from '@/config/Github';

export type ContributionLevel =
  | 'NONE'
  | 'FIRST_QUARTILE'
  | 'SECOND_QUARTILE'
  | 'THIRD_QUARTILE'
  | 'FOURTH_QUARTILE';

export interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface RecentCommit {
  repo: string;
  message: string;
  branch: string;
  sha: string;
  shortSha: string;
  date: string;
  url: string | null;
  isPrivate: boolean;
}

export interface GitHubActivityData {
  username: string;
  year: number;
  fetchedAt: number;
  totalContributions: number;
  thisYearTotalContributions: number;
  lastYearDays: ContributionDay[];
  thisYearDays: ContributionDay[];
  pullRequests: number | null;
  topLanguage: {
    name: string;
    percentage: number;
  } | null;
  recentCommits: RecentCommit[];
  source: 'graphql' | 'public-fallback';
}

const RECENT_COMMITS_LIMIT = 3;
const GITHUB_REVALIDATE_SECONDS = 120;

const LEVEL_MAP: Record<ContributionLevel, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const NUMERIC_TO_LEVEL: Record<number, ContributionLevel> = {
  0: 'NONE',
  1: 'FIRST_QUARTILE',
  2: 'SECOND_QUARTILE',
  3: 'THIRD_QUARTILE',
  4: 'FOURTH_QUARTILE',
};

const GITHUB_GRAPHQL_QUERY = `
  query($username: String!, $yearStart: DateTime!, $now: DateTime!) {
    user(login: $username) {
      lastYear: contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
      thisYear: contributionsCollection(from: $yearStart, to: $now) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
      pullRequests(states: [OPEN, CLOSED, MERGED]) {
        totalCount
      }
      recentRepos: repositories(
        first: 12
        affiliations: [OWNER, ORGANIZATION_MEMBER, COLLABORATOR]
        isFork: false
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          name
          isPrivate
          defaultBranchRef {
            name
            target {
              ... on Commit {
                history(first: 5) {
                  nodes {
                    oid
                    abbreviatedOid
                    messageHeadline
                    committedDate
                    url
                  }
                }
              }
            }
          }
        }
      }
      repositories(
        first: 100
        ownerAffiliations: OWNER
        isFork: false
        privacy: PUBLIC
      ) {
        nodes {
          primaryLanguage {
            name
          }
        }
      }
    }
  }
`;

interface GraphQLWeek {
  contributionDays: Array<{
    date: string;
    contributionCount: number;
    contributionLevel: ContributionLevel;
  }>;
}

interface GraphQLRecentRepo {
  name: string;
  isPrivate: boolean;
  defaultBranchRef: {
    name: string;
    target: {
      history?: {
        nodes: Array<{
          oid: string;
          abbreviatedOid: string;
          messageHeadline: string;
          committedDate: string;
          url: string;
        }>;
      };
    } | null;
  } | null;
}

interface UpstreamPushEvent {
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    ref?: string;
    commits?: Array<{ sha: string; message: string }>;
  };
}

function flattenWeeks(weeks: GraphQLWeek[]): ContributionDay[] {
  const days: ContributionDay[] = [];
  for (const week of weeks) {
    for (const day of week.contributionDays) {
      days.push({
        date: day.date,
        contributionCount: day.contributionCount,
        contributionLevel: day.contributionLevel,
        level: LEVEL_MAP[day.contributionLevel] ?? 0,
      });
    }
  }
  return days;
}

function computeTopLanguage(
  repos: Array<{ primaryLanguage: { name: string } | null }>,
): { name: string; percentage: number } | null {
  const counts = new Map<string, number>();
  let total = 0;

  for (const repo of repos) {
    const lang = repo.primaryLanguage?.name;
    if (!lang) continue;
    counts.set(lang, (counts.get(lang) || 0) + 1);
    total += 1;
  }

  if (total === 0) return null;

  let bestName = '';
  let bestCount = 0;
  for (const [name, count] of counts.entries()) {
    if (count > bestCount) {
      bestName = name;
      bestCount = count;
    }
  }

  if (!bestName) return null;
  return {
    name: bestName,
    percentage: Math.round((bestCount / total) * 1000) / 10,
  };
}

function isMergeCommit(message: string): boolean {
  return /^Merge (branch|pull request)\b/i.test(message);
}

/**
 * Collects recent non-merge commits across both public and private repositories.
 * Private repository commits are strictly redacted server-side before returning.
 */
function extractRecentCommitsFromGraphQL(
  repos: GraphQLRecentRepo[],
): RecentCommit[] {
  const commits: RecentCommit[] = [];

  repos.forEach((repo, repoIdx) => {
    const branch = repo.defaultBranchRef?.name || 'main';
    const nodes = repo.defaultBranchRef?.target?.history?.nodes ?? [];

    nodes.forEach((c, commitIdx) => {
      if (!c?.oid) return;
      const headline = (c.messageHeadline || 'Commit').trim();
      if (isMergeCommit(headline)) return;

      if (repo.isPrivate) {
        commits.push({
          repo: 'Private Repository',
          message: 'Pushed update to private repository',
          branch: 'private',
          sha: `private-${repoIdx}-${commitIdx}-${c.committedDate}`,
          shortSha: 'confidential',
          date: c.committedDate,
          url: null,
          isPrivate: true,
        });
        return;
      }

      commits.push({
        repo: repo.name,
        message: headline,
        branch,
        sha: c.oid,
        shortSha: c.abbreviatedOid || c.oid.slice(0, 7),
        date: c.committedDate,
        url: c.url,
        isPrivate: false,
      });
    });
  });

  return commits;
}

interface UpstreamRepoSummary {
  name: string;
  full_name: string;
  fork: boolean;
  default_branch?: string;
  language: string | null;
}

interface UpstreamRepoCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author?: { date?: string };
    committer?: { date?: string };
  };
}

function buildGithubHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'sultanx-dev-portfolio',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchRepoNonMergeCommits(
  fullName: string,
  branch: string,
  headers: Record<string, string>,
): Promise<RecentCommit[]> {
  try {
    const shortRepo = fullName.includes('/')
      ? fullName.split('/')[1]
      : fullName;
    const res = await fetch(
      `https://api.github.com/repos/${fullName}/commits?sha=${encodeURIComponent(branch)}&per_page=5`,
      { headers, next: { revalidate: GITHUB_REVALIDATE_SECONDS } },
    );
    if (!res.ok) return [];
    const list = (await res.json()) as UpstreamRepoCommit[];
    if (!Array.isArray(list)) return [];

    const results: RecentCommit[] = [];
    for (const c of list) {
      if (!c?.sha) continue;
      const firstLine = (c.commit?.message || 'Commit').split('\n')[0].trim();
      if (isMergeCommit(firstLine)) continue;
      const date =
        c.commit?.committer?.date ||
        c.commit?.author?.date ||
        new Date().toISOString();
      results.push({
        repo: shortRepo,
        message: firstLine,
        branch,
        sha: c.sha,
        shortSha: c.sha.slice(0, 7),
        date,
        url: c.html_url || `https://github.com/${fullName}/commit/${c.sha}`,
        isPrivate: false,
      });
      if (results.length >= RECENT_COMMITS_LIMIT) break;
    }
    return results;
  } catch {
    return [];
  }
}

async function fetchPushEventCommits(
  username: string,
  token?: string,
): Promise<RecentCommit[]> {
  try {
    const headers = buildGithubHeaders(token);
    const res = await fetch(
      `https://api.github.com/users/${username}/events/public?per_page=30`,
      { headers, next: { revalidate: GITHUB_REVALIDATE_SECONDS } },
    );
    if (!res.ok) return [];
    const events = (await res.json()) as UpstreamPushEvent[];
    if (!Array.isArray(events)) return [];

    const candidates: RecentCommit[] = [];
    const reposNeedingLookup = new Map<
      string,
      { fullName: string; branch: string }
    >();

    for (const ev of events) {
      if (ev.type !== 'PushEvent' || !ev.repo?.name) continue;
      const fullName = ev.repo.name;
      const shortRepo = fullName.includes('/')
        ? fullName.split('/')[1]
        : fullName;
      const branch = (ev.payload?.ref || 'refs/heads/main').replace(
        'refs/heads/',
        '',
      );

      const commits = ev.payload?.commits || [];
      if (commits.length > 0) {
        for (let i = commits.length - 1; i >= 0; i--) {
          const c = commits[i];
          if (!c?.sha) continue;
          const firstLine = (c.message || 'Commit').split('\n')[0].trim();
          if (isMergeCommit(firstLine)) continue;
          candidates.push({
            repo: shortRepo,
            message: firstLine,
            branch,
            sha: c.sha,
            shortSha: c.sha.slice(0, 7),
            date: ev.created_at,
            url: `https://github.com/${fullName}/commit/${c.sha}`,
            isPrivate: false,
          });
        }
      } else {
        const lookupKey = `${fullName.toLowerCase()}::${branch}`;
        if (
          !reposNeedingLookup.has(lookupKey) &&
          reposNeedingLookup.size < RECENT_COMMITS_LIMIT + 2
        ) {
          // GitHub's PushEvent payload no longer includes `commits`; resolve from repo commits API
          reposNeedingLookup.set(lookupKey, { fullName, branch });
        }
      }
    }

    if (reposNeedingLookup.size > 0) {
      const resolved = await Promise.all(
        Array.from(reposNeedingLookup.values()).map(({ fullName, branch }) =>
          fetchRepoNonMergeCommits(fullName, branch, headers),
        ),
      );
      for (const list of resolved) {
        candidates.push(...list);
      }
    }

    return candidates;
  } catch {
    return [];
  }
}

async function fetchRecentPublicRepoCommits(
  username: string,
  excludeRepoNames: Set<string>,
  token?: string,
): Promise<{
  commits: RecentCommit[];
  topLanguage: { name: string; percentage: number } | null;
}> {
  try {
    const headers = buildGithubHeaders(token);
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100&type=owner`,
      { headers, next: { revalidate: GITHUB_REVALIDATE_SECONDS } },
    );
    if (!res.ok) return { commits: [], topLanguage: null };

    const repos = (await res.json()) as UpstreamRepoSummary[];
    if (!Array.isArray(repos)) return { commits: [], topLanguage: null };

    const ownRepos = repos.filter((r) => !r.fork);
    const topLanguage = computeTopLanguage(
      ownRepos.map((r) => ({
        primaryLanguage: r.language ? { name: r.language } : null,
      })),
    );

    const targets = ownRepos
      .filter((r) => !excludeRepoNames.has(r.name.toLowerCase()))
      .slice(0, RECENT_COMMITS_LIMIT);

    const resolved = await Promise.all(
      targets.map((r) =>
        fetchRepoNonMergeCommits(
          r.full_name,
          r.default_branch || 'main',
          headers,
        ),
      ),
    );

    return {
      commits: resolved.flat(),
      topLanguage,
    };
  } catch {
    return { commits: [], topLanguage: null };
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

async function fetchAtomCommits(username: string): Promise<RecentCommit[]> {
  try {
    const res = await fetch(`https://github.com/${username}.atom`, {
      headers: { 'User-Agent': 'sultanx-dev-portfolio' },
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const commits: RecentCommit[] = [];
    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
    let match: RegExpExecArray | null;

    while (
      (match = entryRegex.exec(xml)) !== null &&
      commits.length < RECENT_COMMITS_LIMIT * 2
    ) {
      const block = match[1];
      const isPushEntry =
        block.includes('tag:github.com,2008:push/') ||
        block.includes('PushEvent') ||
        block.includes('pushed to') ||
        /\bpushed\s+/.test(block);
      if (!isPushEntry) continue;

      const decoded = decodeHtmlEntities(block);
      const datetimeMatch = decoded.match(/datetime="([^"]+)"/);
      const publishedMatch = decoded.match(/<published>(.*?)<\/published>/);
      const linkMatch = decoded.match(
        /href="(https:\/\/github\.com\/[^/]+\/[^/"?#]+)/,
      );
      const branchElMatch = decoded.match(
        /class="branch-name"[^>]*>([^<]+)<\/a>/,
      );
      const titleMatch = decoded.match(/<title[^>]*>([\s\S]*?)<\/title>/);
      const commitShaMatch = decoded.match(/\/commit\/([0-9a-f]{7,40})/);
      const msgMatch = decoded.match(/<blockquote>([\s\S]*?)<\/blockquote>/);

      const titleText = titleMatch
        ? titleMatch[1].replace(/<[^>]+>/g, '').trim()
        : '';
      const legacyBranchMatch = titleText.match(
        /pushed to\s+(\S+)\s+at\s+(\S+)/,
      );

      let fullName = legacyBranchMatch ? legacyBranchMatch[2] : '';
      if (!fullName && linkMatch) {
        fullName = linkMatch[1].replace('https://github.com/', '');
      }
      if (!fullName) {
        const pushedRepoMatch = titleText.match(/\bpushed\s+(\S+)/);
        if (pushedRepoMatch) {
          fullName = `${username}/${pushedRepoMatch[1]}`;
        }
      }
      if (!fullName) continue;

      const shortRepo = fullName.includes('/')
        ? fullName.split('/')[1]
        : fullName;

      const branch =
        branchElMatch?.[1].trim() || legacyBranchMatch?.[1] || 'main';
      const sha = commitShaMatch
        ? commitShaMatch[1]
        : `${Date.now()}-${commits.length}`;
      const rawMsg = msgMatch
        ? msgMatch[1].replace(/<[^>]+>/g, '').trim()
        : titleText || 'Pushed commits';
      const firstLine = rawMsg.split('\n')[0].trim();
      if (isMergeCommit(firstLine)) continue;

      const rawDate =
        datetimeMatch?.[1] ||
        (publishedMatch
          ? publishedMatch[1].replace(' UTC', 'Z').replace(' ', 'T')
          : new Date().toISOString());

      commits.push({
        repo: shortRepo,
        message: firstLine,
        branch,
        sha,
        shortSha: sha.slice(0, 7),
        date: rawDate,
        url: commitShaMatch
          ? `https://github.com/${fullName}/commit/${sha}`
          : `https://github.com/${fullName}`,
        isPrivate: false,
      });
    }

    return commits;
  } catch {
    return [];
  }
}

function selectTopLatestCommits(
  candidates: RecentCommit[],
  limit = RECENT_COMMITS_LIMIT,
): RecentCommit[] {
  const bySha = new Map<string, RecentCommit>();

  for (const candidate of candidates) {
    if (!bySha.has(candidate.sha)) {
      bySha.set(candidate.sha, candidate);
    }
  }

  return Array.from(bySha.values())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

function normalizePublicDays(items: unknown): ContributionDay[] {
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
    .map((item) => {
      const level = Math.min(4, Math.max(0, Number(item.level || 0))) as
        | 0
        | 1
        | 2
        | 3
        | 4;
      return {
        date: String(item.date),
        contributionCount: Number(item.count || 0),
        contributionLevel: NUMERIC_TO_LEVEL[level] ?? 'NONE',
        level,
      };
    });
}

async function fetchViaGraphQL(
  username: string,
  token: string,
  currentYear: number,
): Promise<GitHubActivityData | null> {
  const yearStart = `${currentYear}-01-01T00:00:00Z`;
  const now = new Date().toISOString();

  const [graphqlRes, eventCommits] = await Promise.all([
    fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'sultanx-dev-portfolio',
      },
      body: JSON.stringify({
        query: GITHUB_GRAPHQL_QUERY,
        variables: { username, yearStart, now },
      }),
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    }),
    fetchPushEventCommits(username, token),
  ]);

  if (!graphqlRes.ok) return null;

  const json = await graphqlRes.json();
  const user = json?.data?.user;
  if (!user) return null;

  const lastYearDays = flattenWeeks(
    user.lastYear?.contributionCalendar?.weeks ?? [],
  );
  const thisYearDays = flattenWeeks(
    user.thisYear?.contributionCalendar?.weeks ?? [],
  );

  const graphqlCommits = extractRecentCommitsFromGraphQL(
    user.recentRepos?.nodes ?? [],
  );
  const recentCommits = selectTopLatestCommits([
    ...graphqlCommits,
    ...eventCommits,
  ]);

  return {
    username,
    year: currentYear,
    fetchedAt: Date.now(),
    totalContributions:
      user.lastYear?.contributionCalendar?.totalContributions ?? 0,
    thisYearTotalContributions:
      user.thisYear?.contributionCalendar?.totalContributions ?? 0,
    lastYearDays,
    thisYearDays,
    pullRequests:
      typeof user.pullRequests?.totalCount === 'number'
        ? user.pullRequests.totalCount
        : null,
    topLanguage: computeTopLanguage(user.repositories?.nodes ?? []),
    recentCommits,
    source: 'graphql',
  };
}

async function fetchPublicFallback(
  username: string,
  currentYear: number,
): Promise<GitHubActivityData | null> {
  const [lastRes, thisRes, eventCommits, atomCommits] = await Promise.all([
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: GITHUB_REVALIDATE_SECONDS },
      },
    ).catch(() => null),
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=${currentYear}`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: GITHUB_REVALIDATE_SECONDS },
      },
    ).catch(() => null),
    fetchPushEventCommits(username),
    fetchAtomCommits(username),
  ]);

  let lastYearDays: ContributionDay[] = [];
  if (lastRes && lastRes.ok) {
    const json = await lastRes.json();
    lastYearDays = normalizePublicDays(json?.contributions);
  }

  let thisYearDays: ContributionDay[] = [];
  if (thisRes && thisRes.ok) {
    const json = await thisRes.json();
    thisYearDays = normalizePublicDays(json?.contributions);
  }

  const seenRepos = new Set(
    [...eventCommits, ...atomCommits].map((c) => c.repo.toLowerCase()),
  );
  const { commits: repoCommits, topLanguage } =
    eventCommits.length + atomCommits.length < RECENT_COMMITS_LIMIT
      ? await fetchRecentPublicRepoCommits(username, seenRepos)
      : { commits: [] as RecentCommit[], topLanguage: null };

  const recentCommits = selectTopLatestCommits([
    ...eventCommits,
    ...repoCommits,
    ...atomCommits,
  ]);

  if (
    lastYearDays.length === 0 &&
    thisYearDays.length === 0 &&
    recentCommits.length === 0
  ) {
    return null;
  }

  return {
    username,
    year: currentYear,
    fetchedAt: Date.now(),
    totalContributions: lastYearDays.reduce(
      (sum, d) => sum + d.contributionCount,
      0,
    ),
    thisYearTotalContributions: thisYearDays.reduce(
      (sum, d) => sum + d.contributionCount,
      0,
    ),
    lastYearDays,
    thisYearDays,
    pullRequests: null,
    topLanguage,
    recentCommits,
    source: 'public-fallback',
  };
}

export interface CompactGitHubActivityData
  extends Omit<GitHubActivityData, 'lastYearDays' | 'thisYearDays'> {
  lastYearPacked: string;
  thisYearPacked: string;
}

const MS_PER_DAY = 86_400_000;

function formatUtcDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Packs contiguous daily contributions into a compact string for smaller RSC payloads. */
export function packContributionDays(days: ContributionDay[]): string {
  if (days.length === 0) return '';
  const startDate = days[0].date;
  const baseMs = Date.parse(`${startDate}T00:00:00Z`);
  const tokens = days.map((day, idx) => {
    const expectedDate = formatUtcDate(baseMs + idx * MS_PER_DAY);
    if (day.date === expectedDate) {
      return day.contributionCount === 0 && day.level === 0
        ? '0'
        : `${day.contributionCount}:${day.level}`;
    }
    return `${day.date}:${day.contributionCount}:${day.level}`;
  });
  return `${startDate}|${tokens.join(',')}`;
}

/** Restores ContributionDay objects from a packed string produced by packContributionDays. */
export function unpackContributionDays(packed: string): ContributionDay[] {
  if (!packed) return [];
  const sep = packed.indexOf('|');
  if (sep === -1) return [];
  const startDate = packed.slice(0, sep);
  const rest = packed.slice(sep + 1);
  if (!rest) return [];
  const baseMs = Date.parse(`${startDate}T00:00:00Z`);
  return rest.split(',').map((token, idx) => {
    const parts = token.split(':');
    if (parts.length === 3) {
      const count = Number(parts[1]) || 0;
      const lvl = (Number(parts[2]) || 0) as 0 | 1 | 2 | 3 | 4;
      return {
        date: parts[0],
        contributionCount: count,
        contributionLevel: NUMERIC_TO_LEVEL[lvl] || 'NONE',
        level: lvl,
      };
    }
    const count = token === '0' ? 0 : Number(parts[0]) || 0;
    const lvl = (token === '0' ? 0 : Number(parts[1]) || 0) as
      | 0
      | 1
      | 2
      | 3
      | 4;
    return {
      date: formatUtcDate(baseMs + idx * MS_PER_DAY),
      contributionCount: count,
      contributionLevel: NUMERIC_TO_LEVEL[lvl] || 'NONE',
      level: lvl,
    };
  });
}

export function toCompactGitHubActivity(
  data: GitHubActivityData,
): CompactGitHubActivityData {
  const { lastYearDays, thisYearDays, ...rest } = data;
  return {
    ...rest,
    lastYearPacked: packContributionDays(lastYearDays),
    thisYearPacked: packContributionDays(thisYearDays),
  };
}

/**
 * Fetches cached GitHub contribution heatmap, summary metrics, and the latest
 * commits across public & redacted private repositories on the server.
 */
export async function getGitHubActivity(): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const username =
    process.env.GITHUB_USERNAME?.trim() ||
    githubConfig.username ||
    'sultanxdev';
  const currentYear = new Date().getUTCFullYear();

  try {
    if (token) {
      const graphqlData = await fetchViaGraphQL(username, token, currentYear);
      if (graphqlData) return graphqlData;
    }

    return await fetchPublicFallback(username, currentYear);
  } catch {
    return null;
  }
}
