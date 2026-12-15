import { initializeApp } from 'firebase/app';

// These values are public by design: every visitor's browser receives them.
const firebaseConfig = {
  apiKey: 'AIzaSyBm43542duV2xd5aCKRsszrOvS6VQ7KxpQ',
  authDomain: 'export-timber.firebaseapp.com',
  projectId: 'export-timber',
  storageBucket: 'export-timber.firebasestorage.app',
  messagingSenderId: '5102106631',
  appId: '1:5102106631:web:3468807e19a1023ae712a2',
  measurementId: 'G-96KT18KF5G',
};

export const firebaseApp = initializeApp(firebaseConfig);
