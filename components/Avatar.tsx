import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function Avatar({ name } : { name: string }) {
  return (
    <Image
      // Genera un avatar basado en el name
      source={{ uri: `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}` }}
      alt="Avatar"
      style={styles.avatar}
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#BC9B2F',
  }
});