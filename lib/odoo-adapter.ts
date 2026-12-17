import type { InquiryRecord } from './types';

export interface OdooConfig {
  enabled: boolean;
  mode: 'disabled' | 'test_double' | 'live';
  version: string;
  baseUrl: string;
  database: string;
  apiKeyPresent: boolean;
  allowedHosts: string[];
}

export interface OdooSyncResult {
  synced: boolean;
  mode: 'disabled' | 'test_double' | 'live';
  externalId?: string;
  payloadPreview?: Record<string, unknown>;
  message: string;
}

const PRIVATE_IP_PATTERNS = [
  /^localhost$/i,
  /\.local$/i,
  /\.internal$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\.0\.0\.0$/,
  /^::1$/,
  /^\[?::1\]?$/,
  /^172\.(1[6-9]|2\d|3[01])\./,
];

export function isAllowedOdooEndpoint(
  rawUrl: string,
  allowedHosts: string[]
): { ok: boolean; hostname?: string; reason: string } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { ok: false, reason: 'Invalid Odoo URL format.' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, reason: 'Odoo endpoint must use HTTPS.' };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (PRIVATE_IP_PATTERNS.some((rx) => rx.test(hostname))) {
    return { ok: false, reason: 'Blocked private, loopback, or internal host (SSRF protection).' };
  }

  const normalizedAllowlist = allowedHosts.map((h) => h.trim().toLowerCase()).filter(Boolean);
  if (normalizedAllowlist.length === 0 || !normalizedAllowlist.includes(hostname)) {
    return { ok: false, reason: `Host "${hostname}" is not in ODOO_ALLOWED_HOSTS allowlist.` };
  }

  return { ok: true, hostname, reason: 'Allowed' };
}

export function getServerOdooConfig(): OdooConfig {
  const enabled = process.env.ODOO_ENABLED === 'true';
  const rawMode = process.env.ODOO_MODE || 'disabled';
  const mode =
    !enabled
      ? 'disabled'
      : rawMode === 'live'
      ? 'live'
      : rawMode === 'test_double'
      ? 'test_double'
      : 'disabled';
  const allowedHosts = (process.env.ODOO_ALLOWED_HOSTS || '')
    .split(',')
    .map((h) => h.trim())
    .filter(Boolean);

  return {
    enabled,
    mode,
    version: process.env.ODOO_VERSION || '19',
    baseUrl: process.env.ODOO_BASE_URL || '',
    database: process.env.ODOO_DATABASE || '',
    apiKeyPresent: Boolean(process.env.ODOO_API_KEY),
    allowedHosts,
  };
}

export function mapInquiryToOdooLead(inquiry: InquiryRecord): Record<string, unknown> {
  return {
    name: `[${inquiry.reference}] ${inquiry.company} — ${inquiry.inquiryType}`,
    contact_name: inquiry.fullName,
    partner_name: inquiry.company,
    email_from: inquiry.businessEmail,
    phone: inquiry.phone || undefined,
    description: [
      `Reference: ${inquiry.reference}`,
      `IdempotencyKey: ${inquiry.idempotencyKey}`,
      `Country: ${inquiry.country}`,
      `Channel / Type: ${inquiry.inquiryType}`,
      `Volume: ${inquiry.estimatedVolume || 'N/A'}`,
      `Packaging: ${inquiry.packagingPreference || 'N/A'}`,
      `Items: ${inquiry.items.map((i) => `${i.productSlug} x${i.quantity}`).join(', ') || 'General'}`,
      `Requirements: ${inquiry.requirements}`,
    ].join('\n'),
  };
}

export async function syncInquiryToOdoo(
  inquiry: InquiryRecord,
  config: OdooConfig = getServerOdooConfig()
): Promise<OdooSyncResult> {
  if (!config.enabled || config.mode === 'disabled') {
    return {
      synced: false,
      mode: 'disabled',
      message: 'Odoo integration is disabled by default until explicitly enabled in server config.',
    };
  }

  const leadPayload = mapInquiryToOdooLead(inquiry);

  if (config.mode === 'test_double') {
    return {
      synced: true,
      mode: 'test_double',
      externalId: `odoo-dryrun-${inquiry.reference}`,
      payloadPreview: leadPayload,
      message: 'Dry-run test double validated crm.lead mapping and idempotency key without external ERP writes.',
    };
  }

  const check = isAllowedOdooEndpoint(config.baseUrl, config.allowedHosts);
  if (!check.ok) {
    return {
      synced: false,
      mode: 'live',
      message: `Odoo sync aborted: ${check.reason}`,
    };
  }

  const apiKey = process.env.ODOO_API_KEY || '';
  if (!apiKey || !config.database) {
    return {
      synced: false,
      mode: 'live',
      payloadPreview: leadPayload,
      message: 'Live Odoo sync aborted: ODOO_DATABASE or ODOO_API_KEY missing in server environment.',
    };
  }

  try {
    const endpoint = `${config.baseUrl.replace(/\/$/, '')}/json/2/crm.lead/create`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'X-Odoo-Database': config.database,
        'Idempotency-Key': inquiry.idempotencyKey,
      },
      body: JSON.stringify({ vals_list: [leadPayload] }),
    });

    if (!response.ok) {
      return {
        synced: false,
        mode: 'live',
        message: `Odoo endpoint returned HTTP ${response.status}.`,
      };
    }

    const resultJson = (await response.json()) as { result?: unknown };
    return {
      synced: true,
      mode: 'live',
      externalId: String(resultJson.result ?? inquiry.reference),
      payloadPreview: leadPayload,
      message: 'Synced inquiry lead directly to allowlisted Odoo ERP endpoint.',
    };
  } catch (err) {
    return {
      synced: false,
      mode: 'live',
      message: err instanceof Error ? err.message : 'Network error calling Odoo endpoint.',
    };
  }
}
