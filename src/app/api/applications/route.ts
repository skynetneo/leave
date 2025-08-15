import { NextRequest, NextResponse } from 'next/server';
import { createAssistanceApplication } from '../../../../lib/supabaseClient';

/**
 * POST /api/applications
 *
 * Body: { name: string, email: string, reason: string, amount_requested?: number }
 *
 * Creates a new assistance application. Applicants describe their
 * circumstances and optionally the amount of aid they need. The
 * application is stored in the Supabase `assistance_applications` table.
 */
export async function POST(req: NextRequest) {
  try {
    const { name, email, reason, amount_requested } = await req.json();
    if (!name || !email || !reason) {
      return NextResponse.json({ error: 'Missing name, email or reason' }, { status: 400 });
    }
    let amountNum: number | undefined = undefined;
    if (amount_requested !== undefined) {
      const parsed = parseFloat(amount_requested);
      if (!isNaN(parsed)) amountNum = parsed;
    }
    await createAssistanceApplication(name, email, reason, amountNum);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}