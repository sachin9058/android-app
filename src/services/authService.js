import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, isDemoMode } from './firebase';
import { DEMO_USER } from '../constants/demoData';

// ─── Auth State Observer ────────────────────────────────────────────────────
export function subscribeToAuthChanges(callback) {
  if (isDemoMode) {
    callback(DEMO_USER);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

// ─── Sign Up ────────────────────────────────────────────────────────────────
export async function signUp(email, password, displayName) {
  if (isDemoMode) return { user: DEMO_USER };

  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const { user } = credential;

  await updateProfile(user, { displayName });

  // Create Firestore user document
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    displayName,
    email,
    photoURL: null,
    fcmToken: null,
    isOnline: true,
    lastSeen: serverTimestamp(),
    createdAt: serverTimestamp(),
    settings: {
      autoReply: false,
      smartReplies: true,
      typingAssistant: true,
      theme: 'system',
      notifications: true,
    },
  });

  return { user };
}

// ─── Sign In ────────────────────────────────────────────────────────────────
export async function signIn(email, password) {
  if (isDemoMode) return { user: DEMO_USER };
  const credential = await signInWithEmailAndPassword(auth, email, password);
  await _updateOnlineStatus(credential.user.uid, true);
  return credential;
}

// ─── Sign Out ───────────────────────────────────────────────────────────────
export async function signOut() {
  if (isDemoMode) return;
  if (auth.currentUser) {
    await _updateOnlineStatus(auth.currentUser.uid, false);
  }
  await firebaseSignOut(auth);
}

// ─── Update User Profile ────────────────────────────────────────────────────
export async function updateUserProfile(uid, data) {
  if (isDemoMode) return;
  await updateDoc(doc(db, 'users', uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
  if (data.displayName || data.photoURL) {
    await updateProfile(auth.currentUser, {
      displayName: data.displayName,
      photoURL: data.photoURL,
    });
  }
}

// ─── Get User Profile ───────────────────────────────────────────────────────
export async function getUserProfile(uid) {
  if (isDemoMode) {
    const allUsers = [DEMO_USER, ...require('../constants/demoData').DEMO_CONTACTS];
    return allUsers.find((u) => u.uid === uid) || null;
  }
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { uid: snap.id, ...snap.data() } : null;
}

// ─── Update Settings ────────────────────────────────────────────────────────
export async function updateUserSettings(uid, settings) {
  if (isDemoMode) return;
  await updateDoc(doc(db, 'users', uid), { settings });
}

// ─── Internal: Set Online Status ────────────────────────────────────────────
async function _updateOnlineStatus(uid, isOnline) {
  try {
    await updateDoc(doc(db, 'users', uid), {
      isOnline,
      lastSeen: serverTimestamp(),
    });
  } catch (_) {}
}
