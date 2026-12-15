import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: "deepxai-a7b51.firebaseapp.com",
    projectId: "deepxai-a7b51",
    storageBucket: "deepxai-a7b51.firebasestorage.app",
    messagingSenderId: "191378765818",
    appId: "1:191378765818:web:630ac1bda6dd2c3eb55643"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()