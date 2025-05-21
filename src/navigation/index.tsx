import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailScreen from "../screens/DetailScreen";
import { User } from "../api/users";

export type RootStackParamList = {
  Home: undefined; 
  Detail: { user: User }; 
};

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{
    headerStyle: {
      backgroundColor: '#1043a8', 
    },
    headerTintColor: '#ffffff', 
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 20,
    },
    headerTitleAlign: 'center', // título
  }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{title: 'Lista '}} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{title: 'Detalle'}} />
    </Stack.Navigator>
  );
}
