import { Ionicons } from "@expo/vector-icons";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import "react-native-reanimated";
import { Provider, useSelector } from "react-redux";
import "../global.css";
import { RootState, store } from "../store/store";

export const unstable_settings = {
  anchor: "(tabs)",
};

function AppStack() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const router = useRouter();

  return (
    <ThemeProvider value={darkMode ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: darkMode ? "#FFFFFF" : "#181818" },
          headerTintColor: darkMode ? "#000" : "#fff",
          contentStyle: { backgroundColor: darkMode ? "#F9FAFB" : "#212121" },
        
        }}
      >
        <Stack.Screen name="index" options={{ title: "Usuarios" }} />
        <Stack.Screen

          name="detalles/[id]"
          options={{ title: "Detalles Usuario", headerBackVisible: false,  headerLeft: () => (
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons
                  name="chevron-back-sharp"
                  size={28}
                  color={darkMode ? "#000" : "#fff"}
                />
              </TouchableOpacity>
            ),}}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppStack />
    </Provider>
  );
}
