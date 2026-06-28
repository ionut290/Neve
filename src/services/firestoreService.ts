import firestore, {FirebaseFirestoreTypes} from '@react-native-firebase/firestore';
import {firebaseDb, serverTimestamp} from '../firebase/firebase';
import {AppUser, CollectionName, ProgettoNeve} from '../types/domain';

const companyCollections: CollectionName[] = [
  'aziende',
  'utenti',
  'tecnici',
  'operatori',
  'progettiNeve',
  'percorsi',
  'serviziNeve',
  'posizioniLive',
  'segnalazioni',
  'mezzi',
];

export function collectionForUser<T>(collectionName: CollectionName, user: AppUser) {
  if (!companyCollections.includes(collectionName)) {
    throw new Error(`Collezione non supportata: ${collectionName}`);
  }

  let query: FirebaseFirestoreTypes.Query = firebaseDb
    .collection(collectionName)
    .where('aziendaId', '==', user.aziendaId);

  if (user.ruolo === 'tecnico') {
    query = query.where('tecnicoId', '==', user.uid);
  }

  if (user.ruolo === 'operatore') {
    query = query.where('operatoreId', '==', user.uid);
  }

  return query as FirebaseFirestoreTypes.Query<T>;
}

export async function createProgettoNeve(
  user: AppUser,
  progetto: Pick<ProgettoNeve, 'nome' | 'descrizione' | 'operatoreIds' | 'percorsoIds'>,
) {
  return firebaseDb.collection('progettiNeve').add({
    ...progetto,
    aziendaId: user.aziendaId,
    tecnicoId: user.uid,
    stato: 'bozza',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function collegaOperatoreConCodiceTecnico(operatore: AppUser, codiceTecnico: string) {
  const tecnicoSnapshot = await firebaseDb
    .collection('tecnici')
    .where('aziendaId', '==', operatore.aziendaId)
    .where('codiceTecnico', '==', codiceTecnico.trim())
    .limit(1)
    .get();

  if (tecnicoSnapshot.empty) {
    throw new Error('Codice tecnico non valido.');
  }

  const tecnicoId = tecnicoSnapshot.docs[0].id;
  await firebaseDb.collection('operatori').doc(operatore.uid).set(
    {
      aziendaId: operatore.aziendaId,
      tecnicoId,
      operatoreId: operatore.uid,
      updatedAt: serverTimestamp(),
      createdAt: firestore.FieldValue.serverTimestamp(),
    },
    {merge: true},
  );
}
