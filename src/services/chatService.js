import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  arrayUnion,
  increment,
} from 'firebase/firestore';
import { db, isDemoMode } from './firebase';
import {
  DEMO_CONVERSATIONS,
  DEMO_MESSAGES,
  DEMO_CONTACTS,
} from '../constants/demoData';

// ─── Get or Create Conversation ─────────────────────────────────────────────
export async function getOrCreateConversation(myUid, otherUid, myProfile, otherProfile) {
  if (isDemoMode) {
    const existing = DEMO_CONVERSATIONS.find(
      (c) => c.participants.includes(myUid) && c.participants.includes(otherUid)
    );
    return existing?.id || `conv-new-${otherUid}`;
  }

  const conversationsRef = collection(db, 'conversations');
  const q = query(
    conversationsRef,
    where('participants', 'array-contains', myUid)
  );

  const snap = await getDocs(q);
  const existing = snap.docs.find((d) => d.data().participants.includes(otherUid));

  if (existing) return existing.id;

  const newConv = await addDoc(conversationsRef, {
    participants: [myUid, otherUid],
    participantDetails: {
      [myUid]: { name: myProfile.displayName, photo: myProfile.photoURL || null },
      [otherUid]: { name: otherProfile.displayName, photo: otherProfile.photoURL || null },
    },
    lastMessage: null,
    unreadCount: { [myUid]: 0, [otherUid]: 0 },
    typing: { [myUid]: false, [otherUid]: false },
    createdAt: serverTimestamp(),
  });

  return newConv.id;
}

// ─── Subscribe to Conversations List ────────────────────────────────────────
export function subscribeToConversations(uid, callback) {
  if (isDemoMode) {
    const userConvs = DEMO_CONVERSATIONS.filter((c) => c.participants.includes(uid));
    setTimeout(() => callback(userConvs), 100);
    return () => {};
  }

  const q = query(
    collection(db, 'conversations'),
    where('participants', 'array-contains', uid),
    orderBy('lastMessage.timestamp', 'desc')
  );

  return onSnapshot(q, async (snap) => {
    const conversations = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(conversations);
  });
}

// ─── Subscribe to Messages ───────────────────────────────────────────────────
export function subscribeToMessages(conversationId, callback, pageSize = 40) {
  if (isDemoMode) {
    const msgs = DEMO_MESSAGES[conversationId] || [];
    setTimeout(() => callback(msgs), 100);
    return () => {};
  }

  const q = query(
    collection(db, 'conversations', conversationId, 'messages'),
    orderBy('timestamp', 'desc'),
    limit(pageSize)
  );

  return onSnapshot(q, (snap) => {
    const msgs = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .reverse();
    callback(msgs);
  });
}

// ─── Send Message ────────────────────────────────────────────────────────────
export async function sendMessage(conversationId, { senderId, receiverId, text, imageUrl = null, isAI = false }) {
  if (isDemoMode) {
    const newMsg = {
      id: `msg-demo-${Date.now()}`,
      senderId,
      receiverId,
      text,
      imageUrl,
      isAI,
      status: 'sent',
      timestamp: new Date(),
    };
    if (DEMO_MESSAGES[conversationId]) {
      DEMO_MESSAGES[conversationId].push(newMsg);
    }
    return newMsg.id;
  }

  const msgRef = await addDoc(
    collection(db, 'conversations', conversationId, 'messages'),
    {
      senderId,
      receiverId,
      text,
      imageUrl,
      isAI,
      status: 'sent',
      timestamp: serverTimestamp(),
    }
  );

  await updateDoc(doc(db, 'conversations', conversationId), {
    lastMessage: {
      text: imageUrl ? '📷 Image' : text,
      senderId,
      timestamp: serverTimestamp(),
    },
    [`unreadCount.${receiverId}`]: increment(1),
  });

  return msgRef.id;
}

// ─── Mark Messages as Read ───────────────────────────────────────────────────
export async function markConversationRead(conversationId, uid) {
  if (isDemoMode) return;
  await updateDoc(doc(db, 'conversations', conversationId), {
    [`unreadCount.${uid}`]: 0,
  });
}

// ─── Update Typing Status ────────────────────────────────────────────────────
export async function updateTypingStatus(conversationId, uid, isTyping) {
  if (isDemoMode) return;
  await updateDoc(doc(db, 'conversations', conversationId), {
    [`typing.${uid}`]: isTyping,
  });
}

// ─── Subscribe to Typing Status ─────────────────────────────────────────────
export function subscribeToTyping(conversationId, otherUid, callback) {
  if (isDemoMode) {
    return () => {};
  }
  return onSnapshot(doc(db, 'conversations', conversationId), (snap) => {
    const data = snap.data();
    callback(data?.typing?.[otherUid] || false);
  });
}

// ─── Get Contacts (all users) ────────────────────────────────────────────────
export async function getAllUsers(myUid) {
  if (isDemoMode) return DEMO_CONTACTS;
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs
    .map((d) => ({ uid: d.id, ...d.data() }))
    .filter((u) => u.uid !== myUid);
}

// ─── Search Messages ─────────────────────────────────────────────────────────
export async function searchMessages(conversationId, searchQuery) {
  if (isDemoMode) {
    const msgs = DEMO_MESSAGES[conversationId] || [];
    return msgs.filter((m) =>
      m.text?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  // Firestore doesn't support full-text search natively.
  // For production, use Algolia or Typesense. Here we do a client-side filter.
  const snap = await getDocs(
    collection(db, 'conversations', conversationId, 'messages')
  );
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((m) => m.text?.toLowerCase().includes(searchQuery.toLowerCase()));
}
