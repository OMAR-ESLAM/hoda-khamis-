// =====================================================================
// 1) روحي على https://console.firebase.google.com وأنشئي مشروع جديد
// 2) من إعدادات المشروع (Project Settings) > Web App، انسخي الكود وحطيه هنا
// 3) فعّلي من القائمة الجانبية: Authentication > Sign-in method > Email/Password
// 4) فعّلي من القائمة الجانبية: Firestore Database > Create database
// =====================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// ضعي هنا بيانات مشروعك بدل هذه القيم الوهمية
const firebaseConfig = {
  apiKey: "AIzaSyCuYNorQDjL5Y12t-cWvV6HdfHO3d6uI6E",
  authDomain: "hoda-law-office.firebaseapp.com",
  projectId: "hoda-law-office",
  storageBucket: "hoda-law-office.firebasestorage.app",
  messagingSenderId: "293606693580",
  appId: "1:293606693580:web:d361b3a9c96c06f8a4c069",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export { firebaseConfig };