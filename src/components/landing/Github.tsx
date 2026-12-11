import { githubConfig } from '@/config/Github';
import { getGitHubActivity, toCompactGitHubActivity } from '@/lib/github';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';

import Container from '../common/Container';
import GithubIcon from '../svgs/Github';
import GithubClient from './GithubClient';

export default async function Github() {
  const data = await getGitHubActivity();

  if (!data) {
    return (
      <Container id="github" className="mt-20">
        <div className="border-border flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-zinc-50 px-5 py-5 dark:border-white/[0.08] dark:bg-[#111113]">
          <div>
            <p className="text-muted-foreground font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
              Open Source / Development
            </p>
            <h2 className="text-foreground mt-1 text-xl font-bold tracking-tight">
              Open Source &amp; Code
            </h2>
          </div>
          <a
            href={`https://github.com/${githubConfig.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border bg-card text-foreground hover:bg-accent inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          >
            <span className="size-3.5 shrink-0">
              <GithubIcon />
            </span>
            <span>View @{githubConfig.username} on GitHub</span>
            <ArrowUpRight className="text-muted-foreground size-3.5" />
          </a>
        </div>
      </Container>
    );
  }

  return <GithubClient data={toCompactGitHubActivity(data)} />;
}
