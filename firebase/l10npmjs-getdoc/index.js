import { initializeApp } from "firebase/app";
import {getFirestore,doc,getDoc,onSnapshot} from "firebase/firestore";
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


// -> getDoc (for single data by id)
// -> getDocs (for multi data) need looping  


const dbRef = doc(db,"products","myid002");
// const getdata = await getDocs(dbRef);  // [FirebaseError: Expected type 'Query', but it was: a custom DocumentReference object] {code: 'invalid-argument',customData: undefined,toString: [Function (anonymous)]}
const getdata = await getDoc(dbRef); 

// console.log(getdata.data());  // { type: 'food', unit: 'bot', name: 'speed', price: 500, stocks: '150' }
// console.log(getdata.data().name);
// console.log(getdata.data().price); 
// console.log(getdata.data().type); 


// => onSnapshot  (live result)

const getreults = async ()=>{

    await onSnapshot(dbRef,docSnap=>{
        // console.log(docSnap);

        // console.log(docSnap.data());
        console.log(docSnap.data().name);
        console.log(docSnap.data().price); 
        console.log(docSnap.data().type); 
    })

};



getreults();