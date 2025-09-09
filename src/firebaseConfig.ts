import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDVvAQBOGC23Ph_wo1Wtn4BAhvirzZH3ME",
  authDomain: "mini-spa-3a8ec.firebaseapp.com",
  projectId: "mini-spa-3a8ec",
  storageBucket: "mini-spa-3a8ec.firebasestorage.app",
  messagingSenderId: "939548281085",
  appId: "1:939548281085:web:06910fa1105e0d46585694",
  measurementId: "G-T2GZ28V35S",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
