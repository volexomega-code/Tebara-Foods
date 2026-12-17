'use client';

import React, { useMemo, useState } from 'react';
import { Download, MessageSquarePlus, Search } from 'lucide-react';
import { exportInquiriesToCsv, INQUIRY_STATUSES } from '@/lib/domain';
import type { InquiryRecord, InquiryStatus, OutboxRecord, SyncJobRecord } from '@/lib/types';

interface AdminInquiriesPanelProps {
  inquiries: InquiryRecord[];
  outbox: OutboxRecord[];
  syncJobs: SyncJobRecord[];
  canExportCsv: boolean;
  onUpdateInquiry: (
    id: string,
    patch: { status?: InquiryStatus; assignedTo?: string }
  ) => Promise<void>;
  onAddNote: (id: string, noteText: string) => Promise<void>;
}

export function AdminInquiriesPanel({
  inquiries,
  outbox,
  syncJobs,
  canExportCsv,
  onUpdateInquiry,
  onAddNote,
}: AdminInquiriesPanelProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [assigneeDraft, setAssigneeDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (statusFilter !== 'ALL' && inq.status !== statusFilter) return false;
      if (!q) return true;
      const hay = [
        inq.reference,
        inq.company,
        inq.fullName,
        inq.businessEmail,
        inq.country,
        inq.inquiryType,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [inquiries, search, statusFilter]);

  const activeInquiry = useMemo(
    () => filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  );

  const activeOutbox = useMemo(
    () => (activeInquiry ? outbox.filter((o) => o.inquiryId === activeInquiry.id) : []),
    [outbox, activeInquiry]
  );

  const activeSyncJobs = useMemo(
    () => (activeInquiry ? syncJobs.filter((j) => j.inquiryId === activeInquiry.id) : []),
    [syncJobs, activeInquiry]
  );

  const handleExport = () => {
    const csv = exportInquiriesToCsv(filtered);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tebara-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = async (nextStatus: InquiryStatus) => {
    if (!activeInquiry) return;
    setSaving(true);
    try {
      await onUpdateInquiry(activeInquiry.id, { status: nextStatus });
    } finally {
      setSaving(false);
    }
  };

  const handleAssignSave = async () => {
    if (!activeInquiry) return;
    setSaving(true);
    try {
      await onUpdateInquiry(activeInquiry.id, { assignedTo: assigneeDraft.trim() });
    } finally {
      setSaving(false);
    }
  };

  const handleNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInquiry || !noteDraft.trim()) return;
    setSaving(true);
    try {
      await onAddNote(activeInquiry.id, noteDraft.trim());
      setNoteDraft('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 border border-[#454955]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-[#454955]/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref, company, buyer, country..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#454955]/20 focus:outline-none focus:border-[#3F7D20]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter inquiries by status"
            className="px-3 py-2 text-sm border border-[#454955]/20 bg-white focus:outline-none focus:border-[#3F7D20]"
          >
            <option value="ALL">All statuses ({inquiries.length})</option>
            {INQUIRY_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {canExportCsv && (
          <button
            type="button"
            onClick={handleExport}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4 stroke-[2]" />
            <span>Export Safe CSV ({filtered.length})</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-[#454955]/12 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#454955]/10 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#454955]">
              B2B Inquiry Queue ({filtered.length})
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#454955]/70">
              No inquiries match the current filters.
            </div>
          ) : (
            <ul className="divide-y divide-[#454955]/10 max-h-[600px] overflow-y-auto">
              {filtered.map((inq) => {
                const isSelected = activeInquiry?.id === inq.id;
                return (
                  <li key={inq.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(inq.id);
                        setAssigneeDraft(inq.assignedTo || '');
                      }}
                      className={`w-full text-left px-5 py-4 transition-colors ${
                        isSelected ? 'bg-[#F3EFF5]' : 'hover:bg-[#F3EFF5]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-[#3F7D20]">
                          {inq.reference}
                        </span>
                        <span className="text-xs font-semibold text-[#454955]">{inq.status}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#454955] mt-1">{inq.company}</p>
                      <p className="text-xs text-[#454955]/75 mt-0.5">
                        {inq.fullName} · {inq.country} · {inq.inquiryType.replace(/_/g, ' ')}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-[#454955]/12 p-6">
          {!activeInquiry ? (
            <div className="py-12 text-center text-sm text-[#454955]/70">
              Select an inquiry from the queue to review commercial details and update CRM status.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#454955]/10">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#3F7D20]">
                    {activeInquiry.reference}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#454955] mt-0.5">
                    {activeInquiry.company}
                  </h3>
                  <p className="text-sm text-[#454955]/75">
                    {activeInquiry.fullName} · {activeInquiry.businessEmail}
                    {activeInquiry.phone ? ` · ${activeInquiry.phone}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="crm-status-select" className="text-xs font-medium text-[#454955]/70">
                    Stage:
                  </label>
                  <select
                    id="crm-status-select"
                    value={activeInquiry.status}
                    disabled={saving}
                    onChange={(e) => handleStatusChange(e.target.value as InquiryStatus)}
                    className="px-3 py-1.5 text-sm font-semibold border border-[#3F7D20]/40 bg-white text-[#454955]"
                  >
                    {INQUIRY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-[#F3EFF5]/70 p-3.5">
                  <span className="text-xs text-[#454955]/65 block">Destination Market</span>
                  <span className="font-medium text-[#454955]">{activeInquiry.country}</span>
                </div>
                <div className="bg-[#F3EFF5]/70 p-3.5">
                  <span className="text-xs text-[#454955]/65 block">Inquiry Type</span>
                  <span className="font-medium text-[#454955]">
                    {activeInquiry.inquiryType.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="bg-[#F3EFF5]/70 p-3.5">
                  <span className="text-xs text-[#454955]/65 block">Estimated Volume</span>
                  <span className="font-medium text-[#454955]">
                    {activeInquiry.estimatedVolume || 'Not specified'}
                  </span>
                </div>
                <div className="bg-[#F3EFF5]/70 p-3.5">
                  <span className="text-xs text-[#454955]/65 block">Packaging &amp; Frequency</span>
                  <span className="font-medium text-[#454955]">
                    {[activeInquiry.packagingPreference, activeInquiry.orderFrequency]
                      .filter(Boolean)
                      .join(' · ') || 'Not specified'}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#454955]/65">
                  Commercial Requirements
                </h4>
                <p className="text-sm text-[#454955] bg-[#F3EFF5]/50 p-4 leading-relaxed whitespace-pre-wrap">
                  {activeInquiry.requirements}
                </p>
              </div>

              {activeInquiry.items.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#454955]/65">
                    Shortlisted SKUs ({activeInquiry.items.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeInquiry.items.map((item, idx) => (
                      <span
                        key={`${item.productId}-${idx}`}
                        className="text-xs px-3 py-1.5 bg-[#72B01D]/15 text-[#3F7D20] font-medium"
                      >
                        {item.productSlug} × {item.quantity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-[#454955]/10 flex flex-col sm:flex-row sm:items-end gap-3">
                <div className="flex-1">
                  <label htmlFor="crm-assignee" className="text-xs font-medium text-[#454955]/70 block mb-1">
                    Assigned Owner (Email or Name)
                  </label>
                  <input
                    id="crm-assignee"
                    type="text"
                    value={assigneeDraft || activeInquiry.assignedTo || ''}
                    onChange={(e) => setAssigneeDraft(e.target.value)}
                    placeholder="sales@tebarafoods.com"
                    className="w-full px-3 py-2 text-sm border border-[#454955]/20 focus:outline-none focus:border-[#3F7D20]"
                  />
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleAssignSave}
                  className="px-5 py-2 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
                >
                  Save Owner
                </button>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#454955]/10">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#454955]/65">
                  Delivery Outbox &amp; Odoo Sync Jobs
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {activeOutbox.map((rec) => (
                    <div
                      key={rec.id}
                      className="border border-[#454955]/15 px-3 py-2 flex items-center justify-between"
                    >
                      <span className="font-medium text-[#454955]">Outbox · {rec.channel}</span>
                      <span className="font-semibold text-[#3F7D20]">{rec.status}</span>
                    </div>
                  ))}
                  {activeSyncJobs.map((job) => (
                    <div
                      key={job.id}
                      className="border border-[#454955]/15 px-3 py-2 flex items-center justify-between"
                    >
                      <span className="font-medium text-[#454955]">Sync · {job.target}</span>
                      <span className="font-semibold text-[#3F7D20]">{job.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#454955]/10">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#454955]/65">
                  Internal Notes ({activeInquiry.notes.length})
                </h4>
                {activeInquiry.notes.length > 0 && (
                  <ul className="space-y-2">
                    {activeInquiry.notes.map((n) => (
                      <li key={n.id} className="bg-[#F3EFF5]/60 p-3 text-xs space-y-1">
                        <div className="flex items-center justify-between text-[#454955]/65">
                          <span className="font-semibold text-[#454955]">{n.authorEmail}</span>
                          <span>{n.createdAt.slice(0, 16).replace('T', ' ')}</span>
                        </div>
                        <p className="text-[#454955] leading-relaxed">{n.text}</p>
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={handleNoteSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Add commercial follow-up note..."
                    className="flex-1 px-3 py-2 text-sm border border-[#454955]/20 focus:outline-none focus:border-[#3F7D20]"
                  />
                  <button
                    type="submit"
                    disabled={saving || !noteDraft.trim()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageSquarePlus className="w-4 h-4 stroke-[2]" />
                    <span>Add Note</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
