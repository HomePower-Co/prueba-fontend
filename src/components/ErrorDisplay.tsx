"use client"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useTheme } from "../context/ThemeContext"
import { AlertTriangle, RefreshCw } from "react-native-feather"

interface ErrorDisplayProps {
  error: string | null
  onRetry: () => void
}

const ErrorDisplay = ({ error, onRetry }: ErrorDisplayProps) => {
  const { theme } = useTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AlertTriangle stroke={theme.colors.error} width={50} height={50} />
      <Text style={[styles.errorTitle, { color: theme.colors.text }]}>Something went wrong</Text>
      <Text style={[styles.errorMessage, { color: theme.colors.text + "80" }]}>
        {error || "Failed to load data. Please try again."}
      </Text>
      <TouchableOpacity style={[styles.retryButton, { backgroundColor: theme.colors.primary }]} onPress={onRetry}>
        <RefreshCw stroke="#FFFFFF" width={16} height={16} />
        <Text style={styles.retryText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "600",
    marginLeft: 8,
  },
})

export default ErrorDisplay
