import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, getDocs, getDoc, setDoc, addDoc, updateDoc, deleteDoc, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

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
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export {
  signInWithEmailAndPassword, signOut, onAuthStateChanged,
  collection, doc, getDocs, getDoc, setDoc, addDoc, updateDoc, deleteDoc, query, orderBy,
  ref, uploadBytes, getDownloadURL, deleteObject
};
