import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PrimaryButton} from '../components/PrimaryButton';
import {RootStackParamList} from '../navigation/types';

export function OperatorDashboardScreen({navigation}: NativeStackScreenProps<RootStackParamList, 'OperatorDashboard'>) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard Operatore</Text>
      <Text style={styles.card}>Percorsi assegnati dal tecnico collegato tramite codiceTecnico.</Text>
      <PrimaryButton title="Apri mappa percorso" onPress={() => navigation.navigate('ServiceMap')} />
    </View>
  );
}

const styles = StyleSheet.create({container: {flex: 1, padding: 24, gap: 16}, title: {fontSize: 28, fontWeight: '800'}, card: {padding: 18, backgroundColor: '#e0f2fe', borderRadius: 16}});
