import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LoginScreen} from '../screens/LoginScreen';
import {OperatorDashboardScreen} from '../screens/OperatorDashboardScreen';
import {ServiceMapScreen} from '../screens/ServiceMapScreen';
import {TechnicianDashboardScreen} from '../screens/TechnicianDashboardScreen';
import {useSession} from '../store/sessionStore';
import {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const {user} = useSession();
  const initialDashboard = user?.ruolo === 'tecnico' ? 'TechnicianDashboard' : 'OperatorDashboard';

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
        ) : (
          <>
            <Stack.Screen name={initialDashboard} component={user.ruolo === 'tecnico' ? TechnicianDashboardScreen : OperatorDashboardScreen} />
            <Stack.Screen name="ServiceMap" component={ServiceMapScreen} options={{title: 'Mappa Servizio'}} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
