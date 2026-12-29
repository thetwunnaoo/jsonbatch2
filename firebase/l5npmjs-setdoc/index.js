import { initializeApp } from "firebase/app";
import {getFirestore,doc,setDoc,collection} from "firebase/firestore";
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

// Initalize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
// console.log(db);


// setDoc(doc(db,"products",'myid001'),{
//     name:"redbull",
//     type:"dink",
//     price:2000
// });


// setDoc(doc(db,"products",'myid002'),{
//     name:"shark",
//     type:"dink",
//     price:2500
// }).then(()=>{
//   console.log("Create successfuly");
// }).catch(err=>{
//   console.log(err);
// });


// setDoc(doc(db,"products",'myid003'),{
//     name:"v-code",
//     type:"dink",
//     price:850
// }).then(()=>{
//   // console.log(docRef.id); // ReferenceError: docRef is not defined
// }).catch(err=>{
//   console.log(err);
// });


// setDoc(doc(collection(db,"products"),"myid1004"),{
//     name:"firedragon",
//     type:"dink",
//     price:1500
// }).then(()=>{
//   console.log("Create successfuly");
// }).catch(err=>{
//   console.log(err);
// });


// setDoc(doc(collection(db,"products")),{
//     name:"deedo",
//     type:"dink",
//     price:500
// }).then(()=>{
//   console.log("Create successfuly");
// }).catch(err=>{
//   console.log(err);
// });




// Create DataBase 
// https://console.firebase.google.com/ > Build > Firestore Database > Create Database 

// Error for writing (PERMISSION_DENIED)
// Rules > allow read, write: if true;  >  Publish 
