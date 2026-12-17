import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { canRolePerform, inquiryPatchSchema } from '@/lib/domain';
import { commitWrites, getDocument, listCollection } from '@/lib/firestore-rest';
import { requireStaffCapability } from '@/lib/server-auth';
import type { AuditLogEntry, InquiryRecord, OutboxRecord, SyncJobRecord } from '@/lib/types';

export async function GET(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_inquiries');
  if (!authz.ok) return authz.response;

  const [inquiries, outbox, syncJobs, auditLogs] = await Promise.all([
    listCollection<InquiryRecord>('inquiries', {
      pageSize: 100,
      orderBy: 'createdAt desc',
      bearerToken: authz.user.idToken,
    }).catch(() => []),
    listCollection<OutboxRecord>('outbox', {
      pageSize: 100,
      bearerToken: authz.user.idToken,
    }).catch(() => []),
    listCollection<SyncJobRecord>('syncJobs', {
      pageSize: 100,
      bearerToken: authz.user.idToken,
    }).catch(() => []),
    canRolePerform(authz.role, 'view_audit_log')
      ? listCollection<AuditLogEntry>('auditLogs', {
          pageSize: 60,
          orderBy: 'createdAt desc',
          bearerToken: authz.user.idToken,
        }).catch(() => [])
      : Promise.resolve([]),
  ]);

  return NextResponse.json({
    ok: true,
    inquiries,
    outbox,
    syncJobs,
    auditLogs,
  });
}

export async function PATCH(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_inquiries');
  if (!authz.ok) return authz.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = inquiryPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid inquiry update payload.' },
      { status: 400 }
    );
  }

  const { id, status, assignedTo, noteText } = parsed.data;
  const existing = await getDocument<InquiryRecord>(`inquiries/${id}`, authz.user.idToken);
  if (!existing) {
    return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
  }

  const updateFields: Record<string, unknown> = {};
  const updateMaskFields: string[] = ['updatedAt'];

  if (status) {
    updateFields.status = status;
    updateMaskFields.push('status');
  }
  if (typeof assignedTo === 'string') {
    updateFields.assignedTo = assignedTo;
    updateMaskFields.push('assignedTo');
  }
  if (noteText) {
    const existingNotes = Array.isArray(existing.notes) ? existing.notes : [];
    updateFields.notes = [
      ...existingNotes.slice(-48),
      {
        id: `note_${Date.now()}`,
        authorEmail: authz.user.email,
        text: noteText,
        createdAt: new Date().toISOString(),
      },
    ];
    updateMaskFields.push('notes');
  }

  const logId = `aud_inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  await commitWrites(
    [
      {
        docPath: `inquiries/${id}`,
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
          action: noteText ? 'INQUIRY_NOTE_ADDED' : 'INQUIRY_UPDATED',
          entityType: 'inquiry',
          entityId: id,
          summary: noteText
            ? `Added internal commercial note on ${existing.reference}`
            : `Updated ${existing.reference} (${updateMaskFields.filter((f) => f !== 'updatedAt').join(', ')})`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  return NextResponse.json({ ok: true, id });
}
