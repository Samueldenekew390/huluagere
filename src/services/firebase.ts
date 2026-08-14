import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut as firebaseSignOut, onAuthStateChanged, User } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc, deleteDoc, query, orderBy } from 'firebase/firestore';

const env = (import.meta as any).env || {};

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && 
  firebaseConfig.projectId && 
  firebaseConfig.apiKey.length > 5
);

let app: any = null;
let authInstance: any = null;
let dbInstance: any = null;

if (isFirebaseConfigured) {
  try {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    authInstance = getAuth(app);
    dbInstance = getFirestore(app);
  } catch (err) {
    console.warn('Firebase initialization error, running in local storage mode:', err);
  }
} else {
  console.info('Firebase environment variables not set. App running in robust client-side mode with local persistence.');
}

export const auth = authInstance;
export const db = dbInstance;
export { isFirebaseConfigured };

export interface FirestoreBookingPayload {
  clientName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
  description: string;
  status: string;
  createdAt: string;
}

// Sync Booking to Firestore if configured
export const saveBookingToFirestore = async (payload: FirestoreBookingPayload) => {
  if (dbInstance && isFirebaseConfigured) {
    try {
      await addDoc(collection(dbInstance, 'bookings'), payload);
    } catch (err) {
      console.warn('Firestore booking save error:', err);
    }
  }
};

// Sync Service Request to Firestore if configured
export const saveServiceRequestToFirestore = async (payload: any) => {
  if (dbInstance && isFirebaseConfigured) {
    try {
      await addDoc(collection(dbInstance, 'serviceRequests'), payload);
    } catch (err) {
      console.warn('Firestore service request save error:', err);
    }
  }
};
