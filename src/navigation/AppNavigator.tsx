"use client";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserListScreen from "../screens/UserListScreen";
import UserDetailScreen from "../screens/UserDetailScreen";
import { useTheme } from "../context/ThemeContext";

export type RootStackParamList = {
  UserList: undefined;
  UserDetail: { userId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.card,
        },
        headerTintColor: theme.colors.text,
        contentStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Stack.Screen
        name="UserList"
        component={UserListScreen}
        options={{ title: "Users" }}
      />
      <Stack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{
          title: "User Details",
          // Ensure we're not resetting the state when navigating
          animation: "slide_from_right",
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
