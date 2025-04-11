import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { View, Text, Button } from 'react-native'
import { RootStackParamList } from '~/types/navigation'
import { useNavigation } from '@react-navigation/native'

type UserDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'UserDetails'
>

export const UserDetailsScreen = ({ route }: UserDetailsScreenProps) => {
  const navigation = useNavigation()
  const handleNavigate = () => {
    navigation.goBack()
  }
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>User Details Screen</Text>
      <Text>ID: {route.params.id}</Text>
      <Button onPress={handleNavigate} title="Home" />
    </View>
  )
}
