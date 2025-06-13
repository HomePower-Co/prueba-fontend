import { Link } from "expo-router";
import { Image, StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function NotFoundScreen() {
  return (
    <ThemedView
      style={styles.container}
      testID="not-found-screen"
    >
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#fff", dark: "#1A1A1A" }}
        headerImage={
          <Image
            source={require("@/assets/images/404.png")}
            style={styles.notFoundImage}
          />
        }
      >
        <Link href="/" style={styles.link}>
          <ThemedView
            style={{
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              padding: 20,
              backgroundColor: "#333",
              borderRadius: 10,
            }}
          >
            <ThemedText
              type="defaultSemiBold"
              style={{
                color: "#fff",
              }}
            >
              Ir a la pantalla de inicio!
            </ThemedText>
          </ThemedView>
        </Link>
      </ParallaxScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 40,
  },
  notFoundImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
