// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBiK3aE4XzYicgrZimFgAfRHxlGl217GC4",
  authDomain: "skillcheck-2bc31.firebaseapp.com",
  projectId: "skillcheck-2bc31",
  storageBucket: "skillcheck-2bc31.firebasestorage.app",
  messagingSenderId: "136727330878",
  appId: "1:136727330878:web:5e8e95b5a02d9ba9d8516f",
  measurementId: "G-T2YRS6FC77"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

function createAuth() {
  const auth = getAuth(app);
  return auth;
}

export const auth = createAuth();