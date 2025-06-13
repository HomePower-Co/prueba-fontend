import { User } from "@/types";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useRef } from "react";
import { Animated, Pressable } from "react-native";
import { ThemedText } from "../ThemedText";
import { styles } from "./styles.card";

export const Card = ({ data }: { data: User; onPress?: () => void }) => {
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
   <Link href={`../user/${data.id}`} style={{ width: "100%" }} asChild>
     <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ width: "46%" }}
    >
      <Animated.View style={[styles.container, { transform: [{ scale }] }]}>
        <Image
          style={styles.image}
          source="https://avatar.iran.liara.run/public/1.jpg"
        />
        <ThemedText numberOfLines={1} style={styles.name}>{data.name}</ThemedText>
        <ThemedText numberOfLines={1} style={styles.company}>
          {data.company?.name ? <>{data.company.name}</> : "No company"}
        </ThemedText>
      </Animated.View>
    </Pressable>
   </Link>
  );
};

