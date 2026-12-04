import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { app } from "./firebase.js";

const auth = getAuth(app);

export function observeAuthState(listener) {
  return onAuthStateChanged(auth, listener);
}

export function logout() {
  return signOut(auth);
}

export function authenticate({ email, password, signingUp }) {
  return signingUp
    ? createUserWithEmailAndPassword(auth, email, password)
    : signInWithEmailAndPassword(auth, email, password);
}

const errors = {
  "auth/email-already-in-use": "An account already uses this email address. Try signing in.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/weak-password": "Choose a stronger password that meets the account requirements.",
  "auth/password-does-not-meet-requirements": "Choose a stronger password that meets the account requirements.",
  "auth/invalid-credential": "The email address or password is incorrect.",
  "auth/user-not-found": "The email address or password is incorrect.",
  "auth/wrong-password": "The email address or password is incorrect.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/too-many-requests": "Too many attempts. Wait a moment and try again.",
  "auth/network-request-failed": "Could not connect. Check your connection and try again.",
  "auth/operation-not-allowed": "Email and password authentication is currently unavailable.",
};

export function authErrorMessage(error, signingUp) {
  return errors[error?.code] ?? (signingUp
    ? "Could not create your account. Try again."
    : "Could not sign in. Try again.");
}
