import { Map } from "@/components/Map/Map";
import { ThemedScrollView } from "@/components/ThemedScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useUsersStore } from "@/store/users";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function UserPage() {
  const { id } = useLocalSearchParams();
  const userData = useUsersStore((state) => state.getUserById(Number(id)));

  if (!userData) {
    return (
      <ThemedScrollView>
        <ThemedView style={styles.centered}>
          <ThemedText>Usuario no encontrado</ThemedText>
        </ThemedView>
      </ThemedScrollView>
    );
  }

  return (
    <ThemedScrollView contentContainerStyle={styles.scroll}>
      <ThemedView style={styles.card}>
        <Image
          style={styles.avatar}
          source="https://avatar.iran.liara.run/public/1.jpg"
        />
        <ThemedText style={styles.name}>{userData.name}</ThemedText>
        <ThemedText style={styles.username}>@{userData.username}</ThemedText>
        <View style={styles.infoSection}>
          <ThemedText style={styles.label}>Correo:</ThemedText>
          <ThemedText style={styles.value}>{userData.email}</ThemedText>
        </View>
        <View style={styles.infoSection}>
          <ThemedText style={styles.label}>Teléfono:</ThemedText>
          <ThemedText style={styles.value}>{userData.phone}</ThemedText>
        </View>
        <View style={styles.infoSection}>
          <ThemedText style={styles.label}>Empresa:</ThemedText>
          <ThemedText style={styles.value}>
            {userData.company?.name ?? "Sin empresa"}
          </ThemedText>
        </View>
        <View style={styles.infoSection}>
          <ThemedText style={styles.label}>Dirección:</ThemedText>
          <ThemedText style={styles.value}>
            {userData.address.street}, {userData.address.suite},{"\n"}
            {userData.address.city}, {userData.address.zipcode}
          </ThemedText>
        </View>
        <View style={styles.infoSection}>
          <ThemedText style={styles.label}>Sitio web:</ThemedText>
          <ThemedText style={styles.value}>{userData.website}</ThemedText>
        </View>
        <Map data={userData} />
      </ThemedView>
    </ThemedScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    flexGrow: 1,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 32,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 18,
    borderWidth: 3,
    borderColor: "#e0e0e0",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    color: "#888",
    marginBottom: 18,
  },
  infoSection: {
    width: "100%",
    marginBottom: 14,
  },
  label: {
    fontWeight: "600",
    color: "#555",
    fontSize: 15,
  },
  value: {
    color: "#222",
    fontSize: 16,
    marginTop: 2,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
