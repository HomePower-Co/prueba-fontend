
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UsersListScreen from '../screens/UsersListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';

export type RootStackParamList = {
  UsersList: undefined;
  UserDetail: { userId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="UsersList" component={UsersListScreen} options={{ title: 'Usuarios' }} />
    <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'Detalles' }} />
  </Stack.Navigator>
);

export default AppNavigator;
