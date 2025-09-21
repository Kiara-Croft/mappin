// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7dsGETseaiiWY2RwT_HHvFrURls8uPwk",
  authDomain: "mappin-b8be3.firebaseapp.com",
  projectId: "mappin-b8be3",
  storageBucket: "mappin-b8be3.firebasestorage.app",
  messagingSenderId: "390172297479",
  appId: "1:390172297479:web:4a2800925db90e047c1da2",
  measurementId: "G-VQ1W1VDQ6Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);