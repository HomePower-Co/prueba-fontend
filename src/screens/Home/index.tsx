import { useEffect, useState } from 'react'
import { View, FlatList, Text, TouchableOpacity, Image } from 'react-native'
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
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    dispatch(resetPage())
    dispatch(fetchUsers())
  }, [dispatch])

  const handleUserPress = (user: User) => {
    navigation.navigate('UserDetails', { userId: user.id.toFixed(0) })
  }

  const handleLoadMore = () => {
    if (!loading && hasMore) {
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

  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      onPress={() => handleUserPress(item)}
      style={{ padding: 10, marginBottom: 10 }}
    >
      <Image
        source={{
          uri: `https://ui-avatars.com/api/?name=${item.name}&background=random`,
        }}
        style={{ width: 40, height: 40, borderRadius: 20 }}
      />
      <Text>{item.name}</Text>
      <Text>{item.email}</Text>
    </TouchableOpacity>
  )

  if (error && !loading && users.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Error: {error}</Text>
        <TouchableOpacity
          onPress={() => {
            dispatch(resetPage())
            dispatch(fetchUsers())
          }}
          style={{ marginTop: 10 }}
        >
          <Text>Retry</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={renderUserItem}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </View>
  )
}
