'use client';

import React, { useState } from 'react';
import { CheckCircle2, Image as ImageIcon, PlusCircle, Save } from 'lucide-react';
import { ASSET_MANIFEST } from '@/lib/seed-data';
import type {
  ApprovalStatus,
  PackagingChannel,
  ProductCutType,
  ProductItem,
  PublishStatus,
} from '@/lib/types';

interface AdminCatalogPanelProps {
  products: ProductItem[];
  onSaveProduct: (product: ProductItem) => Promise<void>;
}

const CUT_TYPES: ProductCutType[] = [
  'straight-cut',
  'crinkle-cut',
  'wedges',
  'foodservice-pack',
];
const CHANNELS: PackagingChannel[] = ['horeca', 'retail', 'distribution', 'export'];

export function AdminCatalogPanel({ products, onSaveProduct }: AdminCatalogPanelProps) {
  const [editing, setEditing] = useState<ProductItem | null>(null);
  const [saving, setSaving] = useState(false);

  const startNewProduct = () => {
    const id = `prod-custom-${Date.now()}`;
    setEditing({
      id,
      slug: `new-product-${Date.now().toString().slice(-4)}`,
      family: 'frozen-potato',
      cutType: 'straight-cut',
      status: 'draft',
      approvalStatus: 'staging_concept',
      name: { en: '', ar: '' },
      summary: { en: '', ar: '' },
      description: { en: '', ar: '' },
      imageUrl: '/images/product-straight-cut.jpg',
      imageAlt: { en: 'Frozen potato product visual', ar: 'صورة منتج بطاطس مجمدة' },
      gallery: [],
      channels: ['horeca', 'export'],
      packagingNote: {
        en: 'Packaging specifications confirmed upon commercial inquiry.',
        ar: 'يتم تأكيد مواصفات التغليف عند الطلب التجاري.',
      },
      specifications: [],
      variants: [],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.en.trim() || !editing.slug.trim()) return;
    setSaving(true);
    try {
      await onSaveProduct({
        ...editing,
        slug: editing.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, '-'),
        updatedAt: new Date().toISOString(),
      });
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const toggleChannel = (ch: PackagingChannel) => {
    if (!editing) return;
    const exists = editing.channels.includes(ch);
    const next = exists
      ? editing.channels.filter((c) => c !== ch)
      : [...editing.channels, ch];
    if (next.length === 0) return;
    setEditing({ ...editing, channels: next });
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#454955]/12 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl text-[#454955]">
              Bilingual Catalog Manager ({products.length})
            </h2>
            <p className="text-xs text-[#454955]/70 mt-1">
              Publish status and approval flags control visibility in Staging vs Production mode.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewProduct}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
          >
            <PlusCircle className="w-4 h-4 stroke-[2]" />
            <span>New Product Entry</span>
          </button>
        </div>

        {editing && (
          <form
            onSubmit={handleSave}
            className="bg-[#F3EFF5]/70 border border-[#3F7D20]/25 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#454955]">
                Editing: {editing.name.en || 'New Product'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-xs font-medium text-[#454955]/70 hover:text-[#454955]"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">Slug</label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">Cut Type</label>
                <select
                  value={editing.cutType}
                  onChange={(e) =>
                    setEditing({ ...editing, cutType: e.target.value as ProductCutType })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                >
                  {CUT_TYPES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  Publish Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as PublishStatus })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                >
                  <option value="draft">draft</option>
                  <option value="review">review</option>
                  <option value="published">published</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  Approval Status
                </label>
                <select
                  value={editing.approvalStatus}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      approvalStatus: e.target.value as ApprovalStatus,
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                >
                  <option value="staging_concept">staging_concept</option>
                  <option value="verified">verified</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  Primary Visual
                </label>
                <select
                  value={editing.imageUrl}
                  onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                >
                  {ASSET_MANIFEST.filter((a) => a.path.startsWith('/images/')).map((asset) => (
                    <option key={asset.id} value={asset.path}>
                      {asset.path.replace('/images/', '')}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  English Name
                </label>
                <input
                  type="text"
                  required
                  value={editing.name.en}
                  onChange={(e) =>
                    setEditing({ ...editing, name: { ...editing.name, en: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  Arabic Name
                </label>
                <input
                  type="text"
                  dir="rtl"
                  required
                  value={editing.name.ar}
                  onChange={(e) =>
                    setEditing({ ...editing, name: { ...editing.name, ar: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  English Summary
                </label>
                <textarea
                  rows={2}
                  value={editing.summary.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      summary: { ...editing.summary, en: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#454955]/75 block mb-1">
                  Arabic Summary
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={editing.summary.ar}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      summary: { ...editing.summary, ar: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-[#454955]/75">Channels:</span>
              {CHANNELS.map((ch) => {
                const checked = editing.channels.includes(ch);
                return (
                  <label key={ch} className="inline-flex items-center gap-1.5 text-xs">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChannel(ch)}
                      className="accent-[#3F7D20]"
                    />
                    <span className="capitalize">{ch}</span>
                  </label>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold"
              >
                <Save className="w-4 h-4 stroke-[2]" />
                <span>{saving ? 'Saving...' : 'Save via RBAC API'}</span>
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#454955]/10 text-xs text-[#454955]/65">
                <th className="py-2.5 pr-4 font-semibold">Product (EN / AR)</th>
                <th className="py-2.5 pr-4 font-semibold">Cut</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
                <th className="py-2.5 pr-4 font-semibold">Approval</th>
                <th className="py-2.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#454955]/10">
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-[#454955]">{prod.name.en}</div>
                    <div className="text-xs text-[#454955]/70" dir="rtl">
                      {prod.name.ar}
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#454955]/80">{prod.cutType}</td>
                  <td className="py-3 pr-4 text-xs font-medium text-[#454955]">{prod.status}</td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#3F7D20]">
                    {prod.approvalStatus}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setEditing(prod)}
                      className="text-xs font-semibold text-[#3F7D20] hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-[#454955]/12 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-[#3F7D20] stroke-[1.75]" />
          <h2 className="font-editorial text-2xl text-[#454955]">
            Media &amp; Asset Approval Manifest ({ASSET_MANIFEST.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#454955]/10 text-[#454955]/65">
                <th className="py-2 pr-4 font-semibold">Asset Path</th>
                <th className="py-2 pr-4 font-semibold">Dimensions</th>
                <th className="py-2 pr-4 font-semibold">Source</th>
                <th className="py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#454955]/10">
              {ASSET_MANIFEST.map((asset) => (
                <tr key={asset.id}>
                  <td className="py-2.5 pr-4 font-mono text-[#454955]">{asset.path}</td>
                  <td className="py-2.5 pr-4 text-[#454955]/75">{asset.intendedDimensions}</td>
                  <td className="py-2.5 pr-4 text-[#454955]/75">{asset.source}</td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#3F7D20]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {asset.approvalStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
