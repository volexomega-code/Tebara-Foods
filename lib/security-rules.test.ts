import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('firestore.rules enforces Eight Pillars with zero hardcoded emails and atomic RFQ coupling', () => {
  const rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');

  // Default deny catch-all
  assert.match(rules, /match \/\s*\{document=\*\*\}\s*\{\s*allow read, write: if false;/);

  // Zero hardcoded bootstrap or admin email addresses
  assert.doesNotMatch(rules, /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);

  // Single-owner bootstrap lock + atomic existsAfter checks
  assert.ok(rules.includes('match /systemConfig/{docId}'));
  assert.ok(rules.includes('existsAfter(/databases/$(database)/documents/rfqIdempotency/'));
  assert.ok(rules.includes('existsAfter(/databases/$(database)/documents/outbox/'));
  assert.ok(rules.includes('existsAfter(/databases/$(database)/documents/syncJobs/'));
  assert.ok(rules.includes('function isValidId(id)'));
  assert.ok(rules.includes('data.keys().hasOnly('));
});

test('Browser components contain no direct client Firestore writes or writeBatch calls', () => {
  const componentsDir = path.join(ROOT, 'components');
  const stack = [componentsDir];

  while (stack.length > 0) {
    const dir = stack.pop()!;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
        const src = fs.readFileSync(fullPath, 'utf8');
        assert.equal(
          src.includes('firebase/firestore'),
          false,
          `${fullPath} must not import firebase/firestore in the browser`
        );
        assert.equal(
          src.includes('writeBatch'),
          false,
          `${fullPath} must not invoke writeBatch in client code`
        );
      }
    }
  }
});

test('All /app/api/admin endpoints gate access server-side via Bearer verification', () => {
  const adminApiDir = path.join(ROOT, 'app', 'api', 'admin');
  const routeFolders = fs.readdirSync(adminApiDir, { withFileTypes: true }).filter((d) => d.isDirectory());

  const expectedRoutes = ['bootstrap', 'catalog', 'inquiries', 'integrations', 'session', 'settings', 'staff'];
  for (const name of expectedRoutes) {
    assert.ok(
      routeFolders.some((f) => f.name === name),
      `Missing /app/api/admin/${name} route directory`
    );
  }

  const stack = [adminApiDir];
  while (stack.length > 0) {
    const dir = stack.pop()!;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.name === 'route.ts') {
        const src = fs.readFileSync(fullPath, 'utf8');
        const isBootstrapRoute = fullPath.endsWith(path.join('bootstrap', 'route.ts'));
        const hasAuthGate = isBootstrapRoute
          ? src.includes('verifyFirebaseBearerToken(')
          : src.includes('requireStaffCapability(') || src.includes('resolveStaffContext(');
        assert.equal(
          hasAuthGate,
          true,
          `${fullPath} must enforce server-side Firebase Bearer verification`
        );
      }
    }
  }
});
