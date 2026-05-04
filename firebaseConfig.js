import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXwX1k_HDyU3lyFSy5RmRLeg8Sj_N8Lng",
  authDomain: "desempenho-alunos.firebaseapp.com",
  databaseURL: "https://desempenho-alunos-default-rtdb.firebaseio.com",
  projectId: "desempenho-alunos",
  storageBucket: "desempenho-alunos.firebasestorage.app",
  messagingSenderId: "719113382829",
  appId: "1:719113382829:web:bbbf3a8e6ba4a6c57d8f24"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const database = getDatabase(app);