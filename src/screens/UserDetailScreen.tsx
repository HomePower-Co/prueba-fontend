
import React from 'react';
import { Text, ScrollView, useColorScheme } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import styled from 'styled-components/native';

const Card = styled.View`
  background-color: #e0f7fa;
  margin: 16px;
  padding: 16px;
  border-radius: 12px;
`;

const UserDetailScreen = ({ route }: any) => {
  const { userId } = route.params;
  const user = useSelector((state: RootState) => state.users.users.find(u => u.id === userId));
  const colorScheme = useColorScheme();

  if (!user) return <Text>Usuario no encontrado</Text>;

  return (
    <ScrollView style={{ backgroundColor: colorScheme === 'dark' ? '#121212' : '#fff' }}>
      <Card style={{ backgroundColor: colorScheme === 'dark' ? '#333' : '#e0f7fa' }}>
        <Text style={{ color: colorScheme === 'dark' ? '#fff' : '#000', fontWeight: 'bold', fontSize: 18 }}>
          {user.name}
        </Text>
        <Text style={{ color: colorScheme === 'dark' ? '#ddd' : '#000' }}>Email: {user.email}</Text>
        <Text style={{ color: colorScheme === 'dark' ? '#ddd' : '#000' }}>Teléfono: {user.phone}</Text>
        <Text style={{ color: colorScheme === 'dark' ? '#ddd' : '#000' }}>
          Dirección: {user.address.street}, {user.address.city}
        </Text>
        <Text style={{ color: colorScheme === 'dark' ? '#ddd' : '#000' }}>Empresa: {user.company.name}</Text>
      </Card>
    </ScrollView>
  );
};

export default UserDetailScreen;
