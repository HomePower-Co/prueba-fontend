import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserListScreen from "./src/screens/UserListScreen";
import UserDetailScreen from "./src/screens/UserDetailScreen";
import { ThemeProvider } from "./src/context/ThemeContext";

export type RootStackParamList = {
  UserList: undefined;
  UserDetail: { user: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="UserList"
            component={UserListScreen}
            options={{ title: "Usuarios"}}
          />
          <Stack.Screen
            name="UserDetail"
            component={UserDetailScreen}
            options={{ title: "Detalles"}}
                
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}

/*import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserListScreen from "./src/screens/UserListScreen";
import UserDetailScreen from "./src/screens/UserDetailScreen";
import { RootStackParamList } from "./src/types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="UserList">
        <Stack.Screen name="UserList" component={UserListScreen} options={{ title: "Usuarios" }} />
        <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: "Detalles" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}*/