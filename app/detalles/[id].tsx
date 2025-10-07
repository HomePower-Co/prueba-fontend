import Loader from "@/components/Loader";
import ErrorMessage from "@/components/MensajeError";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Image, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import "../../global.css";
import { AppDispatch, RootState } from "../../store/store";

export default function UserDetail() {
  const dispatch = useDispatch<AppDispatch>();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const { id, avatar } = useLocalSearchParams(); // obtiene el parámetro dinámico
  const router = useRouter();

  const avatars = [
    require("../../assets/avatars/avatar1.png"),
    require("../../assets/avatars/avatar2.png"),
    require("../../assets/avatars/avatar3.png"),
    require("../../assets/avatars/avatar4.png"),
  ];
  const avatarIndex = Number(avatar);
  const avatarUrl = avatars[avatarIndex] || avatars[0];

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const avatarScale = useRef(new Animated.Value(0.8)).current;

  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  useEffect(() => {
    if (user) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.spring(avatarScale, {
          toValue: 1,
          friction: 1,
          tension: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [user]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage onRetry={fetchUser} />;

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
      className="items-center mt-10"
    >
     <Animated.View
        style={{ transform: [{ scale: avatarScale }] }}
        className={`${darkMode ? "" : "border-gray-600"} mt-5 rounded-full border mb-4`}
      >
        <Image
          source={avatarUrl}
          className=" rounded-full self-center "
          style={{ width: 100, height: 100 }}
        ></Image>
      </Animated.View>
      <View className="text-center mb-10 ">
        <Text
          className={`${
            darkMode ? "" : "text-white"
          }  text-2xl font-bold  mb-2`}
        >
          {user.name}
        </Text>

        <Text className="text-gray-400 mb-2 text-center">{user.email}</Text>
      </View>
      <View className=" border border-gray-300 p-6 rounded-2xl  w-[90%]">
        <View className="flex-row justify-between mb-4">
          <View>
            <Text className="text-gray-500 dark:text-gray-400 mb-2">
              <Ionicons name="phone-portrait-outline" size={20} color="#888" />
              Numero de teléfono
            </Text>
            <Text className={`${darkMode ? "" : "text-white"}  mb-2`}>
              {user.phone}
            </Text>
          </View>
        </View>
        <View>
          <View className="mb-4">
            <Text className="text-gray-500 dark:text-gray-400 mb-2">
              <Ionicons name="location-outline" size={20} color="#888" />
              Dirección
            </Text>
            <Text className={`${darkMode ? "" : "text-white"}   mb-2`}>
              {user.address.street}, {user.address.city}
            </Text>
          </View>
        </View>

        <View className="flex-row justify-between">
          <View>
            <Text className="text-gray-500 dark:text-gray-400 mb-2">
              <Ionicons name="desktop-outline" size={20} color="#888" />
              Compañía
            </Text>
            <Text className={`${darkMode ? "" : "text-white"}   mb-2`}>
              {user.company.name}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}
