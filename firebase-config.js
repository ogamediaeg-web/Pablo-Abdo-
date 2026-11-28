import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBVerYHSMy66RvLqPGJUtj3O-q3Ekqx2hU",
  authDomain: "pablo-and-abdo.firebaseapp.com",
  projectId: "pablo-and-abdo",
  storageBucket: "pablo-and-abdo.firebasestorage.app",
  messagingSenderId: "1018774638255",
  appId: "1:1018774638255:web:34402fc8d91a55be44ce5a",
  measurementId: "G-LYKZ6DZGHK"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
