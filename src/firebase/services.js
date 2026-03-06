import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from './config';
import { defaultBadges } from '../utils/constants';

export const registerUser = async ({ name, email, password, role, className }) => {
  const credentials = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'users', credentials.user.uid), {
    id: credentials.user.uid,
    name,
    email,
    role,
    class: className,
    points: 0,
    badges: [],
    banned: false,
    joinedDate: new Date().toISOString(),
  });
};

export const loginUser = ({ email, password }) => signInWithEmailAndPassword(auth, email, password);

export const watchCollection = (name, callback, ...constraints) => {
  const q = constraints.length ? query(collection(db, name), ...constraints) : collection(db, name);
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ ...d.data(), id: d.id })));
  });
};

export const createTask = async (payload) => {
  await addDoc(collection(db, 'tasks'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
};

export const submitTask = async ({ task, studentId }) => {
  await addDoc(collection(db, 'taskSubmissions'), {
    taskId: task.id,
    studentId,
    completedAt: serverTimestamp(),
  });
  await updateDoc(doc(db, 'users', studentId), {
    points: increment(task.rewardPoints),
  });
};

export const updateUserRole = (uid, role) => updateDoc(doc(db, 'users', uid), { role });
export const toggleBanUser = (uid, banned) => updateDoc(doc(db, 'users', uid), { banned });
export const removeUser = (uid) => deleteDoc(doc(db, 'users', uid));

export const upsertBadge = async (badge) => {
  if (badge.id) {
    const { id, ...payload } = badge;
    return updateDoc(doc(db, 'badges', id), payload);
  }
  return addDoc(collection(db, 'badges'), badge);
};

export const seedDefaultData = async () => {
  const badgeSnapshot = await getDocs(collection(db, 'badges'));
  if (badgeSnapshot.empty) {
    await Promise.all(defaultBadges.map((badge) => addDoc(collection(db, 'badges'), badge)));
  }
};

export const getTasksByClass = async (className) => {
  const q = query(collection(db, 'tasks'), where('targetClass', '==', className), orderBy('deadline', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
};
