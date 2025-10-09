import React from 'react';
import { ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';

interface LoadingSpinnerProps {
  message?: string;
}

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.theme.colors.background};
`;

const Label = styled.Text`
  margin-top: 16px;
  font-size: 16px;
  color: ${props => props.theme.colors.textSecondary};
`;

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = 'Cargando...' }) => (
  <Container>
    <ActivityIndicator size="large" color="#007AFF" />
    <Label>{message}</Label>
  </Container>
);

export default LoadingSpinner;