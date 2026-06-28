import React, {useEffect, useMemo, useState} from 'react';
import {Alert, StyleSheet, Text, View} from 'react-native';
import MapView, {Polyline} from 'react-native-maps';
import {PrimaryButton} from '../components/PrimaryButton';
import {calculateDurationSeconds, calculateKm} from '../services/gpsUtils';
import {configureBackgroundLocation, startServizioNeve, stopServizioNeve} from '../services/locationService';
import {useSession} from '../store/sessionStore';
import {GpsPoint} from '../types/domain';

export function ServiceMapScreen() {
  const {user} = useSession();
  const [tracking, setTracking] = useState(false);
  const [points, setPoints] = useState<GpsPoint[]>([]);
  const [startedAt, setStartedAt] = useState<Date | null>(null);
  const servizioId = useMemo(() => `servizio-${Date.now()}`, []);

  useEffect(() => {
    configureBackgroundLocation(point => setPoints(current => [...current, point])).catch(error =>
      Alert.alert('GPS non configurato', error instanceof Error ? error.message : 'Controlla i permessi.'),
    );
  }, []);

  async function handleStart() {
    if (!user) {
      return;
    }
    await startServizioNeve({user, servizioId, progettoId: 'progetto-demo', percorsoId: 'percorso-demo'});
    setStartedAt(new Date());
    setTracking(true);
  }

  async function handleStop() {
    const endedAt = new Date();
    await stopServizioNeve({
      kmTotali: calculateKm(points),
      durataSecondi: startedAt ? calculateDurationSeconds(startedAt, endedAt) : 0,
      note: 'Servizio completato da app mobile.',
    });
    setTracking(false);
  }

  const coordinates = points.map(point => ({latitude: point.latitude, longitude: point.longitude}));

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={{latitude: 45.4642, longitude: 9.19, latitudeDelta: 0.05, longitudeDelta: 0.05}}>
        {coordinates.length > 1 ? <Polyline coordinates={coordinates} strokeColor="#0f766e" strokeWidth={5} /> : null}
      </MapView>
      <View style={styles.panel}>
        <Text style={styles.title}>{tracking ? 'Servizio neve attivo - GPS in corso' : 'Mappa Servizio'}</Text>
        <PrimaryButton title={tracking ? 'FINE SERVIZIO' : 'INIZIA SERVIZIO NEVE'} onPress={tracking ? handleStop : handleStart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  map: {flex: 1},
  panel: {position: 'absolute', left: 16, right: 16, bottom: 24, padding: 16, borderRadius: 18, backgroundColor: 'white', gap: 12},
  title: {fontSize: 18, fontWeight: '800'},
});
