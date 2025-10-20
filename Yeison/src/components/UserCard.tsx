import React from "react";
import { TouchableOpacity, View, Text, Image } from "react-native";
import { User } from "../../Yeison/types/user";

interface Props {
  user: User;
  onPress: () => void;
}

export default function UserCard({ user, onPress }: Props) {
  const avatar = `https://i.pravatar.cc/150?u=${user.email}`;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        backgroundColor: "white",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <Image
        source={{ uri: avatar }}
        style={{ width: 50, height: 50, borderRadius: 25, marginRight: 12 }}
      />
      <View>
        <Text style={{ fontWeight: "600", fontSize: 16 }}>{user.name}</Text>
        <Text style={{ color: "gray", fontSize: 14 }}>{user.email}</Text>
        <Text style={{ color: "#888", fontSize: 12 }}>{user.company?.name}</Text>
      </View>
    </TouchableOpacity>
  );
}