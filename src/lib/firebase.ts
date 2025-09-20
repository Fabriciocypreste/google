// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-3186188459-207e3",
  "appId": "1:437008160988:web:3401b20e6a7c966f813c19",
  "apiKey": "AIzaSyBU2IVoadX2VcyH1suXF9dOjYhySM4I7_Y",
  "authDomain": "studio-3186188459-207e3.firebaseapp.com",
  "storageBucket": "studio-3186188459-207e3.appspot.com",
  "messagingSenderId": "437008160988",
  "measurementId": "G-5G3W9KCMVT"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
