// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD5EfI53bPhfKY0LE5GbpaEMeJ9CuB1Ey4",
  authDomain: "smit-batch-16.firebaseapp.com",
  projectId: "smit-batch-16",
  storageBucket: "smit-batch-16.appspot.com",
  messagingSenderId: "512038722329",
  appId: "1:512038722329:web:0637a39a99961074f9c388",
  measurementId: "G-2RBWK7HJRZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
