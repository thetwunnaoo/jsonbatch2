import { initializeApp } from "firebase/app";
import {getFirestore,doc,updateDoc,deleteField} from "firebase/firestore";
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


// const dbRef = doc(db,"products","myid001");

// updateDoc(dbRef,{
//     name:"deedo",
//     type:"food",
//     price:2000
// });

// updateDoc(dbRef,{
//     unit:deleteField()
// });


const dbRef = doc(db,"products","myid001");

updateDoc(dbRef,{
    type:deleteField()
}).then(()=>{
    console.log("Delete Successfully");
}).catch(error=>{
    console.log(error);
})