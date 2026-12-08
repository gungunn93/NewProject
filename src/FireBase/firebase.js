
import { initializeApp } from "firebase/app";

import { getAnalytics } from "firebase/analytics";

import {
    getAuth,
    GoogleAuthProvider
} from "firebase/auth";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDM2nl9QN5An1ZkvqFM-UJQq_LQWQKjl4c",
    authDomain: "gungun-d05cb.firebaseapp.com",
    projectId: "gungun-d05cb",
    storageBucket: "gungun-d05cb.firebasestorage.app",
    messagingSenderId: "547820625789",
    appId: "1:547820625789:web:5be41d0b00cb154500f614",
    measurementId: "G-145LZ3Z3P7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Google Authentication Provider
export const googleProvider = new GoogleAuthProvider();

// Initialize Analytics
export const analytics = getAnalytics(app);

export default app;
