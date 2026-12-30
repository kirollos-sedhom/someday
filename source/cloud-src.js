// Firebase, reduced to what Someday needs: Google sign-in and one private document per person.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider, OAuthProvider, signInWithCredential } from 'firebase/auth';
import { getFirestore, doc, runTransaction } from 'firebase/firestore/lite';
let auth, db;
export function start(config, onUser) {
  const app = initializeApp(config);
  auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver });
  db = getFirestore(app);
  onAuthStateChanged(auth, onUser);
  // Load Google's helper before it is needed: a pop-up only opens while the tap is still fresh.
  auth.authStateReady().then(() => auth.currentUser || auth._popupRedirectResolver?._initialize(auth)).catch(() => {});
}
export const signIn = () => { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return signInWithPopup(auth, p); };
export const leave = () => signOut(auth);
// merge(remote) returns { doc, write }. It can run more than once, so it must not change anything itself.
export const sync = (uid, merge) => runTransaction(db, async t => {
  const ref = doc(db, 'users', uid), s = await t.get(ref), r = merge(s.exists() ? s.data() : null);
  if (r.write) t.set(ref, r.doc);
  return r.doc;
});
// For the full-page sign-in: Google sends back an ID token, Firebase checks it against the nonce.
export const withToken = (idToken, rawNonce) => signInWithCredential(auth, new OAuthProvider('google.com').credential({ idToken, rawNonce }));
