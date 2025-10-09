import React from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import ThemeProvider from './src/components/ThemeProvider';

export default function App() {
  return (
    <ThemeProvider>
      <StatusBar style="light" backgroundColor="#007AFF" />
      <AppNavigator />
    </ThemeProvider>
  );
}
