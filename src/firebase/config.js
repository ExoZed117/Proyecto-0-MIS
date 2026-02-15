import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArsd2H-giWFM1vsJ4qXokmVNLHvWquBG8",
  authDomain: "medicqr-e1558.firebaseapp.com",
  projectId: "medicqr-e1558",
  storageBucket: "medicqr-e1558.firebasestorage.app",
  messagingSenderId: "283052835428",
  appId: "1:283052835428:web:c059f4d40a1e0a77c15571"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);   // ← sin cambios, está bien así
export default app;