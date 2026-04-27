import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDk6UF8LsMM0eYKUlL2BI7xKuiDsfGR__Q",
  authDomain: "courses-4c190.firebaseapp.com",
  databaseURL: "https://courses-4c190-default-rtdb.firebaseio.com",
  projectId: "courses-4c190",
  storageBucket: "courses-4c190.firebasestorage.app",
  messagingSenderId: "841323956045",
  appId: "1:841323956045:web:b66be7248581aac7d79904",
  measurementId: "G-8RN7VXHSFZ"
};

export const app = initializeApp(firebaseConfig);

export const BASE_URL =
  "https://courses-4c190-default-rtdb.firebaseio.com/";