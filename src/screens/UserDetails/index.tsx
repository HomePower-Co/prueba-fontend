import { useEffect } from 'react'
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Image,
  TouchableOpacity,
} from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAppDispatch, useAppSelector } from '~/hooks/reduxHooks'
import {
  fetchUserById,
  selectSelectedUser,
  selectLoading,
  selectError,
} from '../../store/slices/usersSlice'
import { RootStackParamList } from '~/types/navigation'

type UserDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'UserDetails'
>

export const UserDetailsScreen = ({ route }: UserDetailsScreenProps) => {
  const { userId } = route.params
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectSelectedUser)
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)

  useEffect(() => {
    dispatch(fetchUserById(Number(userId)))
  }, [dispatch, userId])

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Error: {error}</Text>
        <TouchableOpacity
          onPress={() => dispatch(fetchUserById(Number(userId)))}
        >
          <Text>Retry</Text>
        </TouchableOpacity>
      </View>
    )
  }

  if (!user) {
    return (
      <View style={{ padding: 16 }}>
        <Text>User not found</Text>
      </View>
    )
  }

  return (
    <ScrollView style={{ padding: 16 }}>
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <Image
          source={{
            uri: `https://ui-avatars.com/api/?name=${user.name}&size=200&background=random`,
          }}
          style={{ width: 100, height: 100, borderRadius: 50 }}
        />
        <Text>{user.name}</Text>
        <Text>@{user.username}</Text>
        <Text>{user.email}</Text>
      </View>

      <View style={{ marginBottom: 16 }}>
        <Text>Phone: {user.phone}</Text>
        <Text>Website: {user.website}</Text>
      </View>

      <View style={{ marginBottom: 16 }}>
        <Text>Address:</Text>
        <Text>{user.address.street}</Text>
        <Text>{user.address.suite}</Text>
        <Text>{user.address.city}</Text>
        <Text>{user.address.zipcode}</Text>
      </View>

      <View>
        <Text>Company:</Text>
        <Text>{user.company.name}</Text>
        <Text>{user.company.catchPhrase}</Text>
        <Text>{user.company.bs}</Text>
      </View>
    </ScrollView>
  )
}
