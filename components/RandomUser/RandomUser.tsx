import { User } from "@/types";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";
import { ThemedText } from "../ThemedText";

export function RandomUser({ data }: { data: User }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 1.04,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };
  return (
    <Link href={`./user/${data.id}`} asChild>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Image
            style={styles.avatar}
            source="https://avatar.iran.liara.run/public/1.jpg"
          />
          <ThemedText style={styles.name} numberOfLines={1}>
            {data.name}
          </ThemedText>
          <ThemedText style={styles.company} numberOfLines={1}>
            {data.company?.name ?? "Sin empresa"}
          </ThemedText>
          <ThemedText style={styles.email} numberOfLines={1}>
            {data.email}
          </ThemedText>
        </Animated.View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
    
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  name: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#222",
    marginBottom: 2,
    textAlign: "center",
  },
  company: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
    textAlign: "center",
  },
  email: {
    fontSize: 11,
    color: "#888",
    textAlign: "center",
  },
});
