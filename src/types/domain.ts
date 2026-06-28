import type {FirebaseFirestoreTypes} from '@react-native-firebase/firestore';

export type UserRole = 'super_admin' | 'azienda_admin' | 'tecnico' | 'operatore';

export type CollectionName =
  | 'aziende'
  | 'utenti'
  | 'tecnici'
  | 'operatori'
  | 'progettiNeve'
  | 'percorsi'
  | 'serviziNeve'
  | 'posizioniLive'
  | 'segnalazioni'
  | 'mezzi';

export interface BaseDocument {
  aziendaId: string;
  tecnicoId?: string;
  operatoreId?: string;
  createdAt: FirebaseFirestoreTypes.Timestamp;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
}

export interface AppUser extends BaseDocument {
  uid: string;
  email: string;
  nome: string;
  ruolo: UserRole;
  codiceTecnico?: string;
}

export interface ProgettoNeve extends BaseDocument {
  nome: string;
  descrizione?: string;
  operatoreIds: string[];
  percorsoIds: string[];
  stato: 'bozza' | 'attivo' | 'chiuso';
}

export interface Percorso extends BaseDocument {
  progettoId: string;
  nome: string;
  punti: GpsPoint[];
}

export interface GpsPoint {
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  heading?: number;
  timestamp: string;
}

export interface ServizioNeve extends BaseDocument {
  progettoId: string;
  percorsoId: string;
  iniziatoAt: FirebaseFirestoreTypes.Timestamp;
  terminatoAt?: FirebaseFirestoreTypes.Timestamp;
  puntiGps: GpsPoint[];
  kmTotali: number;
  durataSecondi: number;
  note?: string;
  fotoUrls: string[];
  stato: 'in_corso' | 'completato';
}

export interface PosizioneLive extends BaseDocument {
  servizioId: string;
  progettoId: string;
  coordinate: GpsPoint;
}
