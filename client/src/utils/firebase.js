// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-c6db4.firebaseapp.com",
  projectId: "interviewiq-c6db4",
  storageBucket: "interviewiq-c6db4.firebasestorage.app",
  messagingSenderId: "1049561015001",
  appId: "1:1049561015001:web:3ce93e8d5f2097ca1094c8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
