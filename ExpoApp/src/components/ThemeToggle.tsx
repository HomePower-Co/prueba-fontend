import React from 'react';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';

interface ThemeToggleProps {
  onPress: () => void;
  isDark: boolean;
}

const Button = styled.TouchableOpacity`
  padding: 8px;
  margin-right: 8px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`;

const ThemeToggle: React.FC<ThemeToggleProps> = ({ onPress, isDark }) => (
  <Button
    onPress={onPress}
    activeOpacity={0.7}
    accessibilityRole="button"
    accessibilityLabel={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
  >
    <Ionicons name={isDark ? 'sunny' : 'moon'} size={24} color="#FFFFFF" />
  </Button>
);

export default ThemeToggle;