import React, {useState} from 'react';
import {Alert, StyleSheet, Text, TextInput, View} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {signIn} from '../services/authService';
import {sessionStore} from '../store/sessionStore';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    try {
      setLoading(true);
      const user = await signIn(email, password);
      sessionStore.setSession({user, loading: false});
    } catch (error) {
      Alert.alert('Accesso non riuscito', error instanceof Error ? error.message : 'Riprova.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Neve Mobile</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <PrimaryButton title={loading ? 'Accesso...' : 'Accedi'} onPress={handleLogin} disabled={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 24, gap: 16, backgroundColor: '#f8fafc'},
  title: {fontSize: 34, fontWeight: '800', color: '#0f172a', marginBottom: 24},
  input: {backgroundColor: 'white', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#cbd5e1'},
});
