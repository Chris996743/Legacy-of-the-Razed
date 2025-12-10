import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDiziKvLPvYACEvVNbcvkzX9QEGBI7n3vU",
    authDomain: "legacy-of-the-razed.firebaseapp.com",
    databaseURL: "https://legacy-of-the-razed-default-rtdb.firebaseio.com",
    projectId: "legacy-of-the-razed",
    storageBucket: "legacy-of-the-razed.firebasestorage.app",
    messagingSenderId: "99926833495",
    appId: "1:99926833495:web:eae44b778b121788d9e612",
    measurementId: "G-FWZSQZL22J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
