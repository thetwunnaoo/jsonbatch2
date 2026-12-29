import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBsjD4LEISF_6YPZvGGOkg5gi3LNr_2_Ac",
  authDomain: "my-first-project-b9cdd.firebaseapp.com",
  projectId: "my-first-project-b9cdd",
  storageBucket: "my-first-project-b9cdd.firebasestorage.app",
  messagingSenderId: "590885484986",
  appId: "1:590885484986:web:689dfe82c8ec74dcea0583"
};

// Initalize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

