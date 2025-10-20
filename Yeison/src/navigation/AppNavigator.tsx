import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserListScreen from "../../Yeison/screens/UserListScreen";
import UserDetailScreen from "../../Yeison/screens/UserDetailScreen";

export type RootStackParamList = {
  Users: undefined;
  UserDetail: { userId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Users" component={UserListScreen} options={{ title: "Usuarios" }} />
        <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: "Detalle" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}