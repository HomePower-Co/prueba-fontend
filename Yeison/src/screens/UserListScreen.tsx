/*import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUserStore } from "../store/userStore";
import { RootStackParamList } from "../types/navigation";

type UserListNavigationProp = NativeStackNavigationProp<RootStackParamList, "UserList">;

const UserListScreen = () => {
  const navigation = useNavigation<UserListNavigationProp>();
  const { users, loading, fetchUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando usuarios...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Lista de Usuarios</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("UserDetail", { user: item })}
            style={{
              padding: 15,
              borderWidth: 1,
              borderColor: "#ccc",
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>
            <Text style={{ color: "#666" }}>{item.email}</Text>
            <Text style={{ color: "#666" }}>{item.company?.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default UserListScreen;*/

/*import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useUserStore } from "../store/userStore";

const UserListScreen = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return <Text>Cargando usuarios...</Text>;
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.userContainer}
      onPress={() => navigation.navigate("UserDetail", { user: item })}
    >
      <Image
        source={{ uri: item.avatar || "https://via.placeholder.com/80" }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.email}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
};

const styles = StyleSheet.create({
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default UserListScreen;*/

/*import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUserStore } from "../store/UserStore";
import { RootStackParamList } from "../types/navigation";
import { User } from "../types/user";

type UserListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "UserList"
>;

const UserListScreen = () => {
  const navigation = useNavigation<UserListScreenNavigationProp>();
  const { users, loading, fetchUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Cargando usuarios...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.userContainer}
      onPress={() => navigation.navigate("UserDetail", { user: item })}
    >
      <Image
        source={{
          uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            item.name
          )}&background=random&size=64`,
        }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.company}>{item.company.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#F9F9F9",
    padding: 12,
    borderRadius: 8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
  email: {
    color: "#555",
  },
  company: {
    color: "#888",
    fontSize: 12,
  },
});

export default UserListScreen;*/











/*import React, { useEffect } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { useUserStore } from "../store/userStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "UserList">;

const UserListScreen: React.FC<Props> = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando usuarios...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        borderBottomWidth: 1,
        borderColor: "#ccc",
      }}
    >
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
        style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
        <Text>{item.email}</Text>
        <Text>{item.company?.name}</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate("UserDetail", { user: item })}
        style={{
          backgroundColor: "#007bff",
          padding: 8,
          borderRadius: 5,
        }}
      >
        <Text style={{ color: "#fff" }}>Ver detalle</Text>
      </TouchableOpacity>
    </View>
  );

  return <FlatList data={users} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} />;
};

export default UserListScreen;*/







/*import React, { useEffect } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { useUserStore } from "../store/userStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import tw from "twrnc"; // Tailwind para RN

type Props = NativeStackScreenProps<RootStackParamList, "UserList">;

const UserListScreen: React.FC<Props> = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#10be36ff" />
        <Text style={tw`mt-2 text-lg`}>Cargando usuarios, por favor espere...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={tw`flex-row items-center p-4 border-b border-gray-300`}>
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
        style={tw`w-12 h-12 rounded-full mr-4`}
      />
      <View style={tw`flex-1`}>
        <Text style={tw`font-bold text-base`}>{item.name}</Text>
        <Text style={tw`text-sm text-blue-700`}>{item.email}</Text>
        <Text style={tw`text-sm text-black-500`}>{item.company?.name}</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate("UserDetail", { user: item })}
        style={tw`bg-red-600 px-3 py-2 rounded`}
      >
        <Text style={tw`text-white font-semibold`}>Ver detalle</Text>
      </TouchableOpacity>
    </View>
  );

  return <FlatList data={users} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} />;
};

export default UserListScreen;*/








/*import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useUserStore } from "../store/userStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import tw from "twrnc"; // Tailwind para RN

type Props = NativeStackScreenProps<RootStackParamList, "UserList">;

const UserListScreen: React.FC<Props> = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredUsers(users);
    } else {
      const lowerSearch = search.toLowerCase();
      const filtered = users.filter(
        (user) =>
          user.name.toLowerCase().includes(lowerSearch) ||
          user.email.toLowerCase().includes(lowerSearch)
      );
      setFilteredUsers(filtered);
    }
  }, [search, users]);

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#10be36ff" />
        <Text style={tw`mt-2 text-lg`}>
          Cargando usuarios, por favor espere...
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={tw`flex-row items-center p-4 border-b border-gray-300`}>
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
        style={tw`w-12 h-12 rounded-full mr-4`}
      />
      <View style={tw`flex-1`}>
        <Text style={tw`font-bold text-base`}>{item.name}</Text>
        <Text style={tw`text-sm text-blue-700`}>{item.email}</Text>
        <Text style={tw`text-sm text-black-500`}>{item.company?.name}</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate("UserDetail", { user: item })}
        style={tw`bg-red-600 px-3 py-2 rounded`}
      >
        <Text style={tw`text-white font-semibold`}>Ver detalle</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={tw`flex-1 bg-gray-100`}>
      
      <View style={tw`p-4 bg-white`}>
        <TextInput
          style={tw`border border-gray-300 rounded px-3 py-2`}
          placeholder="Filtrar"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={tw`pb-4`}
      />
    </View>
  );
};

export default UserListScreen;*/








