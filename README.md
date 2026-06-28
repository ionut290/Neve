# Neve Mobile

App mobile React Native per la gestione dei servizi neve multi-azienda.

## Stack

- React Native + TypeScript
- Firebase Auth, Firestore e Firebase Storage tramite `@react-native-firebase/*`
- `react-native-background-geolocation` per tracciamento GPS in background Android/iOS
- `react-native-maps` per mappa servizio e posizioni live

## Ruoli e dati

Ruoli supportati: `super_admin`, `azienda_admin`, `tecnico`, `operatore`.

Collezioni Firestore previste: `aziende`, `utenti`, `tecnici`, `operatori`, `progettiNeve`, `percorsi`, `serviziNeve`, `posizioniLive`, `segnalazioni`, `mezzi`.

Ogni documento applicativo contiene `aziendaId`, `createdAt`, `updatedAt` e, dove necessario, `tecnicoId` e `operatoreId`.

## Background geolocation

La configurazione in `src/services/locationService.ts` abilita:

- foreground service Android con notifica permanente: “Servizio neve attivo - GPS in corso”;
- richiesta permesso iOS `Always`;
- salvataggio posizione corrente in `posizioniLive`;
- storico punti GPS in `serviziNeve`.
