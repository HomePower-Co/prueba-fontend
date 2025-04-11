import { View, Text, Button } from 'react-native'
import { RootStackParamList } from '~/types/navigation'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>

export const HomeScreen = ({ route, navigation }: HomeScreenProps) => {
  const handleNavigate = () => {
    navigation.navigate('UserDetails', { id: '123' })
  }
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home</Text>
      <Text>This is the list of userses</Text>
      <Text>{route.params}</Text>
      <Button onPress={handleNavigate} title="User Details" />
    </View>
  )
}
