/**
 * SSR-safe no-op substitute for src/firebase.ts, aliased ONLY during
 * Vite's SSR prerender build (isSsrBuild === true). Guarantees zero
 * Firebase SDK initialization, zero config reads, and zero network calls.
 */
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

export const db = null as unknown as Firestore;
export const auth = null as unknown as Auth;

export const ADMIN_EMAIL = 'easylearnquranbd@gmail.com';
export const STUDENT_EMAIL_DOMAIN = 'students.easylearnquranbd.app';

export function normalizeStudentId(rawId: string): string {
  return rawId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '');
}

export function studentIdToEmail(rawId: string): string {
  const clean = normalizeStudentId(rawId);
  return `${clean}@${STUDENT_EMAIL_DOMAIN}`;
}

export function isStudentSyntheticEmail(email?: string | null): boolean {
  return Boolean(email && email.toLowerCase().endsWith(`@${STUDENT_EMAIL_DOMAIN}`));
}

export function extractStudentIdFromEmail(email?: string | null): string {
  if (!email || !isStudentSyntheticEmail(email)) return '';
  return email.split('@')[0].toUpperCase();
}

export function generateStudentId(existingIds: string[] = []): string {
  const prefix = 'ELQBD-';
  let maxSerial = 1000;
  for (const raw of existingIds) {
    if (!raw) continue;
    const match = raw.trim().toUpperCase().match(/^ELQBD-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (!Number.isNaN(num) && num > maxSerial) {
        maxSerial = num;
      }
    }
  }
  return `${prefix}${maxSerial + 1}`;
}

export function buildWhatsAppCredentialUrl(phone: string, message: string): string {
  const cleanDigits = phone.replace(/[^0-9]/g, '');
  if (!cleanDigits) return '';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoCredentialUrl(
  email: string,
  subject: string,
  body: string
): string {
  const cleanEmail = email.trim();
  if (!cleanEmail) return '';
  return `mailto:${encodeURIComponent(cleanEmail)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export async function createStudentAuthAccount(): Promise<{
  uid: string;
  email: string;
  normalizedId: string;
}> {
  throw new Error('Firebase Auth is disabled during SSR prerendering.');
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  throw new Error(
    `SSR Firebase error (${operationType} ${path ?? 'unknown'}): ${
      error instanceof Error ? error.message : String(error)
    }`
  );
}

export async function testConnection(): Promise<void> {
  // No-op during SSR prerendering
}
