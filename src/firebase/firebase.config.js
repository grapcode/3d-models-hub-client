// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDZT0NoIS9d6d6LLjwbgxhBRIJqiAUsHb0',
  authDomain: 'models-client-1217d.firebaseapp.com',
  projectId: 'models-client-1217d',
  storageBucket: 'models-client-1217d.firebasestorage.app',
  messagingSenderId: '980834466247',
  appId: '1:980834466247:web:35a77b8f92ea38e3ac41e2',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
