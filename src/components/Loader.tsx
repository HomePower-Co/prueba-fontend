
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import styled from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const Loader = () => (
  <Container>
    <ActivityIndicator size="large" color="#6200ee" />
  </Container>
);

export default Loader;
