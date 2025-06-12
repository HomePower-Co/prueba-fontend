import React, { useContext } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useThemeStore } from '../store/themeStore';

export default function Logo() {
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <Text
      style={[
        styles.logo,
        { backgroundColor: isDark ? '#0d0d0d' : '#f2f2f2' }
      ]}
    >
      <Text style={{ color: isDark ? '#fff' : '#0d0d0d' }}>HOME </Text>
      <Text>POWER COLOMBIA S.A.S</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#bc9b2f',
    padding: 24,
    paddingVertical: 30,
  },
});
