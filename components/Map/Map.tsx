import { User } from "@/types";
import MapView, { Marker } from "react-native-maps";
import { ThemedView } from "../ThemedView";
import { styles } from "./styles.map";

export const Map = ({ data }: { data: User }) => {
  return (
    <ThemedView style={styles.mapContainer}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: parseFloat(data.address.geo.lat),
          longitude: parseFloat(data.address.geo.lng),
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        scrollEnabled={false}
        zoomEnabled={false}
      >
        <Marker
          coordinate={{
            latitude: parseFloat(data.address.geo.lat),
            longitude: parseFloat(data.address.geo.lng),
          }}
          title={data.name}
        />
      </MapView>
    </ThemedView>
  );
};

