import { initializeApp } from "firebase/app";
import {getFirestore, collection, addDoc} from "firebase/firestore";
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
// console.log(app);
// console.log("sever is working");


const db = getFirestore(app);
// console.log(db);


// addDoc(collection(db,"users"),{
//     name:"aung aung",
//     city:"Bago",
//     age:40
// });


// => display auto generated id! after data set 

addDoc(collection(db,"users"),{
    name:"yu ya",
    city:"Yangon",
    age:20
}).then(docRef=>{
  console.log(docRef.id);
}).catch(err=>{
  console.log(err);
});


// Create DataBase 
// https://console.firebase.google.com/ > Build > Firestore Database > Create Database 

// Error for writing (PERMISSION_DENIED)
// Rules > allow read, write: if true;  >  Publish 
