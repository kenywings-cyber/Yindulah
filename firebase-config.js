
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBF1M4cShEwrJ6lkb77rZieAJ2nVzGIqEU",
    authDomain: "cidevx-22e40.firebaseapp.com",
    projectId: "cidevx-22e40",
    storageBucket: "cidevx-22e40.firebasestorage.app",
    messagingSenderId: "46139564407",
    appId: "1:46139564407:web:9b7b45e3019e1ec60ec172",
    measurementId: "G-NG6ZWYJJDM"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
