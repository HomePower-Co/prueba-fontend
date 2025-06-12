// Importaciones de React y React Native
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Logo from './components/Logo';
import { BotonCambiarTema } from './components/BotonCambiarTema';
import PanelUsuarios from './components/PanelUsuarios';
import { useThemeStore } from './store/themeStore';

export default function App() {
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark ? styles.dark : styles.light]}>
      <BotonCambiarTema />
      <Logo />
      <PanelUsuarios />
    </View>
  );
}

// Estilos para el contenedor principal y los temas
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    position: 'relative',
  },
  dark: {
    backgroundColor: '#0d0d0d',
  },
  light: {
    backgroundColor: '#f2f2f2',
  },
});