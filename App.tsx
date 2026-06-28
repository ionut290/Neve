import React, {useEffect} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {firebaseAuth, firebaseDb} from './src/firebase/firebase';
import {AppNavigator} from './src/navigation/AppNavigator';
import {sessionStore, useSession} from './src/store/sessionStore';
import {AppUser} from './src/types/domain';

function Bootstrap() {
  const {loading} = useSession();

  useEffect(() => {
    return firebaseAuth.onAuthStateChanged(async authUser => {
      if (!authUser) {
        sessionStore.setSession({user: null, loading: false});
        return;
      }

      const profile = await firebaseDb.collection('utenti').doc(authUser.uid).get();
      sessionStore.setSession({user: profile.data() as AppUser, loading: false});
    });
  }, []);

  if (loading) {
    return (
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator />
      </View>
    );
  }

  return <AppNavigator />;
}

export default Bootstrap;
