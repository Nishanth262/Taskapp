import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
};

// Prevent initialization error if keys are missing
const app = !firebaseConfig.apiKey
  ? null
  : (getApps().length === 0 ? initializeApp(firebaseConfig) : getApp());

export const auth = app ? getAuth(app) : null;
export const databaseURL = process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL;

if (!app) {
  console.warn("Firebase configuration is missing. Check your environment variables.");
}
