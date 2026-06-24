import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { db } from "./config";
import type { ToolUsage, SavedData } from "@/types";

export async function logToolUsage(userId: string, toolName: string, metadata?: Record<string, any>) {
  return addDoc(collection(db, "tools_usage"), {
    userId,
    toolName,
    timestamp: serverTimestamp(),
    metadata: metadata || {},
  });
}

export async function getUserToolUsage(userId: string): Promise<ToolUsage[]> {
  const q = query(
    collection(db, "tools_usage"),
    where("userId", "==", userId),
    orderBy("timestamp", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as ToolUsage[];
}

export async function saveUserData(userId: string, type: string, data: Record<string, any>) {
  return addDoc(collection(db, "saved_data"), {
    userId,
    type,
    data,
    createdAt: serverTimestamp(),
  });
}

export async function getUserSavedData(userId: string): Promise<SavedData[]> {
  const q = query(
    collection(db, "saved_data"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as SavedData[];
}
