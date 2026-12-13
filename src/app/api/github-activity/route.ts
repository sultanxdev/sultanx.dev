import {
  type CompactGitHubActivityData,
  getGitHubActivity,
  toCompactGitHubActivity,
} from '@/lib/github';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const CACHE_TTL_MS = 2 * 60 * 1000;
let cachedResponse: {
  data: CompactGitHubActivityData;
  expiresAt: number;
} | null = null;

export async function GET() {
  const now = Date.now();
  if (cachedResponse && now < cachedResponse.expiresAt) {
    return NextResponse.json(cachedResponse.data, {
      headers: {
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
      },
    });
  }

  try {
    const activity = await getGitHubActivity();
    if (!activity) {
      if (cachedResponse) {
        return NextResponse.json(cachedResponse.data, {
          headers: {
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=180',
          },
        });
      }
      return NextResponse.json(
        { error: 'Failed to load GitHub activity' },
        { status: 502 },
      );
    }

    const compact = toCompactGitHubActivity(activity);
    cachedResponse = {
      data: compact,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };

    return NextResponse.json(compact, {
      headers: {
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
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
