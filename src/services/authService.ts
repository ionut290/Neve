import {firebaseAuth, firebaseDb} from '../firebase/firebase';
import {AppUser} from '../types/domain';

export async function signIn(email: string, password: string): Promise<AppUser> {
  const credential = await firebaseAuth.signInWithEmailAndPassword(email.trim(), password);
  const snapshot = await firebaseDb.collection('utenti').doc(credential.user.uid).get();

  if (!snapshot.exists) {
    throw new Error('Profilo utente non configurato.');
  }

  return snapshot.data() as AppUser;
}

export function signOut() {
  return firebaseAuth.signOut();
}
