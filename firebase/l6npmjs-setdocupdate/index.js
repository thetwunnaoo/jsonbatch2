import { initializeApp } from "firebase/app";
import {getFirestore,doc,setDoc} from "firebase/firestore";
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
//     name:"cola",
//     type:"dink",
//     price:1000
// });


// setDoc(doc(db,"products",'myid001'),{
//     name:"cola",
//     type:"dink",
//     price:1000
// }).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });


// setDoc(doc(db,"products",'L2kusRjGoo6EhuwyaEGr'),{
//     name:"cola",
//     type:"dink",
//     price:1000
// }).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });



// => Before Merge 

// setDoc(doc(db,'products','myid002'),{
//   name:'speed',
//   type:'food',
//   price:500,
//   unit:"bot"
// }).catch(error=>{
//   console.log(error);
// });


// setDoc(doc(db,'products','myid002'),{
// }).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });



// => After Merge

// setDoc(doc(db,'products','myid002'),{
//   name:'speed',
//   type:'food',
//   price:500,
//   unit:"bot"
// }).catch(error=>{
//   console.log(error);
// });


// setDoc(doc(db,'products','myid002'),{
// },{merge:true}).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });


// => Before Merge 

// setDoc(doc(db,'products','myid002'),{
//   name:'deedo'
// }).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });


// => After Merge

// setDoc(doc(db,'products','myid002'),{
//   name:'speed',
//   type:'food',
//   price:500,
//   unit:"bot"
// }).catch(error=>{
//   console.log(error);
// });


// setDoc(doc(db,'products','myid002'),{
//   name:"deedo"
// },{merge:true}).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });


// => Before Merge 

// setDoc(doc(db,'products','myid002'),{
//   stocks:'200'
// }).then(()=>{
//   console.log("Update Successfully");
// }).catch(error=>{
//   console.log(error);
// });


// => After Merge

setDoc(doc(db,'products','myid002'),{
  name:'speed',
  type:'food',
  price:500,
  unit:"bot",
  stocks:'150'
}).then(()=>{
  console.log("Update Successfully");
}).catch(error=>{
  console.log(error);
});

