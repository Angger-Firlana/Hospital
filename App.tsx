import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import screen yang kamu punya
import DokterScreen from './screens/DokterScreen';
import PasienScreen from './screens/PasienScreen';
import RuanganScreen from './screens/RuanganScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#102E50',
            tabBarInactiveTintColor: 'gray',
          }}
        >
          <Tab.Screen name="Dokter" component={DokterScreen} />
          <Tab.Screen name="Pasien" component={PasienScreen} />
          <Tab.Screen name="Ruangan" component={RuanganScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;