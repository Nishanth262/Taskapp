import { auth } from "./firebase";

export const databaseURL = process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL;

async function getToken(): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  return user.getIdToken();
}

function userPath(uid: string, path: string) {
  return `${databaseURL}/users/${uid}/${path}.json`;
}

export async function restGet<T>(path: string): Promise<T | null> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  const token = await getToken();
  const url = userPath(user.uid, path);
  const res = await fetch(`${url}?auth=${token}`);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

export async function restPost<T>(path: string, data: T): Promise<{ name: string }> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  const token = await getToken();
  const url = userPath(user.uid, path);
  const res = await fetch(`${url}?auth=${token}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json();
}

export async function restPatch<T>(path: string, data: Partial<T>): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  const token = await getToken();
  const url = userPath(user.uid, path);
  const res = await fetch(`${url}?auth=${token}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`PATCH failed: ${res.status}`);
}

export async function restDelete(path: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  const token = await getToken();
  const url = userPath(user.uid, path);
  const res = await fetch(`${url}?auth=${token}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
}
