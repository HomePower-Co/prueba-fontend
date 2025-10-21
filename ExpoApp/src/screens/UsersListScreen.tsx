import React, { useEffect } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import styled from 'styled-components/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../shared/types/Navigation';
import { useUsersStore } from '../store/useUsersStore';

import UserCard from '../components/UserCard';
import LoadingSpinner from '../components/LoadingSpinner';
import LoadingMoreIndicator from '../components/LoadingMoreIndicator';
import SearchBar from '../components/SearchBar';

import { User } from '../entities/User';

type UsersListScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UsersList'>;

interface UsersListScreenProps {
  navigation: UsersListScreenNavigationProp;
}

const UsersListScreen: React.FC<UsersListScreenProps> = ({ navigation }) => {
  // store
  const {
    users,
    loading,
    loadingMore,
    error,
    searchTerm,
    hasMore,
    fetchUsers,
    loadMoreUsers,
    setSearchTerm,
    getFilteredUsers
  } = useUsersStore();

  const filteredUsers = getFilteredUsers();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleUserPress = (user: User) => {
    navigation.navigate('UserDetails', { user });
  };

  const handleRefresh = () => {
    fetchUsers();
  };

  const handleRetry = () => {
    fetchUsers();
  };

  const handleLoadMore = () => {
    // Solo cargar más si no hay búsqueda activa
    if (!searchTerm) {
      loadMoreUsers();
    }
  };

  if (loading && users.length === 0) {
    return <LoadingSpinner message="Cargando usuarios..." />;
  }

  if (error) {
    return (
      <ErrorContainer>
        <ErrorText>{error}</ErrorText>
        <RetryButton onPress={handleRetry}>
          <RetryButtonText>Reintentar</RetryButtonText>
        </RetryButton>
      </ErrorContainer>
    );
  }

  const renderUser = ({ item }: { item: User }) => (
    <UserCard user={item} onPress={() => handleUserPress(item)} />
  );

  return (
    <Container>
      <SearchBar
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      <FlatList
        data={filteredUsers}
        renderItem={renderUser}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor="#007AFF"
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          <LoadingMoreIndicator isLoading={loadingMore} />
        }
        ListEmptyComponent={
          <EmptyContainer>
            <EmptyText>No se encontraron usuarios</EmptyText>
          </EmptyContainer>
        }
      />
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: ${props => props.theme.colors.background};
`;

const ErrorContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.theme.colors.background};
  padding: 32px;
`;

const ErrorText = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.error};
  text-align: center;
  margin-bottom: 16px;
`;

const RetryButton = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.primary};
  padding: 12px 24px;
  border-radius: 8px;
`;

const RetryButtonText = styled.Text`
  color: #ffffff;
  font-size: 16px;
  font-weight: bold;
`;

const EmptyContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 32px;
`;

const EmptyText = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.textSecondary};
  text-align: center;
`;

export default UsersListScreen;