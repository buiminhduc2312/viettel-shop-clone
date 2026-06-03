import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBi1XASs_Aa58JWCR9JypLwPJT2A0fxX0E",
  authDomain: "viettell-store-project.firebaseapp.com",
  projectId: "viettell-store-project",
  storageBucket: "viettell-store-project.firebasestorage.app",
  messagingSenderId: "91263019405",
  appId: "1:91263019405:web:3e65ae4898687dadcfb5c4",
  measurementId: "G-H3HF554GDL",
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// Xuất Auth và Database ra để các form Đăng ký/Đăng nhập dùng
export const auth = getAuth(app);
export const db = getFirestore(app);
