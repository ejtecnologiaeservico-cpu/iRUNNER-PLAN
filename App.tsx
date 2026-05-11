import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigator } from './src/navigation/RootNavigator';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from './src/database/db';

export default function App() {
  useEffect(() => {
    initDatabase()
      .then(() => console.log('Database initialized'))
      .catch(err => console.error('Database initialization error', err));
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <RootNavigator />
    </NavigationContainer>
  );
}
