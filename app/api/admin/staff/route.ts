import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { staffInviteSchema, toStaffDocId } from '@/lib/domain';
import { commitWrites, getDocument, listCollection } from '@/lib/firestore-rest';
import { requireStaffCapability } from '@/lib/server-auth';
import type { StaffRole, StaffUser } from '@/lib/types';

export async function GET(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_staff');
  if (!authz.ok) return authz.response;

  const staffUsers = await listCollection<StaffUser>('staffUsers', {
    pageSize: 100,
    bearerToken: authz.user.idToken,
  }).catch(() => []);

  return NextResponse.json({ ok: true, staffUsers });
}

export async function POST(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_staff');
  if (!authz.ok) return authz.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = staffInviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid staff invite payload.' },
      { status: 400 }
    );
  }

  const { email, displayName, role } = parsed.data;
  const staffId = toStaffDocId(email);
  const logId = `aud_stf_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

  await commitWrites(
    [
      {
        docPath: `staffUsers/${staffId}`,
        data: {
          uid: '',
          email,
          displayName,
          role,
          active: true,
          invitedBy: authz.user.email,
        },
        serverTimestampFields: ['createdAt', 'updatedAt'],
      },
      {
        docPath: `auditLogs/${logId}`,
        existsPrecondition: false,
        data: {
          actorEmail: authz.user.email,
          actorRole: authz.role,
          action: 'STAFF_INVITED',
          entityType: 'staffUser',
          entityId: staffId,
          summary: `Invited ${email} as ${role}`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  return NextResponse.json({ ok: true, staffId });
}

export async function PATCH(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_staff');
  if (!authz.ok) return authz.response;

  let body: { id?: string; active?: boolean; role?: StaffRole } = {};
  try {
    body = (await req.json()) as { id?: string; active?: boolean; role?: StaffRole };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const staffId = typeof body.id === 'string' ? body.id.trim() : '';
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(staffId)) {
    return NextResponse.json({ error: 'Invalid staff ID.' }, { status: 400 });
  }

  const existing = await getDocument<StaffUser>(`staffUsers/${staffId}`, authz.user.idToken);
  if (!existing) {
    return NextResponse.json({ error: 'Staff record not found.' }, { status: 404 });
  }

  const updateFields: Record<string, unknown> = {};
  const updateMaskFields: string[] = ['updatedAt'];

  if (typeof body.active === 'boolean') {
    updateFields.active = body.active;
    updateMaskFields.push('active');
  }
  if (body.role && ['admin', 'editor', 'sales'].includes(body.role)) {
    updateFields.role = body.role;
    updateMaskFields.push('role');
  }

  const logId = `aud_stf_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  await commitWrites(
    [
      {
        docPath: `staffUsers/${staffId}`,
        existsPrecondition: true,
        data: updateFields,
        updateMaskFields,
        serverTimestampFields: ['updatedAt'],
      },
      {
        docPath: `auditLogs/${logId}`,
        existsPrecondition: false,
        data: {
          actorEmail: authz.user.email,
          actorRole: authz.role,
          action: 'STAFF_UPDATED',
          entityType: 'staffUser',
          entityId: staffId,
          summary: `Updated ${existing.email} (${updateMaskFields.filter((f) => f !== 'updatedAt').join(', ')})`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  return NextResponse.json({ ok: true, staffId });
}
