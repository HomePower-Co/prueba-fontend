/*import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";

type UserDetailRouteProp = RouteProp<RootStackParamList, "UserDetail">;

const UserDetailScreen = () => {
  const route = useRoute<UserDetailRouteProp>();
  const { user } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Detalles del Usuario</Text>

      <Text style={styles.label}>Nombre completo:</Text>
      <Text style={styles.value}>{user.name}</Text>

      <Text style={styles.label}>Usuario:</Text>
      <Text style={styles.value}>{user.username}</Text>

      <Text style={styles.label}>Correo electrónico:</Text>
      <Text style={styles.value}>{user.email}</Text>

      <Text style={styles.label}>Teléfono:</Text>
      <Text style={styles.value}>{user.phone}</Text>

      <Text style={styles.label}>Sitio web:</Text>
      <Text style={styles.value}>{user.website}</Text>

      <Text style={styles.label}>Dirección:</Text>
      <Text style={styles.value}>
        {user.address.street}, {user.address.suite}{"\n"}
        {user.address.city} ({user.address.zipcode})
      </Text>

      <Text style={styles.label}>Empresa:</Text>
      <Text style={styles.value}>{user.company?.name}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    color: "#333",
  },
  value: {
    fontSize: 15,
    color: "#555",
  },
});

export default UserDetailScreen;*/

import React from "react";
import { View, Text, Image, ScrollView, StatusBar } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import tw from "twrnc";
import { useTheme } from "../context/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "UserDetail">;

const UserDetailScreen: React.FC<Props> = ({ route }) => {
  const { user } = route.params;
  const { darkMode } = useTheme(); // ✅ usar modo oscuro del contexto

  return (
    <ScrollView
      contentContainerStyle={tw`p-5 ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <View style={tw`items-center mb-6`}>
        <Image
          source={{ uri: `https://i.pravatar.cc/150?u=${user.id}` }}
          style={tw`w-32 h-32 rounded-full`}
        />
        <Text style={tw`${darkMode ? "text-white" : "text-black"} text-2xl font-bold mt-4`}>
          {user.name}
        </Text>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-blue-700"} mt-1`}>
          {user.email}
        </Text>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} mt-1`}>
          {user.company?.name}
        </Text>
      </View>

      <View style={tw`mb-4 p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} shadow`}>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} font-semibold mb-1`}>
          Dirección:
        </Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>
          {user.address?.street}, {user.address?.suite}
        </Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>
          {user.address?.city}, {user.address?.zipcode}
        </Text>
      </View>

      <View style={tw`mb-4 p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} shadow`}>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} font-semibold mb-1`}>
          Teléfono:
        </Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>{user.phone}</Text>
      </View>

      <View style={tw`mb-4 p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} shadow`}>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} font-semibold mb-1`}>
          Sitio web:
        </Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>{user.website}</Text>
      </View>

      <View style={tw`mb-4 p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} shadow`}>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} font-semibold mb-1`}>
          Empresa:
        </Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>{user.company?.name}</Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>{user.company?.catchPhrase}</Text>
        <Text style={tw`${darkMode ? "text-gray-200" : "text-black"}`}>{user.company?.bs}</Text>
      </View>
    </ScrollView>
  );
};

export default UserDetailScreen;