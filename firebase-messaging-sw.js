// Recibe los avisos cuando la web está cerrada. Pega aquí la MISMA configuración que en index.html.

importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);
firebase.initializeApp({
  apiKey: "AIzaSyBezGSARt2WWomZGcoZUt3I1k05AbWBf7s",
  authDomain: "alexitou-ca6f3.firebaseapp.com",
  projectId: "alexitou-ca6f3",
  messagingSenderId: "277670327832",
  appId: appId: "1:277670327832:web:a0661f9e68463b58b6f56d"
});
firebase.messaging();
