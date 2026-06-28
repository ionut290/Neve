import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';

export function TechnicianDashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard Tecnico</Text>
      <Text style={styles.card}>Crea progetti neve, carica e correggi percorsi GPS, assegna operatori e monitora la mappa live.</Text>
      <PrimaryButton title="Crea progetto neve" onPress={() => undefined} />
      <PrimaryButton title="Esporta report servizi" onPress={() => undefined} />
    </View>
  );
}

const styles = StyleSheet.create({container: {flex: 1, padding: 24, gap: 16}, title: {fontSize: 28, fontWeight: '800'}, card: {padding: 18, backgroundColor: '#dcfce7', borderRadius: 16}});
