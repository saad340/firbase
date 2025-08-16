// auth.js
import { auth, db } from "./firebase.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// REGISTER
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // save user to Firestore with uid as document id
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: email
    });

    alert("✅ Registered successfully & saved in Firestore!");
  } catch (error) {
    console.error("Register Error:", error);
    alert("❌ " + error.message);
  }
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem("currentUser", email);
    alert("✅ Login successful!");
    // redirect
    // window.location.href = "home.html";
  } catch (error) {
    console.error("Login Error:", error);
    alert("❌ " + error.message);
  }
});
