import { cert, initializeApp, ServiceAccount } from "firebase-admin";
import dotenv from "dotenv";
import { getAuth } from "firebase-admin/auth";
dotenv.config();


const serviceAccount: ServiceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
}

const app = initializeApp({
    credential: cert(serviceAccount)
});

export const auth = getAuth(app);

