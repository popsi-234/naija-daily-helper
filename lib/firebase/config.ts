import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCmbMHaRmZhW4ggUxg27AaQkpKvroZY1nU",
  authDomain: "naija-daily-helper.firebaseapp.com",
  projectId: "naija-daily-helper",
  storageBucket: "naija-daily-helper.appspot.com",
  messagingSenderId: "557718871649",
  appId: "1:557718871649:web:27422b15f3c71ef0775420",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
