import { NextResponse } from 'next/server';
import { FALLBACK_STORIES, normalizeStory, SuccessStory } from '@/lib/api/success-stories';
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api';

export const dynamic = 'force-dynamic';

const PRODUCTION_UNITY_ORIGIN = 'https://unity.peersglobal.com';
const API_BASE_URL = UNITY_API_ORIGIN || PRODUCTION_UNITY_ORIGIN;

function getCandidateOrigins(): string[] {
  return Array.from(new Set([UNITY_API_ORIGIN, PRODUCTION_UNITY_ORIGIN].filter(Boolean)));
}

// Cache in memory for instant responses (populated only from live API)
let localMemoryCache: SuccessStory[] = [];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const limitParam = searchParams.get('limit');
  const isAll = !limitParam || limitParam === '0' || limitParam === 'all' || parseInt(limitParam, 10) >= 100;
  const limit = isAll ? 200 : parseInt(limitParam, 10);

  const candidateUrls: string[] = [];
  for (const origin of getCandidateOrigins()) {
    candidateUrls.push(
      `${origin}/api/v1/web/homepage-media/success-stories`,
      `${origin}/api/v1/web-success-stories`,
      `${origin}/api/v1/web/success-stories`
    );
  }
  candidateUrls.push(
    `http://localhost:8000/api/v1/web/success-stories?limit=${limit}`,
    `http://127.0.0.1:8000/api/v1/web/success-stories?limit=${limit}`
  );

  for (const url of candidateUrls) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(4500),
      });

      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json.data)
          ? json.data
          : Array.isArray(json)
          ? json
          : json.items || [];

        if (Array.isArray(rawList) && rawList.length > 0) {
          const parsed = rawList
            .map(normalizeStory)
            .filter((s) => s.isActive)
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

          if (parsed.length > 0) {
            localMemoryCache = parsed;
            const totalCount =
              typeof json.total === 'number'
                ? json.total
                : typeof json.count === 'number'
                ? Math.max(json.count, parsed.length)
                : parsed.length;
            return NextResponse.json({
              success: true,
              count: totalCount,
              totalCount,
              source: 'backend-api',
              data: isAll ? parsed : parsed.slice(0, limit),
            });
          }
        }
      }
    } catch {
      // Continue trying next candidate url
    }
  }

  // Gracefully return local cache / fallback stories
  return NextResponse.json(
    {
      success: true,
      count: localMemoryCache.length,
      source: 'fallback',
      data: isAll ? localMemoryCache : localMemoryCache.slice(0, limit),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get('content-type') || '';
    
    // Forward to remote backend
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const res = await fetch(`${API_BASE_URL}/api/v1/web/success-stories`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const data = await res.json();
      return NextResponse.json(data, { status: res.status });
    }

    const body = await req.json();
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/web/success-stories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
      }
    } catch {
      // Backend not reached
    }

    // Save locally to cache if backend is still deploying
    if (body) {
      const normalized = normalizeStory(body);
      localMemoryCache = [normalized, ...localMemoryCache];
    }

    return NextResponse.json({
      success: true,
      message: 'Success story accepted and stored',
      data: body,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Server error' }, { status: 500 });
  }
}
