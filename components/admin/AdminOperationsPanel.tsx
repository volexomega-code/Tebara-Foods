'use client';

import React, { useEffect, useState } from 'react';
import { RefreshCw, Save, ShieldCheck, UserPlus } from 'lucide-react';
import type {
  AuditLogEntry,
  SiteSettings,
  StaffRole,
  StaffUser,
  SyncJobRecord,
} from '@/lib/types';

interface OdooStatusResponse {
  enabled: boolean;
  mode: string;
  version: string;
  baseUrlConfigured: boolean;
  databaseConfigured: boolean;
  apiKeyConfigured: boolean;
  allowedHostsCount: number;
  endpointPolicyOk: boolean;
  endpointPolicyMessage: string;
  blockers: string[];
  syncJobs?: SyncJobRecord[];
}

interface AdminOperationsPanelProps {
  section: 'settings' | 'staff' | 'integrations' | 'audit';
  settings: SiteSettings;
  staffUsers: StaffUser[];
  auditLogs: AuditLogEntry[];
  getBearerHeaders: () => Promise<Record<string, string>>;
  onSaveSettings: (next: SiteSettings) => Promise<void>;
  onInviteStaff: (email: string, displayName: string, role: StaffRole) => Promise<void>;
  onToggleStaffActive: (staff: StaffUser) => Promise<void>;
}

