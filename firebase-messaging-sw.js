
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "BL0bCUc-8zYKCB51E24HoU3LxUh9F63tK-3S2JNRD9q_I_ANmv7-Tw6mKr4dvFIONy8wSynNZXXmDVa7JzKkX7Q",
  authDomain: "infos-routes-reunion.firebaseapp.com",
  projectId: "infos-routes-reunion",
  storageBucket: "infos-routes-reunion.firebasestorage.app",
  messagingSenderId: "323157121074",
  appId: "1:323157121074:web:87f916d2b93d68b79b442b"
});

const messaging = firebase.messaging();
