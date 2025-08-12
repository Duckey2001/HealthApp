import { initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  linkWithPhoneNumber,
  type Auth,
  type ConfirmationResult,
} from "firebase/auth";

/**
 * Centralized Firebase initialization guarded by feature flag.
 * If required env vars are missing, the module remains inert and callers
 * should fallback to local/mock auth.
 */

export const isFirebaseEnabled =
  import.meta.env.VITE_AUTH_PROVIDER === "firebase" &&
  typeof import.meta.env.VITE_FIREBASE_API_KEY === "string" &&
  !!import.meta.env.VITE_FIREBASE_API_KEY;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

export function getFirebaseAuth(): Auth | null {
  if (!isFirebaseEnabled) return null;
  if (auth) return auth;

  app = initializeApp({
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  });
  auth = getAuth(app);
  return auth;
}

export function getGoogleProvider(): GoogleAuthProvider | null {
  if (!isFirebaseEnabled) return null;
  return new GoogleAuthProvider();
}

export function createInvisibleRecaptcha(containerId: string): RecaptchaVerifier | null {
  const a = getFirebaseAuth();
  if (!a) return null;
  // Reuse existing verifier if present on window to avoid duplicates
  const existing: any = (window as any).__hc_recaptcha_verifier;
  if (existing) return existing;
  const verifier = new RecaptchaVerifier(a, containerId, {
    size: "invisible",
  });
  (window as any).__hc_recaptcha_verifier = verifier;
  return verifier;
}

export type {
  Auth,
  ConfirmationResult,
};


