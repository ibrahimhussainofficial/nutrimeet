import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDvw7T92vu6kOKXPrpX1CJHuYBNshfXjS0",
  authDomain: "nutrimeetofficial.firebaseapp.com",
  projectId: "nutrimeetofficial",
  storageBucket: "nutrimeetofficial.firebasestorage.app",
  messagingSenderId: "75655571342",
  appId: "1:75655571342:web:aa27c1fb13b4a982a7e6df"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);

export { db, auth };