import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBVerYHSMy66RvLqPGJUtj3O-q3Ekqx2hU",
  authDomain: "pablo-and-abdo.firebaseapp.com",
  projectId: "pablo-and-abdo",
  storageBucket: "pablo-and-abdo.firebasestorage.app",
  messagingSenderId: "1018774638255",
  appId: "1:1018774638255:web:34402fc8d91a55be44ce5",
  measurementId: "G-LYKZ6DZGHK"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const RESTAURANT_ID = "pablo-and-abdo";
export const ADMIN_EMAIL = "admin@b.com";