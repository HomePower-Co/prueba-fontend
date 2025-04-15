"use client"

import { useMemo } from "react"
import { View, Text, StyleSheet } from "react-native"
import type { User } from "../types/User"
import { useTheme } from "../context/ThemeContext"

interface UserAvatarProps {
  user: User
  size: number
}

const UserAvatar = ({ user, size }: UserAvatarProps) => {
  const { theme } = useTheme()

  // Generate a consistent color based on user id
  const backgroundColor = useMemo(() => {
    const colors = [
      "#FF6B6B",
      "#4ECDC4",
      "#FFD166",
      "#06D6A0",
      "#118AB2",
      "#073B4C",
      "#8338EC",
      "#3A86FF",
      "#FB5607",
      "#FFBE0B",
    ]
    return colors[user.id % colors.length]
  }, [user.id])

  // Get initials from name
  const initials = useMemo(() => {
    return user.name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
  }, [user.name])

  return (
    <View
      style={[
        styles.avatar,
        {
          backgroundColor,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Text
        style={[
          styles.initials,
          {
            fontSize: size * 0.4,
            color: "#FFFFFF",
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    fontWeight: "bold",
  },
})

export default UserAvatar
