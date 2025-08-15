import { NextRequest, NextResponse } from 'next/server';
import { saveCachedResult } from '@/lib/supabaseClient';

/**
 * POST /api/save-results
 *
 * Body: { query: string, category: string, data: any }
 *
 * Saves the provided search result into Supabase. This endpoint allows
 * clients to persist results after performing a fresh search via CopilotKit.
 */
export async function POST(req: NextRequest) {
  try {
    const { query, category, data } = await req.json();
    if (!query || !category || data === undefined) {
      return NextResponse.json({ error: 'Missing query, category or data' }, { status: 400 });
    }
    await saveCachedResult(query, category, data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}