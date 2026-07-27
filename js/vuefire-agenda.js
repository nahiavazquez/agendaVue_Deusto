// Import the functions you need from the SDKs you need
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.7/firebase-app.js';
import { getFirestore} from 'https://www.gstatic.com/firebasejs/9.6.7/firebase-firestore.js';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-zijmFpnkCbH6mzSotgL0IFQz5mvpy7g",
  authDomain: "agendavue-adc9e.firebaseapp.com",
  projectId: "agendavue-adc9e",
  storageBucket: "agendavue-adc9e.appspot.com",
  messagingSenderId: "678157792941",
  appId: "1:678157792941:web:b0be4d3fef3154af8b7824",
  measurementId: "G-2NTYW9ZK5Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };