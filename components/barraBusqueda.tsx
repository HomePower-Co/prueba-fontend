import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

interface BarraBusquedaProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function BarraBusqueda({ value, onChangeText }: BarraBusquedaProps) {

   const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <View className={` ${
          darkMode
            ? "bg-gray-200 border-gray-200"
            : "border-stone-600 bg-stone-800"
        } flex-row items-center border mx-4 my-3 p-3 rounded-full`}>
      <Ionicons name="search" size={20} color="#888" />
      <TextInput
        placeholder="Buscar por nombre o email..."
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        className={`${
          darkMode
            ? "text-gray-900"
            : "text-white"
        } flex-1 ml-2`}
      />
    </View>
  );
}
