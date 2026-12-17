import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { toStaffDocId } from '@/lib/domain';
import { commitWrites, FirestoreCommitError, getDocument } from '@/lib/firestore-rest';
import { verifyFirebaseBearerToken } from '@/lib/server-auth';

export async function POST(req: NextRequest) {
  const user = await verifyFirebaseBearerToken(req);
  if (!user) {
    return NextResponse.json(
      { error: 'Verified Google account Bearer token is required.' },
      { status: 401 }
    );
  }

  let displayName = user.email.split('@')[0];
  try {
    const body = (await req.json()) as { displayName?: string };
    if (typeof body.displayName === 'string' && body.displayName.trim().length >= 2) {
      displayName = body.displayName.trim().slice(0, 120);
    }
  } catch {
    // Optional request body
  }

  const existingBootstrap = await getDocument('systemConfig/bootstrap', user.idToken).catch(
    () => null
  );
  if (existingBootstrap) {
    return NextResponse.json(
      { error: 'Staff workspace owner has already been bootstrapped.' },
      { status: 409 }
    );
  }

  const staffId = toStaffDocId(user.email);
  const logId = `aud_boot_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

  try {
    await commitWrites(
      [
        {
          docPath: 'systemConfig/bootstrap',
          existsPrecondition: false,
          data: {
            ownerUid: user.uid,
            ownerEmail: user.email,
          },
          serverTimestampFields: ['bootstrappedAt'],
        },
        {
          docPath: `staffUsers/${staffId}`,
          existsPrecondition: false,
          data: {
            uid: user.uid,
            email: user.email,
            displayName,
            role: 'admin',
            active: true,
            invitedBy: user.email,
          },
          serverTimestampFields: ['createdAt', 'updatedAt'],
        },
        {
          docPath: `auditLogs/${logId}`,
          existsPrecondition: false,
          data: {
            actorEmail: user.email,
            actorRole: 'admin',
            action: 'ADMIN_BOOTSTRAP_CLAIMED',
            entityType: 'systemConfig',
            entityId: 'bootstrap',
            summary: `Claimed one-time admin bootstrap ownership for ${user.email}`,
          },
          serverTimestampFields: ['createdAt'],
        },
      ],
      user.idToken
    );
  } catch (err) {
    if (err instanceof FirestoreCommitError && (err.status === 409 || err.code === 'ALREADY_EXISTS')) {
      return NextResponse.json(
        { error: 'Staff workspace owner has already been bootstrapped.' },
        { status: 409 }
      );
    }
    const detail = err instanceof Error ? err.message : 'Bootstrap commit failed.';
    return NextResponse.json({ error: detail }, { status: 403 });
  }

  return NextResponse.json({
    ok: true,
    role: 'admin',
    email: user.email,
  });
}
