import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase config (replace with your actual config)
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "travel-planner-demo.firebaseapp.com",
  projectId: "travel-planner-demo",
  storageBucket: "travel-planner-demo.appspot.com",
  messagingSenderId: "123456789",
  appId: "demo-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
