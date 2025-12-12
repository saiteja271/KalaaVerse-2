// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcBifWcy4i-dtlrQBe_no35JKmK-fxe78",
  authDomain: "kalaaverse-tej.firebaseapp.com",
  projectId: "kalaaverse-tej",
  storageBucket: "kalaaverse-tej.firebasestorage.app",
  messagingSenderId: "103243919490",
  appId: "1:103243919490:web:5a963fe1c283bcd590449b",
  measurementId: "G-PFYBN201F7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);