/** @format */

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqJs8AVvDms-iz0vi4qdC1iE0ZgKlUvpw",
  authDomain: "next-e-commerce-c18cd.firebaseapp.com",
  projectId: "next-e-commerce-c18cd",
  storageBucket: "next-e-commerce-c18cd.firebasestorage.app",
  messagingSenderId: "775630794721",
  appId: "1:775630794721:web:31b4bd85329733be93aca0",
  measurementId: "G-WQPEK5991B",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
