import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

import Animated, { FadeInUp } from "react-native-reanimated";

interface Usuario {
  id: number;
  name: string;
  email: string;
}

interface UsuarioCardProps {
  user: Usuario
  onPress: (user: Usuario, randomUrl: ImageSourcePropType) => void;
}

export default function UsuarioCard({ user, onPress }: UsuarioCardProps) {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const avatars = [
    require("../assets/avatars/avatar1.png"),
    require("../assets/avatars/avatar2.png"),
    require("../assets/avatars/avatar3.png"),
    require("../assets/avatars/avatar4.png"),
  ];

  const randomUrl = useMemo(() => {
    const index = user?.id
      ? user.id % avatars.length
      : Math.floor(Math.random() * avatars.length);
    return avatars[index];
  }, [user?.id]);

  console.log("Avatar seleccionado:", randomUrl);

  return (
    <Animated.View
      entering={FadeInUp.delay(user.id * 100).springify()}
      className="w-11/12"
    >
      <TouchableOpacity testID="user-card"
        onPress={()=> onPress(user, randomUrl)}
        className={`${
          darkMode
            ? "bg-gray-200 border-gray-400"
            : "bg-stone-900 border  border-stone-700"
        } flex-row items-center p-4   active:opacity-70 mb-4 w-11/12 rounded-2xl`}
      >
        <Image
          source={randomUrl}
          className="w-12 h-12 rounded-full mr-4"
        ></Image>
        <View className="flex-1">
          <Text className={` ${darkMode ? "" : "text-white"} `}>
            {user.name}
          </Text>
          <Text className={`${darkMode  ? "text-gray-500" : "text-gray-400"}`}>{user.email}</Text>
        </View>
        <Ionicons name="chevron-forward-sharp" size={20} color="#888" />
      </TouchableOpacity>
    </Animated.View>
  );
}
