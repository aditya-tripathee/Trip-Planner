// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "trip-planner-86f6b.firebaseapp.com",
  projectId: "trip-planner-86f6b",
  storageBucket: "trip-planner-86f6b.firebasestorage.app",
  messagingSenderId: "459729849397",
  appId: "1:459729849397:web:37c15bd8d2c3b1b5d3757c",
  measurementId: "G-33CYTLK2XV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export {auth,provider};