export function AdminOperationsPanel({
  section,
  settings,
  staffUsers,
  auditLogs,
  getBearerHeaders,
  onSaveSettings,
  onInviteStaff,
  onToggleStaffActive,
}: AdminOperationsPanelProps) {
  const [formSettings, setFormSettings] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<StaffRole>('sales');
  const [inviting, setInviting] = useState(false);

  const [odooStatus, setOdooStatus] = useState<OdooStatusResponse | null>(null);
  const [dryRunResult, setDryRunResult] = useState<string>('');
  const [testingOdoo, setTestingOdoo] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFormSettings(settings);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [settings]);

  useEffect(() => {
    if (section !== 'integrations') return;
    let active = true;
    getBearerHeaders()
      .then((headers) => fetch('/api/admin/integrations/odoo', { headers }))
      .then((res) => res.json())
      .then((data: OdooStatusResponse) => {
        if (active) setOdooStatus(data);
      })
      .catch(() => {
        if (active) setOdooStatus(null);
      });
    return () => {
      active = false;
    };
  }, [section, getBearerHeaders]);

  if (section === 'settings') {
    const handleSettingsSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setSavingSettings(true);
      try {
        await onSaveSettings(formSettings);
      } finally {
        setSavingSettings(false);
      }
    };

    return (
      <form
        onSubmit={handleSettingsSubmit}
        className="bg-white border border-[#454955]/12 p-6 space-y-6"
      >
        <div>
          <h2 className="font-editorial text-2xl text-[#454955]">
            Verified Corporate Settings &amp; Feature Flags
          </h2>
          <p className="text-xs text-[#454955]/70 mt-1">
            Only populate contact fields after formal verification by Tebara Foods management. Leave
            blank to prevent unverified placeholders from appearing publicly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">Site Mode</label>
            <select
              value={formSettings.siteMode}
              onChange={(e) =>
                setFormSettings({
                  ...formSettings,
                  siteMode: e.target.value as 'staging' | 'production',
                })
              }
              className="w-full px-3 py-2 text-sm border border-[#454955]/20 bg-white"
            >
              <option value="staging">staging (noindex + concept labels)</option>
              <option value="production">production (verified SKUs only)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified Corporate Email
            </label>
            <input
              type="email"
              value={formSettings.verifiedEmail}
              onChange={(e) => setFormSettings({ ...formSettings, verifiedEmail: e.target.value })}
              placeholder="Leave blank until officially verified"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified Telephone (Primary Sales)
            </label>
            <input
              type="text"
              value={formSettings.verifiedPhone}
              onChange={(e) => setFormSettings({ ...formSettings, verifiedPhone: e.target.value })}
              placeholder="+20 10 1366 7223"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified Telephone (Secondary Sales)
            </label>
            <input
              type="text"
              value={formSettings.verifiedPhoneSecondary ?? ''}
              onChange={(e) =>
                setFormSettings({ ...formSettings, verifiedPhoneSecondary: e.target.value })
              }
              placeholder="+20 15 1567 8675"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified HR / Careers Email
            </label>
            <input
              type="email"
              value={formSettings.verifiedHrEmail ?? ''}
              onChange={(e) =>
                setFormSettings({ ...formSettings, verifiedHrEmail: e.target.value })
              }
              placeholder="HR@tebarafoods.com"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified WhatsApp
            </label>
            <input
              type="text"
              value={formSettings.verifiedWhatsapp}
              onChange={(e) =>
                setFormSettings({ ...formSettings, verifiedWhatsapp: e.target.value })
              }
              placeholder="Leave blank until officially verified"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified Address (English)
            </label>
            <input
              type="text"
              value={formSettings.verifiedAddressEn}
              onChange={(e) =>
                setFormSettings({ ...formSettings, verifiedAddressEn: e.target.value })
              }
              placeholder="Leave blank until officially verified"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#454955]/75 block mb-1">
              Verified Address (Arabic)
            </label>
            <input
              type="text"
              dir="rtl"
              value={formSettings.verifiedAddressAr}
              onChange={(e) =>
                setFormSettings({ ...formSettings, verifiedAddressAr: e.target.value })
              }
              placeholder="يُترك فارغاً حتى الاعتماد الرسمي"
              className="w-full px-3 py-2 text-sm border border-[#454955]/20"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#454955]/10">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#454955]/70">
            Optional Commercial Pathways (Disabled Until Verified)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {(
              [
                ['privateLabelEnabled', 'Private Label'],
                ['tollProcessingEnabled', 'Toll Processing'],
                ['coldStorageEnabled', 'Cold Storage'],
                ['careersEnabled', 'Careers'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-2 border border-[#454955]/15 px-3.5 py-2.5"
              >
                <input
                  type="checkbox"
                  checked={formSettings[key]}
                  onChange={(e) => setFormSettings({ ...formSettings, [key]: e.target.checked })}
                  className="accent-[#3F7D20]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold"
          >
            <Save className="w-4 h-4 stroke-[2]" />
            <span>{savingSettings ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    );
  }

  if (section === 'staff') {
    const handleInviteSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!inviteEmail.trim()) return;
      setInviting(true);
      try {
        await onInviteStaff(inviteEmail.trim().toLowerCase(), inviteName.trim(), inviteRole);
        setInviteEmail('');
        setInviteName('');
      } finally {
        setInviting(false);
      }
    };

    return (
      <div className="space-y-6">
        <form
          onSubmit={handleInviteSubmit}
          className="bg-white border border-[#454955]/12 p-6 space-y-4"
        >
          <h2 className="font-editorial text-2xl text-[#454955]">
            Invite Authorized Staff Member
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="email"
              required
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="staff@tebarafoods.com"
              className="px-3 py-2 text-sm border border-[#454955]/20"
            />
            <input
              type="text"
              required
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              placeholder="Full Name"
              className="px-3 py-2 text-sm border border-[#454955]/20"
            />
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as StaffRole)}
              className="px-3 py-2 text-sm border border-[#454955]/20 bg-white"
            >
              <option value="sales">sales (Inquiries + CSV)</option>
              <option value="editor">editor (Catalog only)</option>
              <option value="admin">admin (Full RBAC)</option>
            </select>
            <button
              type="submit"
              disabled={inviting}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold"
            >
              <UserPlus className="w-4 h-4 stroke-[2]" />
              <span>{inviting ? 'Inviting...' : 'Add Staff'}</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-[#454955]/12 p-6">
          <h3 className="text-sm font-semibold text-[#454955] mb-4">
            Staff Directory ({staffUsers.length})
          </h3>
          {staffUsers.length === 0 ? (
            <p className="text-sm text-[#454955]/70">No staff entries returned yet.</p>
          ) : (
            <div className="divide-y divide-[#454955]/10">
              {staffUsers.map((st) => (
                <div key={st.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#454955]">
                      {st.displayName || st.email}
                    </p>
                    <p className="text-xs text-[#454955]/70">
                      {st.email} · role: <strong className="uppercase">{st.role}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleStaffActive(st)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#454955]/20 hover:bg-[#F3EFF5]"
                  >
                    {st.active ? 'Active (Deactivate)' : 'Inactive (Activate)'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'integrations') {
    const runDryTest = async () => {
      setTestingOdoo(true);
      setDryRunResult('');
      try {
        const headers = await getBearerHeaders();
        const res = await fetch('/api/admin/integrations/odoo', {
          method: 'POST',
          headers,
          body: JSON.stringify({ action: 'dry_run_test_double' }),
        });
        const data = await res.json();
        setDryRunResult(JSON.stringify(data, null, 2));
      } catch (err) {
        setDryRunResult(err instanceof Error ? err.message : 'Dry run failed.');
      } finally {
        setTestingOdoo(false);
      }
    };

    const runSyncJob = async (jobId: string) => {
      setTestingOdoo(true);
      try {
        const headers = await getBearerHeaders();
        const res = await fetch('/api/admin/integrations/odoo', {
          method: 'POST',
          headers,
          body: JSON.stringify({ action: 'run_job', jobId }),
        });
        const data = await res.json();
        setDryRunResult(JSON.stringify(data, null, 2));
        const reloadRes = await fetch('/api/admin/integrations/odoo', { headers });
        const reloadData = (await reloadRes.json()) as OdooStatusResponse;
        setOdooStatus(reloadData);
      } finally {
        setTestingOdoo(false);
      }
    };

    return (
      <div className="bg-white border border-[#454955]/12 p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
              <ShieldCheck className="w-4 h-4 stroke-[1.75]" />
              <span>RBAC Server-Only Integration Boundary</span>
            </div>
            <h2 className="font-editorial text-2xl text-[#454955] mt-1">
              Odoo ERP Readiness Console (Disabled by Default)
            </h2>
            <p className="text-xs text-[#454955]/75 mt-1 max-w-2xl">
              Odoo credentials are never stored in browser state or public env vars. Live ERP sync
              remains disabled until ODOO_ENABLED=true, ODOO_ALLOWED_HOSTS, and server secrets are
              configured.
            </p>
          </div>
          <button
            type="button"
            disabled={testingOdoo}
            onClick={runDryTest}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-50 text-white text-sm font-semibold"
          >
            <RefreshCw className={`w-4 h-4 ${testingOdoo ? 'animate-spin' : ''}`} />
            <span>Run Dry-Run Test Double</span>
          </button>
        </div>

        {odooStatus && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-[#F3EFF5]/70 p-4">
              <span className="text-xs text-[#454955]/65 block">Status / Mode</span>
              <span className="font-semibold text-[#454955]">
                {odooStatus.enabled ? 'ENABLED' : 'DISABLED'} · {odooStatus.mode}
              </span>
            </div>
            <div className="bg-[#F3EFF5]/70 p-4">
              <span className="text-xs text-[#454955]/65 block">Protocol Target</span>
              <span className="font-semibold text-[#454955]">{odooStatus.version}</span>
            </div>
            <div className="bg-[#F3EFF5]/70 p-4">
              <span className="text-xs text-[#454955]/65 block">SSRF Allowlist Policy</span>
              <span className="font-semibold text-[#454955]">{odooStatus.endpointPolicyMessage}</span>
            </div>
          </div>
        )}

        {odooStatus && odooStatus.blockers.length > 0 && (
          <div className="border border-[#454955]/15 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase text-[#454955]/70">
              Production Activation Checklist
            </h3>
            <ul className="list-disc pl-5 text-xs text-[#454955]/80 space-y-1">
              {odooStatus.blockers.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        {odooStatus?.syncJobs && odooStatus.syncJobs.length > 0 && (
          <div className="border border-[#454955]/15 p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase text-[#454955]/70">
              Coupled Inquiry Sync Jobs ({odooStatus.syncJobs.length})
            </h3>
            <div className="divide-y divide-[#454955]/10">
              {odooStatus.syncJobs.map((job) => (
                <div key={job.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-[#3F7D20]">
                      {job.inquiryReference}
                    </span>
                    <span className="ms-2 text-[#454955]/75">
                      status: <strong>{job.status}</strong> · {job.lastMessage}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={testingOdoo}
                    onClick={() => void runSyncJob(job.id)}
                    className="px-3 py-1 rounded-full border border-[#3F7D20] text-[#3F7D20] font-semibold hover:bg-[#F3EFF5]"
                  >
                    Evaluate Job
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {dryRunResult && (
          <pre className="bg-[#454955] text-white p-4 text-xs overflow-x-auto">{dryRunResult}</pre>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#454955]/12 p-6 space-y-4">
      <h2 className="font-editorial text-2xl text-[#454955]">
        Immutable Audit Log ({auditLogs.length})
      </h2>
      {auditLogs.length === 0 ? (
        <p className="text-sm text-[#454955]/70">No audit entries recorded yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#454955]/10 text-[#454955]/65">
                <th className="py-2 pr-4 font-semibold">Timestamp</th>
                <th className="py-2 pr-4 font-semibold">Actor</th>
                <th className="py-2 pr-4 font-semibold">Action</th>
                <th className="py-2 font-semibold">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#454955]/10">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-2.5 pr-4 font-mono text-[#454955]/75">
                    {log.createdAt.slice(0, 19).replace('T', ' ')}
                  </td>
                  <td className="py-2.5 pr-4 font-medium text-[#454955]">
                    {log.actorEmail} ({log.actorRole})
                  </td>
                  <td className="py-2.5 pr-4 font-semibold text-[#3F7D20]">{log.action}</td>
                  <td className="py-2.5 text-[#454955]/80">{log.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
