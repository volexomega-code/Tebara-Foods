import { NextRequest, NextResponse } from 'next/server';
import { resolveStaffContext } from '@/lib/server-auth';

export async function GET(req: NextRequest) {
  const { user, session } = await resolveStaffContext(req);
  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required.', session },
      { status: 401 }
    );
  }
  return NextResponse.json({ ok: true, session });
}
