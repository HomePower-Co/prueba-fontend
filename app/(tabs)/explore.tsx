import { Card } from "@/components/Card/Card";
import { ThemedScrollView } from "@/components/ThemedScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useUsersStore } from "@/store/users";
import { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, TextInput, View } from "react-native";

const PAGE_SIZE = 12;

export default function Explore() {
  const users = useUsersStore((state) => state.getAllUsers());
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    const lower = search.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(lower) ||
        u.username.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower) ||
        u.company?.name?.toLowerCase().includes(lower) ||
        u.address.city.toLowerCase().includes(lower)
    );
  }, [search, users]);

  const pagedUsers = filteredUsers.slice(0, page * PAGE_SIZE);

  const handleScroll = ({ nativeEvent }: any) => {
    if (
      !loadingMore &&
      nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
        nativeEvent.contentSize.height - 40 &&
      pagedUsers.length < filteredUsers.length
    ) {
      setLoadingMore(true);
      setTimeout(() => {
        setPage((p) => p + 1);
        setLoadingMore(false);
      }, 500); 
    }
  };

  if (page !== 1 && search.length > 0 && pagedUsers.length < PAGE_SIZE) {
    setPage(1);
  }

  return (
    <ThemedScrollView onScroll={handleScroll} scrollEventThrottle={16}>
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Buscar usuario, email, empresa o ciudad..."
          value={search}
          onChangeText={setSearch}
          style={styles.input}
          placeholderTextColor="#aaa"
        />
      </View>
      <ThemedView style={styles.container}>
        {pagedUsers.length > 0 ? (
          pagedUsers.map((user) => (
            <Card
              key={user.id}
              data={user}
            />
          ))
        ) : (
          <ThemedView>
            <ThemedText>No users found</ThemedText>
          </ThemedView>
        )}
      </ThemedView>
      {loadingMore && (
        <ActivityIndicator style={{ marginVertical: 16 }} color="#2a6cff" />
      )}
    </ThemedScrollView>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 6,
    backgroundColor: "transparent",
  },
  input: {
    backgroundColor: "#f2f4fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    color: "#222",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  container: {
    display: "flex",
    backgroundColor: "transparent",
    justifyContent: "space-evenly",
    flexWrap: "wrap",
    gap: 16,
    flexDirection: "row",
    flex: 1,
  },
});