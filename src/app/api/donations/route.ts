import { NextRequest, NextResponse } from 'next/server';
import { createDonation } from '@/lib/supabaseClient';

/**
 * POST /api/donations
 *
 * Body: { name: string, email: string, amount: number, message?: string }
 *
 * Records a donation pledge in the Supabase `donations` table. This endpoint does
 * not process payments. It simply logs the pledge so that organizers can
 * follow up with donors.
 */
export async function POST(req: NextRequest) {
  try {
    const { name, email, amount, message } = await req.json();
    if (!name || !email || typeof amount !== 'number' || isNaN(amount)) {
      return NextResponse.json({ error: 'Missing or invalid name, email or amount' }, { status: 400 });
    }
    await createDonation(name, email, amount, message);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}