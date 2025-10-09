import React from 'react';
import { ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';

interface LoadingMoreIndicatorProps {
  isLoading: boolean;
}

const Container = styled.View`
  padding-vertical: 16px;
  align-items: center;
  justify-content: center;
`;

const LoadingMoreIndicator: React.FC<LoadingMoreIndicatorProps> = ({ isLoading }) => {
  if (!isLoading) return null;
  return (
    <Container>
      <ActivityIndicator size="small" color="#007AFF" />
    </Container>
  );
};

export default LoadingMoreIndicator;