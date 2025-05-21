import React from "react";
import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { User } from "../api/users";

export interface UserCardProps {
  user: User;
  onPress?: (userId: number) => void;
}

const GenericAvatar = () => (
  <View className="w-[50px] h-[50px] rounded-full bg-gray-300 justify-center items-center mr-4">
    <Image
      source={{ uri: "https://cdn-icons-png.flaticon.com/512/456/456212.png" }}
      className="w-full h-full rounded-full"
      resizeMode="cover"
    />
  </View>
);

export default function UserCard({ user, onPress }: UserCardProps) {
  const handlePress = () => {
    if (onPress) {
      onPress(user.id);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.card}
      activeOpacity={0.7}
    >
      <GenericAvatar />
      <View className="flex-1">
        <Text
          className="text-base font-bold text-gray-800"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {user.name}
        </Text>
        <Text
          className="text-sm text-gray-500"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {user.email}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
    alignItems: "center",
  },
});
