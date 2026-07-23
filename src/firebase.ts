import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyAjtt3rI5UP29d7SdWHO66R8jucC4CPh5Q",
  authDomain: "japanese-learning-in-bengali.firebaseapp.com",
  projectId: "japanese-learning-in-bengali",
  storageBucket: "japanese-learning-in-bengali.firebasestorage.app",
  messagingSenderId: "172357738694",
  appId: "1:172357738694:web:7207e11a67b325679cb7c7",
  measurementId: "G-7B7E5GXN5G"
};

export const vapidKey = "BCSzam6QeSlLChyAnGZlMoiVKNTwpQ7XribkpR1UihN27u_Va-a5lPLF3z47Udopm_I6cSEo_aHyph1DWge9p0g";

// Phone Verification Token provided by User
export const phoneAuthToken = "Ae0iMNevS2cO6XZl-aL3rbsENgV5tYYtu-rLAUeUg1Ph8_cT7-qJ8_WZp_TbWnf7MgumfNvynzHg_xxscZ2H74K2FAmpGrfzGHtmIFt7Vm66EXd9WcsAvsCKLlKDduK-r6uxEchPGr-Togod4UR5pbd_";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Auth Providers
export const googleProvider = new GoogleAuthProvider();

// Custom configurations
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

