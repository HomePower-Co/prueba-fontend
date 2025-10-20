import React from "react";
import { TextInput, View } from "react-native";

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Buscar..." }: Props) {
  return (
    <View className="p-3 bg-gray-50">
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        className="bg-white p-3 rounded-lg border border-gray-200"
        accessibilityLabel="Buscar usuarios"
      />
    </View>
  );
}