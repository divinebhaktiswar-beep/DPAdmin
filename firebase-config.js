// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDEW_Y0qo2ZDe6wH8J0WEtdzjF2i0omUgc",
  authDomain: "virat18-27584.firebaseapp.com",
  databaseURL: "https://virat18-27584-default-rtdb.firebaseio.com",
  projectId: "virat18-27584",
  storageBucket: "virat18-27584.firebasestorage.app",
  messagingSenderId: "315798752504",
  appId: "1:315798752504:web:5835e2defe13a615adff0d",
  measurementId: "G-LJDN6JX9NR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };