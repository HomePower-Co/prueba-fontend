import { useEffect, useState, useRef } from 'react'
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAppDispatch, useAppSelector } from '~/hooks/reduxHooks'
import {
  fetchUsers,
  incrementPage,
  resetPage,
  selectFilteredUsers,
  selectLoading,
  selectError,
  selectHasMore,
  setSearchQuery,
  selectSearchQuery,
} from '../../store/slices/usersSlice'
import { User } from '../../types/user'
import { RootStackParamList } from '~/types/navigation'

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectFilteredUsers)
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)
  const hasMore = useAppSelector(selectHasMore)
  const searchQuery = useAppSelector(selectSearchQuery)
  const [refreshing, setRefreshing] = useState(false)
  const searchInputRef = useRef<TextInput>(null)

  useEffect(() => {
    dispatch(resetPage())
    dispatch(fetchUsers())
  }, [dispatch])

  const handleUserPress = (user: User) => {
    navigation.navigate('UserDetails', { userId: user.id.toFixed(0) })
  }

  const handleLoadMore = () => {
    if (!loading && hasMore && searchQuery.trim() === '') {
      dispatch(incrementPage())
      dispatch(fetchUsers())
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await dispatch(resetPage())
    await dispatch(fetchUsers())
    setRefreshing(false)
  }

  const handleSearch = (text: string) => {
    dispatch(setSearchQuery(text))
  }

  const renderUserItem = ({ item }: { item: User }) => {
    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random&size=128&color=fff`

    return (
      <TouchableOpacity
        onPress={() => handleUserPress(item)}
        style={styles.userItem}
      >
        <Image
          source={{
            uri: avatarUrl,
          }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
        </View>
      </TouchableOpacity>
    )
  }

  const renderFooter = () => {
    if (!loading || refreshing || searchQuery.trim() !== '') return null
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    )
  }

  const renderEmpty = () => {
    if (loading && users.length === 0) return null

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {searchQuery.trim() !== ''
            ? 'No users found matching your search'
            : 'No users found'}
        </Text>
      </View>
    )
  }

  if (error && !loading && users.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity
          onPress={() => {
            dispatch(resetPage())
            dispatch(fetchUsers())
          }}
          style={styles.retryButton}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const dismissKeyboard = () => {
    Keyboard.dismiss()
    if (searchInputRef.current) {
      searchInputRef.current.blur()
    }
  }

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Users</Text>
          <Text style={styles.headerSubtitle}>Browse all users</Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder="Search by name or email"
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={handleSearch}
            clearButtonMode="while-editing"
            returnKeyType="search"
            onSubmitEditing={dismissKeyboard}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                handleSearch('')
                dismissKeyboard()
              }}
            />
          )}
        </View>

        <FlatList
          data={users}
          keyExtractor={item => item.id.toString()}
          renderItem={renderUserItem}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmpty}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          onScrollBeginDrag={dismissKeyboard}
        />
      </View>
    </TouchableWithoutFeedback>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  clearButton: {
    position: 'absolute',
    right: 28,
    top: 12,
    padding: 4,
  },
  clearButtonText: {
    color: '#9ca3af',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#3b82f6',
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
})
