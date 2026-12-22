import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBgf5hrSbTMQ_Tlfg5ZIfuqsYcLtmOtGco",
  authDomain: "alfaruq-school-portal-147bd.firebaseapp.com",
  projectId: "alfaruq-school-portal-147bd",
  storageBucket: "alfaruq-school-portal-147bd.firebasestorage.app",
  messagingSenderId: "353508985360",
  appId: "1:353508985360:web:a44b9f0f698bc47b71d895"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);

// Firebase Authentication
export const auth = getAuth(app);

export default app;