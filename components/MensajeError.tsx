import LottieView from "lottie-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  message = "Ocurrió un error inesperado.",
  onRetry,
}: ErrorMessageProps) {

    const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <View className="flex-1   p-4">
      <LottieView
        source={require("../assets/lottiefiles/error.json")}
        autoPlay
        loop
        style={{ width: 300, height: 300 }}
      />
      <Text className="text-center text-red-500 text-xl mb-4">{message}</Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className={`${
          darkMode
            ? "bg-gray-500"
            : "bg-gray-700"
        }  rounded-lg p-4 `}
        >
          <Text className="text-white font-semibold text-center">Reintentar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
