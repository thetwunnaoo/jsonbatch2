

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBsjD4LEISF_6YPZvGGOkg5gi3LNr_2_Ac",
  authDomain: "my-first-project-b9cdd.firebaseapp.com",
  projectId: "my-first-project-b9cdd",
  storageBucket: "my-first-project-b9cdd.firebasestorage.app",
  messagingSenderId: "590885484986",
  appId: "1:590885484986:web:689dfe82c8ec74dcea0583"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
console.log(app);
console.log("sever is working");


const db = getFirestore(app);
console.log(db);







// => In Terminal
// cd l3npmjs
// node index.js
// or
// nodemon index.js (auto reset after ctl+s)
// or 
// rs 


// optional
// npm init -y 

// => Install Fire Base 
// npm install firebase           or        npm i firebase


// https://firebase.google.com/ > Docs > Overview > Firebase fundamentals > Web icon > Available Firebase service for web > Cloud Firestore for Web