import { View, Text, Image, TouchableOpacity } from 'react-native'
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation'; 

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;
type DetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Detail'>;

export default function DetailScreen() {
  const navigation = useNavigation<DetailScreenNavigationProp>();
  const route = useRoute<DetailScreenRouteProp>();
  const { user } = route.params; // 'user' ahora estará correctamente tipado como User

  return (
<View className="flex-1 bg-gray-100 p-5">
      {/* Avatar superior */}
      <View className="items-center mb-6">
        <Image
          source={{ uri: `https://i.pravatar.cc/150?img=${user.id}` }}
          className="w-24 h-24 rounded-full"
        />
      </View>

      {/* Card */}
      <View className="bg-white rounded-2xl p-6 shadow-md space-y-4">
        <Text className="text-xl font-bold text-gray-900 text-center mb-8">{user.name}</Text>

        <View className="flex-row items-center space-x-2">
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/724/724664.png' }}
            className="w-5 h-5"
          />
          <Text className="text-gray-700 ml-2">{user.phone}</Text>
        </View>

        <View className="flex-row items-center space-x-2">
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/854/854878.png' }}
            className="w-5 h-5"
          />
          <Text className="text-gray-700 ml-2">
            {user.address.street}, {user.address.city}
          </Text>
        </View>

        <View className="flex-row items-center space-x-2">
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2232/2232688.png' }}
            className="w-5 h-5"
          />
          <Text className="text-gray-700 ml-2">{user.company.name}</Text>
        </View>
      </View>

      {/* Botón volver */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="mt-6 bg-blue-600 rounded-xl py-3 px-4 items-center"
        activeOpacity={0.8}
      >
        <Text className="text-white font-semibold text-base">← Volver</Text>
      </TouchableOpacity>
    </View>
  )
}
