import LottieView from "lottie-react-native";
import { Text, View } from "react-native";

export default function Loader() {
  return (
    <View className="flex-1 items-center justify-center">
      <LottieView testID="loader"
        source={require("../assets/lottiefiles/loader.json")}
        autoPlay
        loop
        style={{ width: 100, height: 100 }}
      />
      <Text className="mt-3 text-gray-600 dark:text-gray-300">
        Cargando datos...
      </Text>
    </View>
  );
}
