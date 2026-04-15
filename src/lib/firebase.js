import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  doc,
  getFirestore,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);
export const isCloudinaryConfigured = Boolean(
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME &&
    import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
);

const app = isFirebaseConfigured
  ? getApps().length
    ? getApps()[0]
    : initializeApp(firebaseConfig)
  : null;

const DEMO_USER_STORAGE_KEY = "socialwave-demo-user";

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;

export function getStoredDemoUser() {
  const storedValue = localStorage.getItem(DEMO_USER_STORAGE_KEY);
  return storedValue ? JSON.parse(storedValue) : null;
}

export function saveStoredDemoUser(user) {
  localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(user));
}

export async function ensureSignedInProfile(user) {
  if (!db || !user?.id) {
    return;
  }

  await setDoc(
    doc(db, "users", user.id),
    {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      avatar: user.avatar || "",
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export default app;

