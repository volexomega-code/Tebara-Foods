'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  ClipboardList,
  Database,
  History,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Settings,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  logOut,
  signInWithGoogle,
  testFirestoreConnection,
} from '@/lib/firebase';
import { canRolePerform } from '@/lib/domain';
import { BRAND_LOGO_PATH, DEFAULT_SITE_SETTINGS, SEED_PRODUCTS } from '@/lib/seed-data';
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors';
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
  StaffUser,
} from '@/lib/types';

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'catalog'
  | 'settings'
  | 'staff'
  | 'integrations'
  | 'audit';

function timestampToIso(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    try {
      return (val as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return new Date().toISOString();
    }
  }
  return new Date().toISOString();
}

export function AdminPortalClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const [staffUsers, setStaffUsers] = useState<StaffUser[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [outbox, setOutbox] = useState<OutboxRecord[]>([]);
  const [products, setProducts] = useState<ProductItem[]>(SEED_PRODUCTS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const normalizedEmail = user?.email?.toLowerCase() ?? '';
  const isBootstrappedOwner = Boolean(
    normalizedEmail &&
      normalizedEmail === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() &&
      user?.emailVerified
  );
  const matchedStaff = staffUsers.find(
    (s) => s.email.toLowerCase() === normalizedEmail && s.active
  );
  const effectiveRole: StaffRole | null = isBootstrappedOwner
    ? 'admin'
    : matchedStaff?.role ?? null;

  useEffect(() => {
    if (!user) {
      const resetTimer = window.setTimeout(() => {
        setInquiries([]);
        setOutbox([]);
        setStaffUsers([]);
        setAuditLogs([]);
      }, 0);
      return () => window.clearTimeout(resetTimer);
    }

    const unsubscribers: Array<() => void> = [];

    unsubscribers.push(
      onSnapshot(
        collection(db, 'staffUsers'),
        (snap) => {
          setStaffUsers(
            snap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                uid: String(data.uid ?? ''),
                email: String(data.email ?? ''),
                displayName: String(data.displayName ?? ''),
                role: (data.role as StaffRole) ?? 'sales',
                active: Boolean(data.active),
                invitedBy: String(data.invitedBy ?? ''),
                createdAt: timestampToIso(data.createdAt),
                updatedAt: timestampToIso(data.updatedAt),
              };
            })
          );
        },
        () => {
          setStaffUsers([]);
        }
      )
    );

    if (!effectiveRole) {
      return () => {
        unsubscribers.forEach((u) => u());
      };
    }

    if (canRolePerform(effectiveRole, 'manage_inquiries')) {
      unsubscribers.push(
        onSnapshot(
          query(collection(db, 'inquiries'), orderBy('createdAt', 'desc')),
          (snap) => {
            setInquiries(
              snap.docs.map((d) => {
                const data = d.data();
                return {
                  id: d.id,
                  reference: String(data.reference ?? ''),
                  idempotencyKey: String(data.idempotencyKey ?? ''),
                  locale: data.locale === 'ar' ? 'ar' : 'en',
                  fullName: String(data.fullName ?? ''),
                  company: String(data.company ?? ''),
                  businessEmail: String(data.businessEmail ?? ''),
                  phone: String(data.phone ?? ''),
                  country: String(data.country ?? ''),
                  inquiryType: data.inquiryType ?? 'general_inquiry',
                  estimatedVolume: String(data.estimatedVolume ?? ''),
                  packagingPreference: String(data.packagingPreference ?? ''),
                  orderFrequency: String(data.orderFrequency ?? ''),
                  targetDeliveryDate: String(data.targetDeliveryDate ?? ''),
                  requirements: String(data.requirements ?? ''),
                  privacyAccepted: Boolean(data.privacyAccepted),
                  items: Array.isArray(data.items) ? data.items : [],
                  status: (data.status as InquiryStatus) ?? 'New',
                  assignedTo: String(data.assignedTo ?? ''),
                  notes: Array.isArray(data.notes) ? data.notes : [],
                  createdAt: timestampToIso(data.createdAt),
                  updatedAt: timestampToIso(data.updatedAt),
                };
              })
            );
          },
          (err) => {
            console.error('Inquiries subscription error:', err.message);
          }
        )
      );

      unsubscribers.push(
        onSnapshot(
          collection(db, 'outbox'),
          (snap) => {
            setOutbox(
              snap.docs.map((d) => {
                const data = d.data();
                return {
                  id: d.id,
                  inquiryId: String(data.inquiryId ?? ''),
                  inquiryReference: String(data.inquiryReference ?? ''),
                  channel: data.channel === 'odoo_crm' ? 'odoo_crm' : 'email',
                  status: data.status ?? 'pending',
                  attempts: Number(data.attempts ?? 0),
                  lastError: String(data.lastError ?? ''),
                  createdAt: timestampToIso(data.createdAt),
                  updatedAt: timestampToIso(data.updatedAt),
                };
              })
            );
          },
          () => {
            setOutbox([]);
          }
        )
      );
    }

    if (canRolePerform(effectiveRole, 'manage_catalog')) {
      unsubscribers.push(
        onSnapshot(
          collection(db, 'products'),
          (snap) => {
            if (snap.empty) {
              setProducts(SEED_PRODUCTS);
              return;
            }
            setProducts(
              snap.docs.map((d) => ({
                ...(d.data() as ProductItem),
                id: d.id,
                updatedAt: timestampToIso(d.data().updatedAt),
              }))
            );
          },
          () => {
            setProducts(SEED_PRODUCTS);
          }
        )
      );
    }

    unsubscribers.push(
      onSnapshot(
        doc(db, 'siteSettings', 'main'),
        (snap) => {
          if (snap.exists()) {
            setSettings({
              ...DEFAULT_SITE_SETTINGS,
              ...(snap.data() as Partial<SiteSettings>),
              updatedAt: timestampToIso(snap.data().updatedAt),
            });
          }
        },
        () => {
          setSettings(DEFAULT_SITE_SETTINGS);
        }
      )
    );

    if (canRolePerform(effectiveRole, 'view_audit_log')) {
      unsubscribers.push(
        onSnapshot(
          query(collection(db, 'auditLogs'), orderBy('createdAt', 'desc')),
          (snap) => {
            setAuditLogs(
              snap.docs.map((d) => {
                const data = d.data();
                return {
                  id: d.id,
                  actorEmail: String(data.actorEmail ?? ''),
                  actorRole: (data.actorRole as StaffRole) ?? 'admin',
                  action: String(data.action ?? ''),
                  entityType: String(data.entityType ?? ''),
                  entityId: String(data.entityId ?? ''),
                  summary: String(data.summary ?? ''),
                  createdAt: timestampToIso(data.createdAt),
                };
              })
            );
          },
          () => {
            setAuditLogs([]);
          }
        )
      );
    }

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [user, effectiveRole]);

  const recordAudit = useCallback(
    async (action: string, entityType: string, entityId: string, summary: string) => {
      if (!user || !effectiveRole) return;
      try {
        await addDoc(collection(db, 'auditLogs'), {
          actorEmail: user.email || 'unknown',
          actorRole: effectiveRole,
          action,
          entityType,
          entityId,
          summary,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('Audit log write failed:', err);
      }
    },
    [user, effectiveRole]
  );

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in could not be completed.');
    }
  };

  const handleUpdateInquiry = async (
    id: string,
    patch: { status?: InquiryStatus; assignedTo?: string }
  ) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
      await recordAudit(
        'INQUIRY_UPDATED',
        'inquiry',
        id,
        `Updated inquiry fields: ${Object.keys(patch).join(', ')}`
      );
      setStatusMessage('Inquiry updated.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const handleAddNote = async (id: string, noteText: string) => {
    const existing = inquiries.find((i) => i.id === id);
    if (!existing || !user?.email) return;
    const nextNotes = [
      ...existing.notes,
      {
        id: `note_${Date.now()}`,
        authorEmail: user.email,
        text: noteText,
        createdAt: new Date().toISOString(),
      },
    ];
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        notes: nextNotes,
        updatedAt: serverTimestamp(),
      });
      await recordAudit('INQUIRY_NOTE_ADDED', 'inquiry', id, 'Added internal follow-up note.');
      setStatusMessage('Note saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const handleSaveProduct = async (product: ProductItem) => {
    try {
      await setDoc(
        doc(db, 'products', product.id),
        { ...product, updatedAt: serverTimestamp() },
        { merge: true }
      );
      await recordAudit(
        'PRODUCT_SAVED',
        'product',
        product.id,
        `Saved ${product.name.en} (${product.status}/${product.approvalStatus})`
      );
      setStatusMessage(`Saved product "${product.name.en}".`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `products/${product.id}`);
    }
  };

  const handleSaveSettings = async (next: SiteSettings) => {
    try {
      await setDoc(
        doc(db, 'siteSettings', 'main'),
        {
          ...next,
          updatedBy: user?.email ?? 'admin',
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await recordAudit(
        'SETTINGS_UPDATED',
        'siteSettings',
        'main',
        `Updated site settings (mode: ${next.siteMode})`
      );
      setStatusMessage('Site settings updated.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'siteSettings/main');
    }
  };

  const handleInviteStaff = async (email: string, displayName: string, role: StaffRole) => {
    const staffId = email.replace(/[^a-z0-9]/gi, '_');
    try {
      await setDoc(doc(db, 'staffUsers', staffId), {
        uid: '',
        email,
        displayName,
        role,
        active: true,
        invitedBy: user?.email ?? 'admin',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await recordAudit('STAFF_INVITED', 'staffUser', staffId, `Invited ${email} as ${role}`);
      setStatusMessage(`Invited ${email}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `staffUsers/${staffId}`);
    }
  };

  const handleToggleStaffActive = async (staff: StaffUser) => {
    try {
      await updateDoc(doc(db, 'staffUsers', staff.id), {
        active: !staff.active,
        updatedAt: serverTimestamp(),
      });
      await recordAudit(
        'STAFF_STATUS_TOGGLED',
        'staffUser',
        staff.id,
        `Set ${staff.email} active=${String(!staff.active)}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `staffUsers/${staff.id}`);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-sm text-[#454955]/70">Verifying staff session...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#454955]/10 shadow-sm p-8 space-y-6 text-center">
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
              Sign in with an authorized Google workspace account to manage B2B inquiries, catalog
              entries, and verified corporate settings.
            </p>
          </div>

          {authError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={handleLogin}
            data-testid="admin-google-signin"
            className="w-full py-3 px-5 rounded-lg bg-[#3F7D20] hover:bg-[#34691a] text-white text-sm font-semibold transition-colors"
          >
            Sign in with Google
          </button>

          <div className="pt-2 border-t border-[#454955]/10 flex items-center justify-between text-xs text-[#454955]/65">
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
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#454955]/10 p-8 text-center space-y-5">
          <ShieldAlert className="w-10 h-10 text-red-600 mx-auto stroke-[1.75]" />
          <h1 className="font-editorial text-2xl text-[#454955]">Access Restricted</h1>
          <p className="text-sm text-[#454955]/80 leading-relaxed">
            The account <strong>{user.email}</strong> is not authorized in the Tebara Foods staff
            directory. Contact an administrator for an invitation.
          </p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => void logOut()}
              className="px-4 py-2 rounded-lg bg-[#3F7D20] text-white text-sm font-semibold"
            >
              Sign out
            </button>
            <Link
              href="/en"
              className="px-4 py-2 rounded-lg border border-[#454955]/20 text-sm font-medium text-[#454955]"
            >
              Public Site
            </Link>
          </div>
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
            <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded bg-[#F3EFF5] text-[#3F7D20]">
              Staff Portal · {effectiveRole.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline text-[#454955]/75">{user.email}</span>
            <Link href="/en" className="font-semibold text-[#3F7D20] hover:underline">
              View Public Site
            </Link>
            <button
              type="button"
              onClick={() => void logOut()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#454955]/20 hover:bg-[#F3EFF5] font-medium text-[#454955]"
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
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#3F7D20] text-white'
                    : 'bg-white text-[#454955] border border-[#454955]/15 hover:border-[#3F7D20]/40'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[1.75]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {statusMessage && (
          <div className="rounded-xl bg-[#72B01D]/15 border border-[#3F7D20]/30 px-4 py-2.5 text-xs font-medium text-[#3F7D20] flex items-center justify-between">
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
              <div className="bg-white rounded-2xl border border-[#454955]/10 p-5">
                <span className="text-xs text-[#454955]/65">Total B2B Inquiries</span>
                <p className="font-editorial text-4xl text-[#454955] mt-1">{inquiries.length}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#454955]/10 p-5">
                <span className="text-xs text-[#454955]/65">New Unassigned Queue</span>
                <p className="font-editorial text-4xl text-[#3F7D20] mt-1">{newInquiriesCount}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#454955]/10 p-5">
                <span className="text-xs text-[#454955]/65">Qualified / Quoted</span>
                <p className="font-editorial text-4xl text-[#454955] mt-1">{qualifiedCount}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#454955]/10 p-5">
                <span className="text-xs text-[#454955]/65">Active Site Mode</span>
                <p className="font-editorial text-3xl text-[#3F7D20] mt-1 capitalize">
                  {settings.siteMode}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#454955]/10 p-6 space-y-3">
              <h2 className="font-editorial text-2xl text-[#454955]">
                Operational Readiness Summary
              </h2>
              <p className="text-sm text-[#454955]/80 leading-relaxed max-w-3xl">
                Public B2B inquiries are atomically committed to Firestore with delivery outbox
                records. Review new leads in the Inquiries tab, promote approved commercial SKUs in
                Catalog &amp; Assets, and configure verified corporate contacts in Site Settings
                before switching from Staging to Production mode.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <AdminInquiriesPanel
            inquiries={inquiries}
            outbox={outbox}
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
            onSaveSettings={handleSaveSettings}
            onInviteStaff={handleInviteStaff}
            onToggleStaffActive={handleToggleStaffActive}
          />
        )}
      </div>
    </div>
  );
}
