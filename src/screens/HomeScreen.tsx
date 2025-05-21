import { useEffect } from "react";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { fetchUsers } from "../api/users";
import { useUserStore } from "../store/userStore";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation";
import UserCard from "../components/UserCard";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;
export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { users, setUsers } = useUserStore();

  useEffect(() => {
    fetchUsers().then((resp) => {
      setUsers(resp);
    });
  }, []);

  return (
    <View className="flex-1 pt-5">      
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() => navigation.navigate("Detail", { user: item })}
          />
        )}
      />
    </View>
  );
}
