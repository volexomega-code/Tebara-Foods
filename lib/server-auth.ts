import { NextRequest, NextResponse } from 'next/server';
import firebaseConfig from '@/firebase-applet-config.json';
import { canRolePerform, toStaffDocId, type AdminCapability } from './domain';
import { getDocument } from './firestore-rest';
import type { StaffRole, StaffSessionContext, StaffUser } from './types';

interface LookupAccountUser {
  localId: string;
  email?: string;
  emailVerified?: boolean;
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  idToken: string;
}

export async function verifyFirebaseBearerToken(
  req: NextRequest
): Promise<VerifiedFirebaseUser | null> {
  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length > 8192) return null;

  const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({ idToken }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { users?: LookupAccountUser[] };
  const user = data.users?.[0];
  if (!user || !user.localId || !user.email || user.emailVerified !== true) {
    return null;
  }

  return {
    uid: user.localId,
    email: user.email.toLowerCase(),
    emailVerified: true,
    idToken,
  };
}

export async function resolveStaffContext(req: NextRequest): Promise<{
  user: VerifiedFirebaseUser | null;
  session: StaffSessionContext;
}> {
  const user = await verifyFirebaseBearerToken(req);
  if (!user) {
    return {
      user: null,
      session: {
        authenticated: false,
        email: '',
        uid: '',
        role: null,
        bootstrapAvailable: false,
        bootstrappedOwnerEmail: null,
      },
    };
  }

  const staffId = toStaffDocId(user.email);
  let staffDoc: (StaffUser & { id: string }) | null = null;
  let bootstrapDoc: { id: string; ownerEmail?: string; ownerUid?: string } | null = null;

  try {
    [staffDoc, bootstrapDoc] = await Promise.all([
      getDocument<StaffUser>(`staffUsers/${staffId}`, user.idToken).catch(() => null),
      getDocument<{ ownerEmail?: string; ownerUid?: string }>(
        'systemConfig/bootstrap',
        user.idToken
      ).catch(() => null),
    ]);
  } catch {
    staffDoc = null;
    bootstrapDoc = null;
  }

  const role: StaffRole | null = staffDoc && staffDoc.active ? staffDoc.role : null;

  return {
    user,
    session: {
      authenticated: true,
      email: user.email,
      uid: user.uid,
      role,
      bootstrapAvailable: !bootstrapDoc,
      bootstrappedOwnerEmail: bootstrapDoc?.ownerEmail ?? null,
    },
  };
}

export async function requireStaffCapability(
  req: NextRequest,
  capability: AdminCapability
): Promise<
  | { ok: true; user: VerifiedFirebaseUser; role: StaffRole }
  | { ok: false; response: NextResponse }
> {
  const { user, session } = await resolveStaffContext(req);
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Authentication required. Provide a verified Firebase Bearer token.' },
        { status: 401 }
      ),
    };
  }

  if (!session.role || !canRolePerform(session.role, capability)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: `Forbidden: insufficient permissions for capability "${capability}".` },
        { status: 403 }
      ),
    };
  }

  return { ok: true, user, role: session.role };
}
