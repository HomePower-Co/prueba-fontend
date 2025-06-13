import { RandomUser } from "@/components/RandomUser/RandomUser";
import { ThemedScrollView } from "@/components/ThemedScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useUsersStore } from "@/store/users";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

function getUniqueCities(users: any[]) {
  const cities = users.map((u) => u.address.city);
  return Array.from(new Set(cities));
}

export default function HomeScreen() {
  const users = useUsersStore((state) => state.getAllUsers());
  const [carouselIndex, setCarouselIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

 
  const totalUsers = users.length;
  const uniqueCities = getUniqueCities(users);

  const usersPerSlide = 3;
  const slides = [];
  for (let i = 0; i < users.length; i += usersPerSlide) {
    slides.push(users.slice(i, i + usersPerSlide));
  }

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }).start(() => {
        setCarouselIndex((prev) => (prev + 1) % slides.length);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
          easing: Easing.in(Easing.ease),
        }).start();
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length, fadeAnim]);

  const initialRegion = {
    latitude: users.length > 0 ? parseFloat(users[0].address.geo.lat) : 0,
    longitude: users.length > 0 ? parseFloat(users[0].address.geo.lng) : 0,
    latitudeDelta: 10,
    longitudeDelta: 10,
  };

  return (
    <ThemedScrollView>
      <ThemedView style={styles.statsPanel}>
        <ThemedView style={styles.statBox}>
          <ThemedText style={styles.statNumber}>{totalUsers}</ThemedText>
          <ThemedText style={styles.statLabel}>Usuarios</ThemedText>
        </ThemedView>
        <ThemedView style={styles.statBox}>
          <ThemedText style={styles.statNumber}>
            {uniqueCities.length}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Ciudades</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedText style={styles.sectionTitle}>Usuarios destacados</ThemedText>
      <Animated.View style={[styles.carousel, { opacity: fadeAnim }]}>
        {slides.length > 0 &&
          slides[carouselIndex].map((user: any) => (
            <View key={user.id} style={styles.userCard}>
              <RandomUser data={user} key={user.id} />
            </View>
          ))}
      </Animated.View>

      <ThemedText style={styles.sectionTitle}>Usuarios en el mapa</ThemedText>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={initialRegion}
          scrollEnabled={false}
          zoomEnabled={true}
        >
          {users.map((user: any) => (
            <Marker
              key={user.id}
              coordinate={{
                latitude: parseFloat(user.address.geo.lat),
                longitude: parseFloat(user.address.geo.lng),
              }}
              title={user.name}
              description={user.company?.name ?? ""}
            />
          ))}
        </MapView>
      </View>
    </ThemedScrollView>
  );
}

const styles = StyleSheet.create({
  statsPanel: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 24,
    marginBottom: 18,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  statBox: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2a6cff",
  },
  statLabel: {
    fontSize: 16,
    color: "#888",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 18,
    marginBottom: 10,
    color: "#222",
  },
  carousel: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 24,
    gap: 12,
  },
  userCard: {
    width: "30%",
    alignItems: "center",
  },
  userInfo: {
    alignItems: "center",
    marginTop: 8,
  },
  userName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
  },
  userDetail: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  mapContainer: {
    width: "100%",
    height: 260,
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 32,
    marginTop: 8,
    alignSelf: "center",
    backgroundColor: "#e3e9f7",
    elevation: 4,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
