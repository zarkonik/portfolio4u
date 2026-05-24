import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAaigK5BuTteKUJpMXzGi1fCdFQcZDXLIY",
  authDomain: "portfolio4you-b8fa5.firebaseapp.com",
  projectId: "portfolio4you-b8fa5",
  storageBucket: "portfolio4you-b8fa5.firebasestorage.app",
  messagingSenderId: "780147567591",
  appId: "1:780147567591:web:1bbdbd229dbe4e2f98ab42",
  measurementId: "G-YYD24L0Z7T",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();
export const db = getFirestore(app);
