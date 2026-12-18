import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp, cert, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getDatabase } from 'firebase-admin/database';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FIREBASE_DATABASE_URL =
  'https://tarun-portfolio-fd505-default-rtdb.asia-southeast1.firebasedatabase.app';

const SERVICE_ACCOUNT_PATH = path.resolve(
  __dirname,
  '../private/tarun-portfolio-fd505-firebase-adminsdk-fbsvc-85bc9d0697.json'
);

/**
 * Load Firebase service account from environment variables (Vercel/production)
 * or local backend/private JSON file (development).
 */
const loadServiceAccount = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try {
      return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    } catch (err) {
      throw new Error(
        `Firebase Admin initialization failed: invalid FIREBASE_SERVICE_ACCOUNT_JSON (${err.message}).`
      );
    }
  }

  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    return {
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    };
  }

  if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
    throw new Error(
      'Firebase Admin initialization failed: service account credentials not found in env or backend/private.'
    );
  }

  try {
    const rawJson = fs.readFileSync(SERVICE_ACCOUNT_PATH, 'utf8');
    return JSON.parse(rawJson);
  } catch (err) {
    throw new Error(
      `Firebase Admin initialization failed: unable to parse service account JSON (${err.message}).`
    );
  }
};

/**
 * Initialize Firebase Admin SDK safely once per Node process.
 * Reads service account credentials without logging secrets.
 */
const initializeFirebaseAdmin = () => {
  if (getApps().length > 0) {
    return getApp();
  }

  const serviceAccount = loadServiceAccount();

  return initializeApp({
    credential: cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL || FIREBASE_DATABASE_URL,
  });
};

const firebaseApp = initializeFirebaseAdmin();
const adminAuth = getAuth(firebaseApp);
const adminDatabase = getDatabase(firebaseApp);

export { firebaseApp, adminAuth, adminDatabase };
