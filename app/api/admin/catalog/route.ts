import crypto from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { productSaveSchema } from '@/lib/domain';
import { commitWrites, listCollection } from '@/lib/firestore-rest';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { requireStaffCapability } from '@/lib/server-auth';
import type { ProductItem } from '@/lib/types';

export async function GET(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_catalog');
  if (!authz.ok) return authz.response;

  const docs = await listCollection<ProductItem>('products', {
    pageSize: 100,
    bearerToken: authz.user.idToken,
  }).catch(() => []);

  const mergedById = new Map<string, ProductItem>(SEED_PRODUCTS.map((p) => [p.id, p]));
  for (const doc of docs) {
    const existing = mergedById.get(doc.id);
    mergedById.set(doc.id, existing ? { ...existing, ...doc } : doc);
  }

  return NextResponse.json({
    ok: true,
    products: Array.from(mergedById.values()),
  });
}

export async function POST(req: NextRequest) {
  const authz = await requireStaffCapability(req, 'manage_catalog');
  if (!authz.ok) return authz.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = productSaveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid product payload.' },
      { status: 400 }
    );
  }

  const rawProduct = parsed.data;
  const product = {
    ...rawProduct,
    ...(rawProduct.sku ? { sku: rawProduct.sku } : {}),
    ...(rawProduct.odooProductId ? { odooProductId: rawProduct.odooProductId } : {}),
  };
  if (!rawProduct.sku) delete product.sku;
  if (!rawProduct.odooProductId) delete product.odooProductId;

  const logId = `aud_prod_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

  await commitWrites(
    [
      {
        docPath: `products/${product.id}`,
        data: product,
        serverTimestampFields: ['updatedAt'],
      },
      {
        docPath: `auditLogs/${logId}`,
        existsPrecondition: false,
        data: {
          actorEmail: authz.user.email,
          actorRole: authz.role,
          action: 'PRODUCT_SAVED',
          entityType: 'product',
          entityId: product.id,
          summary: `Saved ${product.name.en} (${product.status}/${product.approvalStatus})`,
        },
        serverTimestampFields: ['createdAt'],
      },
    ],
    authz.user.idToken
  );

  revalidateTag('catalog');

  return NextResponse.json({ ok: true, productId: product.id });
}
