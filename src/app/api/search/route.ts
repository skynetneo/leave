import { NextRequest, NextResponse } from 'next/server';
import { getCachedResult } from '@/lib/supabaseClient';

/**
 * GET /api/search?query=...&category=...
 *
 * Returns cached search results if available. If the cache is empty
 * the client should perform a fresh search via CopilotKit and then
 * call POST /api/save-results to persist them.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('query');
  const category = searchParams.get('category');
  if (!query || !category) {
    return NextResponse.json({ error: 'Missing query or category' }, { status: 400 });
  }
  const cached = await getCachedResult(query, category);
  if (!cached) {
    return NextResponse.json({ cached: false }, { status: 404 });
  }
  return NextResponse.json({ cached: true, data: cached.data });
}