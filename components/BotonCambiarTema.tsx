import { useThemeStore } from '../store/themeStore';
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

// Componente para alternar entre temas claro y oscuro
export const BotonCambiarTema = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <TouchableOpacity
    style={{
      position: 'absolute',
      top: 20,
      right: 20,
      zIndex: 10,
      backgroundColor: isDark ? '#111' : '#fff',
      padding: 10,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#bc9b2f',
    }}
    onPress={toggleTheme}
  >
    <Text style={{ fontSize: 20 }}>{isDark ? '🌙' : '☀️'}</Text>
  </TouchableOpacity>
  );
};