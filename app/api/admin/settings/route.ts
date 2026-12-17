import crypto from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { siteSettingsSchema } from '@/lib/domain';
import { commitWrites, getDocument } from '@/lib/firestore-rest';
import { DEFAULT_SITE_SETTINGS } from '@/lib/seed-data';
import { requireStaffCapability } from '@/lib/server-auth';
import type { SiteSettings } from '@/lib/types';

export async function GET(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_settings');
  if (!authz.ok) return authz.response;

  const doc = await getDocument<SiteSettings>('siteSettings/main', authz.user.idToken).catch(
    () => null
  );
  return NextResponse.json({
    ok: true,
    settings: doc ? { ...DEFAULT_SITE_SETTINGS, ...doc } : DEFAULT_SITE_SETTINGS,
  });
}

export async function PUT(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_settings');
  if (!authz.ok) return authz.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = siteSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid settings payload.' },
      { status: 400 }
    );
  }

  const settings = parsed.data;
  const logId = `aud_set_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

  await commitWrites(
    [
      {
        docPath: 'siteSettings/main',
        data: {
          ...settings,
          updatedBy: authz.user.email,
        },
        serverTimestampFields: ['updatedAt'],
      },
      {
        docPath: `auditLogs/${logId}`,
        existsPrecondition: false,
        data: {
          actorEmail: authz.user.email,
          actorRole: authz.role,
          action: 'SETTINGS_UPDATED',
          entityType: 'siteSettings',
          entityId: 'main',
          summary: `Updated verified settings (siteMode: ${settings.siteMode})`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  revalidateTag('settings');
  revalidateTag('catalog');

  return NextResponse.json({ ok: true, siteMode: settings.siteMode });
}
