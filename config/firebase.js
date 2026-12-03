import { createRequire } from "node:module";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const require = createRequire(import.meta.url);

const serviceAccount = require("./firebase-credentials.json");

const app = initializeApp({
  credential: cert(serviceAccount),
});

export const db = getFirestore(app);
