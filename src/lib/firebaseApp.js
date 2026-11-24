// Firebase web app config for project "devtreez". These values identify the project and are
// public by design (they ship in every Firebase web app); access is controlled by firestore.rules,
// which only allow the website to create leads, never to read, change or delete them.
export const firebaseConfig = {
  apiKey: "AIzaSyCDYPLIKvGepGXMeWd2ih5TkftUydqtJ6E",
  authDomain: "devtreez.firebaseapp.com",
  projectId: "devtreez",
  storageBucket: "devtreez.firebasestorage.app",
  messagingSenderId: "732603224836",
  appId: "1:732603224836:web:e881862026d41daef6f651",
};

let db;
/** Lazily load Firestore Lite (small, REST-based) only when a lead is submitted. */
export async function getDb() {
  if (db) return db;
  const [{ initializeApp, getApps }, { getFirestore }] = await Promise.all([import("firebase/app"), import("firebase/firestore/lite")]);
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  db = getFirestore(app);
  return db;
}
