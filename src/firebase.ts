import { initializeApp, getApps } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  signOut as fbSignOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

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

/**
 * Generates the next sequential Student Serial / User ID starting with "ELQBD-"
 * (e.g. ELQBD-1001, ELQBD-1002, ...), based on existing assigned student IDs.
 */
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

/**
 * Provisions a student Firebase Auth account (User ID + Password) using a secondary
 * Firebase App instance so the currently signed-in Admin session stays intact.
 */
export async function createStudentAuthAccount(
  studentId: string,
  password: string,
  displayName: string
): Promise<{ uid: string; email: string; normalizedId: string }> {
  const normalizedId = normalizeStudentId(studentId);
  if (!normalizedId || normalizedId.length < 3) {
    throw new Error('ইউজার আইডি কমপক্ষে ৩ অক্ষরের হতে হবে (ইংরেজি অক্ষর, সংখ্যা, - বা _)।');
  }
  if (!password || password.length < 6) {
    throw new Error('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
  }

  const secondaryName = 'StudentAccountCreator';
  const secondaryApp =
    getApps().find((a) => a.name === secondaryName) ||
    initializeApp(firebaseConfig, secondaryName);
  const secondaryAuth = getAuth(secondaryApp);

  const syntheticEmail = studentIdToEmail(normalizedId);
  try {
    const cred = await createUserWithEmailAndPassword(
      secondaryAuth,
      syntheticEmail,
      password
    );
    await updateProfile(cred.user, { displayName: displayName.trim().slice(0, 120) });
    const uid = cred.user.uid;
    await fbSignOut(secondaryAuth);
    return { uid, email: syntheticEmail, normalizedId: normalizedId.toUpperCase() };
  } catch (err) {
    await fbSignOut(secondaryAuth).catch(() => {});
    throw err;
  }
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
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
