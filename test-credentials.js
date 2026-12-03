import { createRequire } from "node:module";
import { cert } from "firebase-admin/app";

const require = createRequire(import.meta.url);
const serviceAccount = require("./config/firebase-credentials.json");

const credential = cert(serviceAccount);

try {
  await credential.getAccessToken();
  console.log("Credenciales OAuth correctas");
} catch (error) {
  console.error("Error de autenticación:", error.message);
}