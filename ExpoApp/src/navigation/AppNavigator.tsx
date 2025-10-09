import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../shared/types/Navigation';
import UsersListScreen from '../screens/UsersListScreen';
import UserDetailsScreen from '../screens/UserDetailsScreen';
import ThemeToggle from '../components/ThemeToggle';
import { useThemeStore } from '../store/useThemeStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="UsersList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="UsersList"
          component={UsersListScreen}
          options={{
            title: 'Usuarios',
            headerRight: () => (
              <ThemeToggle onPress={toggleTheme} isDark={isDarkMode} />
            ),
          }}
        />
        <Stack.Screen
          name="UserDetails"
          component={UserDetailsScreen}
          options={({ route }) => ({
            title: route.params.user.name,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