/*import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useUserStore } from "../store/userStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import tw from "twrnc";

type Props = NativeStackScreenProps<RootStackParamList, "UserList">;

const PAGE_SIZE = 5; // cantidad de usuarios por página

const UserListScreen: React.FC<Props> = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [displayedUsers, setDisplayedUsers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filtrado en tiempo real
  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerSearch) ||
        user.email.toLowerCase().includes(lowerSearch)
    );
    setFilteredUsers(filtered);
    setDisplayedUsers(filtered.slice(0, PAGE_SIZE));
    setPage(1);
  }, [search, users]);

  // Cargar más usuarios al hacer scroll
  const loadMore = () => {
    if (loadingMore) return;
    const nextPage = page + 1;
    const start = page * PAGE_SIZE;
    const end = nextPage * PAGE_SIZE;
    if (start >= filteredUsers.length) return; // no hay más elementos

    setLoadingMore(true);
    const nextUsers = filteredUsers.slice(start, end);
    setDisplayedUsers((prev) => [...prev, ...nextUsers]);
    setPage(nextPage);
    setLoadingMore(false);
  };

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#10be36ff" />
        <Text style={tw`mt-2 text-lg`}>
          Cargando usuarios, por favor espere...
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={tw`flex-row items-center p-4 border-b border-gray-300`}>
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
        style={tw`w-12 h-12 rounded-full mr-4`}
      />
      <View style={tw`flex-1`}>
        <Text style={tw`font-bold text-base`}>{item.name}</Text>
        <Text style={tw`text-sm text-blue-700`}>{item.email}</Text>
        <Text style={tw`text-sm text-black-500`}>{item.company?.name}</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate("UserDetail", { user: item })}
        style={tw`bg-red-600 px-3 py-2 rounded`}
      >
        <Text style={tw`text-white font-semibold`}>Ver detalle</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={tw`flex-1 bg-gray-100`}>
     
      <View style={tw`p-4 bg-white`}>
        <TextInput
          style={tw`border border-gray-300 rounded px-3 py-2`}
          placeholder="Buscar por nombre o email"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={displayedUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={tw`pb-4`}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5} // cargar cuando queda la mitad
        ListFooterComponent={() =>
          loadingMore ? (
            <View style={tw`p-4`}>
              <ActivityIndicator size="small" color="#10be36ff" />
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default UserListScreen;*/









import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  StatusBar,
} from "react-native";
import { useUserStore } from "../store/userStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import tw from "twrnc";
import { useTheme } from "../context/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "UserList">;
const PAGE_SIZE = 5;

const UserListScreen: React.FC<Props> = ({ navigation }) => {
  const { users, loading, fetchUsers } = useUserStore();
  const { darkMode, toggleDarkMode } = useTheme(); // Con esto se usa el cambio de tema

  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [displayedUsers, setDisplayedUsers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerSearch) ||
        user.email.toLowerCase().includes(lowerSearch)
    );
    setFilteredUsers(filtered);
    setDisplayedUsers(filtered.slice(0, PAGE_SIZE));
    setPage(1);
  }, [search, users]);

  const loadMore = () => {
    if (loadingMore) return;
    const nextPage = page + 1;
    const start = page * PAGE_SIZE;
    const end = nextPage * PAGE_SIZE;
    if (start >= filteredUsers.length) return;

    setLoadingMore(true);
    const nextUsers = filteredUsers.slice(start, end);
    setDisplayedUsers((prev) => [...prev, ...nextUsers]);
    setPage(nextPage);
    setLoadingMore(false);
  };

  if (loading) {
    return (
      <View
        style={tw`${darkMode ? "bg-gray-900" : "bg-white"} flex-1 justify-center items-center`}
      >
        <ActivityIndicator size="large" color={darkMode ? "#10be36" : "#007bff"} />
        <Text style={tw`${darkMode ? "text-white" : "text-black"} mt-2 text-lg`}>
          CARGANDO USUARIOS...
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={tw`flex-row items-center p-4 border-b ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
        style={tw`w-12 h-12 rounded-full mr-4`}
      />
      <View style={tw`flex-1`}>
        <Text style={tw`${darkMode ? "text-white" : "text-black"} font-bold text-base`}>
          {item.name}
        </Text>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-blue-700"} text-sm`}>
          {item.email}
        </Text>
        <Text style={tw`${darkMode ? "text-gray-300" : "text-black"} text-sm`}>
          {item.company?.name}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate("UserDetail", { user: item })}
        style={tw`bg-red-600 px-3 py-2 rounded`}
      >
        <Text style={tw`text-white font-semibold`}>Ver detalle</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={tw`${darkMode ? "bg-gray-900" : "bg-gray-100"} flex-1`}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      {/* Boton para modo oscuro */}
      <View style={tw`p-4 flex-row justify-between items-center ${darkMode ? "bg-gray-800" : "bg-white"}`}>
        <TextInput
          style={tw`flex-1 border border-gray-400 rounded px-3 py-2 mr-2 ${darkMode ? "bg-gray-600 text-white border-gray-600" : "bg-white text-black"}`}
          placeholder="Filtrar por nombre o email"
          placeholderTextColor={darkMode ? "#ccc" : "#999"}
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity
          onPress={toggleDarkMode}
          style={tw`px-4 py-2 rounded ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}
        >
          <Text style={tw`${darkMode ? "text-white" : "text-black"} font-semibold`}>
            {darkMode ? "Claro" : "Oscuro"}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={displayedUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={tw`pb-4`}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() =>
          loadingMore ? (
            <View style={tw`p-4`}>
              <ActivityIndicator size="small" color={darkMode ? "#10be36" : "#007bff"} />
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default UserListScreen;