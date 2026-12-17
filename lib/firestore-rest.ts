import firebaseConfig from '@/firebase-applet-config.json';

const PROJECT_ID = firebaseConfig.projectId;
const DATABASE_ID = firebaseConfig.firestoreDatabaseId || '(default)';
const API_KEY = firebaseConfig.apiKey;
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents`;
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents:commit`;

export type FirestoreValue =
  | { nullValue: null }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { timestampValue: string }
  | { stringValue: string }
  | { mapValue: { fields: Record<string, FirestoreValue> } }
  | { arrayValue: { values: FirestoreValue[] } };

export interface FirestoreDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
  createTime?: string;
  updateTime?: string;
}

export interface CommitWriteInput {
  docPath: string;
  data?: Record<string, unknown>;
  existsPrecondition?: boolean;
  serverTimestampFields?: string[];
  updateMaskFields?: string[];
}

export function encodeFirestoreValue(val: unknown): FirestoreValue {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((item) => encodeFirestoreValue(item)) } };
  }
  if (typeof val === 'object') {
    const fields: Record<string, FirestoreValue> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) {
        fields[k] = encodeFirestoreValue(v);
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function encodeFirestoreFields(obj: Record<string, unknown>): Record<string, FirestoreValue> {
  const fields: Record<string, FirestoreValue> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      fields[k] = encodeFirestoreValue(v);
    }
  }
  return fields;
}

export function decodeFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if ('nullValue' in val) return null;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('timestampValue' in val) return val.timestampValue;
  if ('stringValue' in val) return val.stringValue;
  if ('arrayValue' in val) {
    return (val.arrayValue.values ?? []).map((v) => decodeFirestoreValue(v));
  }
  if ('mapValue' in val) {
    return decodeFirestoreFields(val.mapValue.fields ?? {});
  }
  return undefined;
}

export function decodeFirestoreFields(
  fields: Record<string, FirestoreValue> | undefined
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!fields) return result;
  for (const [k, v] of Object.entries(fields)) {
    result[k] = decodeFirestoreValue(v);
  }
  return result;
}

export function extractDocId(name: string): string {
  const idx = name.lastIndexOf('/');
  return idx >= 0 ? name.slice(idx + 1) : name;
}

function buildHeaders(bearerToken?: string): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (bearerToken) {
    headers.Authorization = `Bearer ${bearerToken}`;
  }
  return headers;
}

export async function getDocument<T = Record<string, unknown>>(
  docPath: string,
  bearerToken?: string
): Promise<(T & { id: string }) | null> {
  const cleanPath = docPath.replace(/^\/+/, '');
  const url = `${FIRESTORE_BASE}/${cleanPath}?key=${encodeURIComponent(API_KEY)}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: buildHeaders(bearerToken),
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore GET ${cleanPath} failed (${res.status}): ${errText}`);
  }
  const doc = (await res.json()) as FirestoreDocument;
  return {
    ...(decodeFirestoreFields(doc.fields) as T),
    id: extractDocId(doc.name),
  };
}

export async function listCollection<T = Record<string, unknown>>(
  collectionPath: string,
  options: {
    pageSize?: number;
    orderBy?: string;
    bearerToken?: string;
  } = {}
): Promise<Array<T & { id: string }>> {
  const cleanCol = collectionPath.replace(/^\/+/, '');
  const params = new URLSearchParams({ key: API_KEY });
  params.set('pageSize', String(options.pageSize ?? 100));
  if (options.orderBy) params.set('orderBy', options.orderBy);

  const url = `${FIRESTORE_BASE}/${cleanCol}?${params.toString()}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: buildHeaders(options.bearerToken),
    cache: 'no-store',
  });
  if (res.status === 404) return [];
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore LIST ${cleanCol} failed (${res.status}): ${errText}`);
  }
  const payload = (await res.json()) as { documents?: FirestoreDocument[] };
  return (payload.documents ?? []).map((d) => ({
    ...(decodeFirestoreFields(d.fields) as T),
    id: extractDocId(d.name),
  }));
}

export async function queryPublishedProducts(bearerToken?: string): Promise<Array<Record<string, unknown> & { id: string }>> {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents:runQuery?key=${encodeURIComponent(API_KEY)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: buildHeaders(bearerToken),
    cache: 'no-store',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'products' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'status' },
            op: 'EQUAL',
            value: { stringValue: 'published' },
          },
        },
        limit: 100,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore runQuery products failed (${res.status}): ${errText}`);
  }

  const rows = (await res.json()) as Array<{ document?: FirestoreDocument }>;
  return rows
    .filter((r): r is { document: FirestoreDocument } => Boolean(r.document))
    .map((r) => ({
      ...decodeFirestoreFields(r.document.fields),
      id: extractDocId(r.document.name),
    }));
}

export class FirestoreCommitError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function commitWrites(
  writes: CommitWriteInput[],
  bearerToken?: string
): Promise<void> {
  const resourcePrefix = `projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents`;
  const formattedWrites = writes.map((w) => {
    const cleanPath = w.docPath.replace(/^\/+/, '');
    const writeObj: Record<string, unknown> = {
      update: {
        name: `${resourcePrefix}/${cleanPath}`,
        fields: encodeFirestoreFields(w.data ?? {}),
      },
    };
    if (w.updateMaskFields && w.updateMaskFields.length > 0) {
      writeObj.updateMask = { fieldPaths: w.updateMaskFields };
    }
    if (typeof w.existsPrecondition === 'boolean') {
      writeObj.currentDocument = { exists: w.existsPrecondition };
    }
    if (w.serverTimestampFields && w.serverTimestampFields.length > 0) {
      writeObj.updateTransforms = w.serverTimestampFields.map((fieldPath) => ({
        fieldPath,
        setToServerValue: 'REQUEST_TIME',
      }));
    }
    return writeObj;
  });

  const url = `${COMMIT_URL}?key=${encodeURIComponent(API_KEY)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: buildHeaders(bearerToken),
    cache: 'no-store',
    body: JSON.stringify({ writes: formattedWrites }),
  });

  if (!res.ok) {
    let code: string | undefined;
    let message = `Firestore commit failed (${res.status})`;
    try {
      const errJson = (await res.json()) as { error?: { status?: string; message?: string } };
      code = errJson.error?.status;
      if (errJson.error?.message) message = errJson.error.message;
    } catch {
      const raw = await res.text().catch(() => '');
      if (raw) message = raw;
    }
    throw new FirestoreCommitError(message, res.status, code);
  }
}
