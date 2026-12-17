'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ClipboardList,
  Database,
  History,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  RefreshCw,
  Settings,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { auth, logOut, signInWithGoogle, testFirestoreConnection } from '@/lib/firebase';
import { canRolePerform } from '@/lib/domain';
import { BRAND_LOGO_PATH, DEFAULT_SITE_SETTINGS, SEED_PRODUCTS } from '@/lib/seed-data';
import { AdminInquiriesPanel } from '@/components/admin/AdminInquiriesPanel';
import { AdminCatalogPanel } from '@/components/admin/AdminCatalogPanel';
import { AdminOperationsPanel } from '@/components/admin/AdminOperationsPanel';
import type {
  AuditLogEntry,
  InquiryRecord,
  InquiryStatus,
  OutboxRecord,
  ProductItem,
  SiteSettings,
  StaffRole,
  StaffSessionContext,
  StaffUser,
  SyncJobRecord,
} from '@/lib/types';

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'catalog'
  | 'settings'
  | 'staff'
  | 'integrations'
  | 'audit';

export function AdminPortalClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [session, setSession] = useState<StaffSessionContext | null>(null);
  const [loadingSession, setLoadingSession] = useState(false);
  const [claimingBootstrap, setClaimingBootstrap] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const [staffUsers, setStaffUsers] = useState<StaffUser[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [outbox, setOutbox] = useState<OutboxRecord[]>([]);
  const [syncJobs, setSyncJobs] = useState<SyncJobRecord[]>([]);
  const [products, setProducts] = useState<ProductItem[]>(SEED_PRODUCTS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [statusMessage, setStatusMessage] = useState('');

  const getBearerHeaders = useCallback(async (): Promise<Record<string, string>> => {
    if (!auth.currentUser) throw new Error('Not authenticated');
    const idToken = await auth.currentUser.getIdToken();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    };
  }, []);

  const loadWorkspaceData = useCallback(
    async (role: StaffRole) => {
      const headers = await getBearerHeaders();
      const tasks: Array<Promise<void>> = [];

      if (canRolePerform(role, 'manage_inquiries')) {
        tasks.push(
          fetch('/api/admin/inquiries', { headers })
            .then((r) => r.json())
            .then((data) => {
              if (data.ok) {
                setInquiries(data.inquiries ?? []);
                setOutbox(data.outbox ?? []);
                setSyncJobs(data.syncJobs ?? []);
                setAuditLogs(data.auditLogs ?? []);
              }
            })
        );
      }

      if (canRolePerform(role, 'manage_catalog')) {
        tasks.push(
          fetch('/api/admin/catalog', { headers })
            .then((r) => r.json())
            .then((data) => {
              if (data.ok && Array.isArray(data.products)) {
                setProducts(data.products);
              }
            })
        );
      }

      if (canRolePerform(role, 'manage_settings')) {
        tasks.push(
          fetch('/api/admin/settings', { headers })
            .then((r) => r.json())
            .then((data) => {
              if (data.ok && data.settings) {
                setSettings(data.settings);
              }
            })
        );
      }

      if (canRolePerform(role, 'manage_staff')) {
        tasks.push(
          fetch('/api/admin/staff', { headers })
            .then((r) => r.json())
            .then((data) => {
              if (data.ok && Array.isArray(data.staffUsers)) {
                setStaffUsers(data.staffUsers);
              }
            })
        );
      }

      await Promise.all(tasks);
    },
    [getBearerHeaders]
  );

  const refreshSession = useCallback(
    async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        setSession(null);
        setInquiries([]);
        setOutbox([]);
        setSyncJobs([]);
        setStaffUsers([]);
        setAuditLogs([]);
        return;
      }

      setLoadingSession(true);
      try {
        const token = await firebaseUser.getIdToken();
        const res = await fetch('/api/admin/session', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = (await res.json()) as { ok?: boolean; session?: StaffSessionContext };
        if (res.ok && data.session) {
          setSession(data.session);
          if (data.session.role) {
            await loadWorkspaceData(data.session.role);
          }
        } else {
          setSession(null);
        }
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Unable to verify staff session.');
      } finally {
        setLoadingSession(false);
      }
    },
    [loadWorkspaceData]
  );

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      void refreshSession(firebaseUser);
    });
    return () => unsub();
  }, [refreshSession]);

  const effectiveRole: StaffRole | null = session?.role ?? null;

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in could not be completed.');
    }
  };

  const handleClaimBootstrap = async () => {
    if (!user) return;
    setClaimingBootstrap(true);
    setAuthError('');
    try {
      const headers = await getBearerHeaders();
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers,
        body: JSON.stringify({ displayName: user.displayName || user.email || 'Admin Owner' }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || 'Could not claim initial owner access.');
        return;
      }
      setStatusMessage('Initial workspace ownership verified and activated.');
      await refreshSession(user);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Bootstrap request failed.');
    } finally {
      setClaimingBootstrap(false);
    }
  };

  const handleUpdateInquiry = async (
    id: string,
    patch: { status?: InquiryStatus; assignedTo?: string }
  ) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ id, ...patch }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to update inquiry.');
      return;
    }
    setStatusMessage('Inquiry updated.');
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  const handleAddNote = async (id: string, noteText: string) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ id, noteText }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to save internal note.');
      return;
    }
    setStatusMessage('Note saved.');
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  const handleSaveProduct = async (product: ProductItem) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/catalog', {
      method: 'POST',
      headers,
      body: JSON.stringify(product),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to save product.');
      return;
    }
    setStatusMessage(`Saved product "${product.name.en}" and revalidated public catalog.`);
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  const handleSaveSettings = async (next: SiteSettings) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers,
      body: JSON.stringify(next),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to save site settings.');
      return;
    }
    setStatusMessage('Verified site settings updated and public pages revalidated.');
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  const handleInviteStaff = async (email: string, displayName: string, role: StaffRole) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/staff', {
      method: 'POST',
      headers,
      body: JSON.stringify({ email, displayName, role }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to invite staff member.');
      return;
    }
    setStatusMessage(`Invited ${email} (${role}).`);
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  const handleToggleStaffActive = async (staff: StaffUser) => {
    const headers = await getBearerHeaders();
    const res = await fetch('/api/admin/staff', {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ id: staff.id, active: !staff.active }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setStatusMessage(data.error || 'Failed to update staff status.');
      return;
    }
    setStatusMessage(`Updated ${staff.email} active status.`);
    if (effectiveRole) await loadWorkspaceData(effectiveRole);
  };

  if (!authReady || (user && loadingSession && !session)) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-sm text-[#454955]/70">Verifying staff session...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white border border-[#454955]/15 shadow-sm p-8 space-y-6 text-center">
          <div className="flex justify-center">
            <Image
              src={BRAND_LOGO_PATH}
              alt="Tebara Foods"
              width={156}
              height={52}
              referrerPolicy="no-referrer"
              className="w-[144px] h-auto object-contain"
            />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F7D20]">
              <Lock className="w-3.5 h-3.5 stroke-[2]" />
              <span>Invitation-Only Staff Portal</span>
            </div>
            <h1 className="font-editorial text-3xl text-[#454955]">Tebara Foods Operations</h1>
            <p className="text-sm text-[#454955]/75 leading-relaxed">
              Sign in with a verified Google account to manage B2B inquiries, catalog entries, and
              approved corporate settings.
            </p>
          </div>

          {authError && (
            <div className="bg-red-50 border border-red-200 p-3 text-xs text-red-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={handleLogin}
            data-testid="admin-google-signin"
            className="w-full py-3 px-5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
          >
            Sign in with Google
          </button>

          <div className="pt-3 border-t border-[#454955]/10 flex items-center justify-between text-xs text-[#454955]/65">
            <span>Public registration disabled</span>
            <Link href="/en" className="text-[#3F7D20] font-semibold hover:underline">
              Return to website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!effectiveRole) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white border border-[#454955]/15 p-8 text-center space-y-5">
          {session?.bootstrapAvailable ? (
            <>
              <KeyRound className="w-10 h-10 text-[#3F7D20] mx-auto stroke-[1.75]" />
              <h1 className="font-editorial text-2xl text-[#454955]">
                Initial Workspace Bootstrap
              </h1>
              <p className="text-sm text-[#454955]/80 leading-relaxed">
                No primary staff owner has been provisioned yet for this database. Claim one-time
                administrator ownership as <strong>{user.email}</strong>.
              </p>
              {authError && (
                <div className="bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  {authError}
                </div>
              )}
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  disabled={claimingBootstrap}
                  onClick={() => void handleClaimBootstrap()}
                  className="px-5 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-semibold disabled:opacity-50"
                >
                  {claimingBootstrap ? 'Provisioning...' : 'Claim Workspace Ownership'}
                </button>
                <button
                  type="button"
                  onClick={() => void logOut()}
                  className="px-4 py-2.5 rounded-full border border-[#454955]/20 text-sm font-medium text-[#454955]"
                >
                  Sign out
                </button>
              </div>
            </>
          ) : (
            <>
              <ShieldAlert className="w-10 h-10 text-red-600 mx-auto stroke-[1.75]" />
              <h1 className="font-editorial text-2xl text-[#454955]">Access Restricted</h1>
              <p className="text-sm text-[#454955]/80 leading-relaxed">
                The account <strong>{user.email}</strong> is not authorized in the Tebara Foods
                staff directory. Contact an administrator for an invitation.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void logOut()}
                  className="px-5 py-2 rounded-full bg-[#3F7D20] text-white text-sm font-semibold"
                >
                  Sign out
                </button>
                <Link
                  href="/en"
                  className="px-4 py-2 rounded-full border border-[#454955]/20 text-sm font-medium text-[#454955]"
                >
                  Public Site
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  const allNavItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    allowed: boolean;
  }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, allowed: true },
    {
      id: 'inquiries',
      label: `Inquiries (${inquiries.length})`,
      icon: ClipboardList,
      allowed: canRolePerform(effectiveRole, 'manage_inquiries'),
    },
    {
      id: 'catalog',
      label: 'Catalog & Assets',
      icon: Package,
      allowed: canRolePerform(effectiveRole, 'manage_catalog'),
    },
    {
      id: 'settings',
      label: 'Site Settings',
      icon: Settings,
      allowed: canRolePerform(effectiveRole, 'manage_settings'),
    },
    {
      id: 'staff',
      label: 'Staff & Roles',
      icon: Users,
      allowed: canRolePerform(effectiveRole, 'manage_staff'),
    },
    {
      id: 'integrations',
      label: 'Odoo Readiness',
      icon: Database,
      allowed: canRolePerform(effectiveRole, 'manage_integrations'),
    },
    {
      id: 'audit',
      label: 'Audit Logs',
      icon: History,
      allowed: canRolePerform(effectiveRole, 'view_audit_log'),
    },
  ];
  const navItems = allNavItems.filter((item) => item.allowed);

  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;
  const qualifiedCount = inquiries.filter(
    (i) => i.status === 'Qualified' || i.status === 'Quoted'
  ).length;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-[#454955]/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/en">
              <Image
                src={BRAND_LOGO_PATH}
                alt="Tebara Foods"
                width={136}
                height={46}
                referrerPolicy="no-referrer"
                className="w-[124px] h-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs font-semibold text-[#3F7D20]">
              Staff Portal · {effectiveRole.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline text-[#454955]/75">{user.email}</span>
            <button
              type="button"
              onClick={() => void loadWorkspaceData(effectiveRole)}
              className="inline-flex items-center gap-1 text-[#3F7D20] font-semibold hover:underline"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync</span>
            </button>
            <Link href="/en" className="font-semibold text-[#3F7D20] hover:underline">
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void logOut()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#454955]/20 hover:bg-[#F3EFF5] font-medium text-[#454955]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-6">
        <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  active
                    ? 'border-[#3F7D20] text-[#3F7D20] bg-white'
                    : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[1.75]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {statusMessage && (
          <div className="bg-[#72B01D]/15 border border-[#3F7D20]/30 px-4 py-2.5 text-xs font-medium text-[#3F7D20] flex items-center justify-between">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="underline font-semibold"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#454955]/12 p-5">
                <span className="text-xs text-[#454955]/65">Total B2B Inquiries</span>
                <p className="font-editorial text-4xl text-[#454955] mt-1">{inquiries.length}</p>
              </div>
              <div className="bg-white border border-[#454955]/12 p-5">
                <span className="text-xs text-[#454955]/65">New Unassigned Queue</span>
                <p className="font-editorial text-4xl text-[#3F7D20] mt-1">{newInquiriesCount}</p>
              </div>
              <div className="bg-white border border-[#454955]/12 p-5">
                <span className="text-xs text-[#454955]/65">Qualified / Quoted</span>
                <p className="font-editorial text-4xl text-[#454955] mt-1">{qualifiedCount}</p>
              </div>
              <div className="bg-white border border-[#454955]/12 p-5">
                <span className="text-xs text-[#454955]/65">Active Site Mode</span>
                <p className="font-editorial text-3xl text-[#3F7D20] mt-1 capitalize">
                  {settings.siteMode}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#454955]/12 p-6 space-y-3">
              <h2 className="font-editorial text-2xl text-[#454955]">
                Operational Readiness Summary
              </h2>
              <p className="text-sm text-[#454955]/80 leading-relaxed max-w-3xl">
                Public B2B inquiries are atomically persisted server-side with durable idempotency
                locks, outbox notifications, and Odoo sync jobs. Manage pipeline stages in Inquiries,
                promote verified SKUs in Catalog &amp; Assets, and configure verified contacts in Site
                Settings before switching to Production mode.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <AdminInquiriesPanel
            inquiries={inquiries}
            outbox={outbox}
            syncJobs={syncJobs}
            canExportCsv={canRolePerform(effectiveRole, 'export_csv')}
            onUpdateInquiry={handleUpdateInquiry}
            onAddNote={handleAddNote}
          />
        )}

        {activeTab === 'catalog' && (
          <AdminCatalogPanel products={products} onSaveProduct={handleSaveProduct} />
        )}

        {(activeTab === 'settings' ||
          activeTab === 'staff' ||
          activeTab === 'integrations' ||
          activeTab === 'audit') && (
          <AdminOperationsPanel
            section={activeTab}
            settings={settings}
            staffUsers={staffUsers}
            auditLogs={auditLogs}
            getBearerHeaders={getBearerHeaders}
            onSaveSettings={handleSaveSettings}
            onInviteStaff={handleInviteStaff}
            onToggleStaffActive={handleToggleStaffActive}
          />
        )}
      </div>
    </div>
  );
}
