import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyAOvhEqRBSd8MRunSOT6xe0NZUo_gwcyqk",
  authDomain: "chisendpos001-ec1d5.firebaseapp.com",
  databaseURL: "https://chisendpos001-ec1d5-default-rtdb.firebaseio.com",
  projectId: "chisendpos001-ec1d5",
  storageBucket: "chisendpos001-ec1d5.firebasestorage.app",
  messagingSenderId: "802891737523",
  appId: "1:802891737523:web:701a05f4eb5568b4be03c6",
  measurementId: "G-1DYKZ5JTL9"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


