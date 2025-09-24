
import React, { useEffect, useState } from 'react';
import { FlatList, TextInput, Text, useColorScheme } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store/usersSlice';
import { RootState, AppDispatch } from '../store';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import styled from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  padding: 8px;
`;

const UsersListScreen = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, error } = useSelector((state: RootState) => state.users);
  const [search, setSearch] = useState('');
  const colorScheme = useColorScheme(); // light | dark

  useEffect(() => { dispatch(fetchUsers()); }, []);

  const filteredUsers = users.filter(
    u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;
  if (error) return <Container><Text>{error}</Text></Container>;

  return (
    <Container style={{ backgroundColor: colorScheme === 'dark' ? '#121212' : '#fff' }}>
      <TextInput
        placeholder="Buscar por nombre o email..."
        placeholderTextColor={colorScheme === 'dark' ? '#888' : '#aaa'}
        value={search}
        onChangeText={setSearch}
        style={{
          padding: 10,
          borderColor: '#ccc',
          borderWidth: 1,
          marginBottom: 8,
          borderRadius: 8,
          color: colorScheme === 'dark' ? '#fff' : '#000',
          backgroundColor: colorScheme === 'dark' ? '#222' : '#fff',
        }}
      />
      <FlatList
        data={filteredUsers}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard user={item} onPress={() => navigation.navigate('UserDetail', { userId: item.id })} />
        )}
      />
    </Container>
  );
};

export default UsersListScreen;
