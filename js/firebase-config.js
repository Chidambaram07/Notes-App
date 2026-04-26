// Import Firebase modules (CDN version)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAH1ZwB9URQb6AyCzxe25ohh60iLH3Om4I",
  authDomain: "project1-b97a4.firebaseapp.com",
  projectId: "project1-b97a4",
  storageBucket: "project1-b97a4.firebasestorage.app",
  messagingSenderId: "976885246984",
  appId: "1:976885246984:web:8aeb94b448f529a03c75bd",
  measurementId: "G-XZ0X59WCSP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);