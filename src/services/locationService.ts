import BackgroundGeolocation, {
  Location,
  State,
} from 'react-native-background-geolocation';
import firestore from '@react-native-firebase/firestore';
import {firebaseDb, serverTimestamp} from '../firebase/firebase';
import {AppUser, GpsPoint} from '../types/domain';

export type ActiveServiceContext = {
  servizioId: string;
  progettoId: string;
  percorsoId: string;
  user: AppUser;
};

let activeContext: ActiveServiceContext | null = null;

function toGpsPoint(location: Location): GpsPoint {
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    accuracy: location.coords.accuracy,
    speed: location.coords.speed,
    heading: location.coords.heading,
    timestamp: location.timestamp,
  };
}

export async function configureBackgroundLocation(onLocation?: (point: GpsPoint) => void): Promise<State> {
  BackgroundGeolocation.onLocation(async location => {
    const point = toGpsPoint(location);
    onLocation?.(point);

    if (!activeContext) {
      return;
    }

    const {servizioId, progettoId, percorsoId, user} = activeContext;
    await firebaseDb.collection('posizioniLive').doc(user.uid).set(
      {
        aziendaId: user.aziendaId,
        tecnicoId: user.tecnicoId,
        operatoreId: user.uid,
        servizioId,
        progettoId,
        coordinate: point,
        updatedAt: serverTimestamp(),
        createdAt: serverTimestamp(),
      },
      {merge: true},
    );

    await firebaseDb.collection('serviziNeve').doc(servizioId).set(
      {
        aziendaId: user.aziendaId,
        tecnicoId: user.tecnicoId,
        operatoreId: user.uid,
        progettoId,
        percorsoId,
        puntiGps: firestore.FieldValue.arrayUnion(point),
        updatedAt: serverTimestamp(),
      },
      {merge: true},
    );
  });

  return BackgroundGeolocation.ready({
    desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
    distanceFilter: 10,
    stopOnTerminate: false,
    startOnBoot: true,
    enableHeadless: true,
    foregroundService: true,
    notification: {
      title: 'Servizio neve attivo',
      text: 'GPS in corso',
      sticky: true,
      priority: BackgroundGeolocation.NOTIFICATION_PRIORITY_HIGH,
    },
    locationAuthorizationRequest: 'Always',
    backgroundPermissionRationale: {
      title: 'Consenti sempre la posizione',
      message: 'Il tracciamento GPS deve continuare anche con schermo spento durante il servizio neve.',
      positiveAction: 'Consenti sempre',
      negativeAction: 'Annulla',
    },
  });
}

export async function startServizioNeve(context: ActiveServiceContext) {
  activeContext = context;
  await firebaseDb.collection('serviziNeve').doc(context.servizioId).set(
    {
      aziendaId: context.user.aziendaId,
      tecnicoId: context.user.tecnicoId,
      operatoreId: context.user.uid,
      progettoId: context.progettoId,
      percorsoId: context.percorsoId,
      iniziatoAt: serverTimestamp(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      puntiGps: [],
      fotoUrls: [],
      kmTotali: 0,
      durataSecondi: 0,
      stato: 'in_corso',
    },
    {merge: true},
  );
  await BackgroundGeolocation.start();
}

export async function stopServizioNeve(summary: {kmTotali: number; durataSecondi: number; note?: string; fotoUrls?: string[]}) {
  const context = activeContext;
  await BackgroundGeolocation.stop();
  activeContext = null;

  if (!context) {
    return;
  }

  await firebaseDb.collection('serviziNeve').doc(context.servizioId).set(
    {
      ...summary,
      fotoUrls: summary.fotoUrls ?? [],
      terminatoAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      stato: 'completato',
    },
    {merge: true},
  );
}
